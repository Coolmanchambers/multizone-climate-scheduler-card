// Behaviour scenarios for room control. One table, two runners: vitest checks
// decideRoom against it, and scripts/room-parity.ts renders the GENERATED Jinja
// with the same inputs in Home Assistant's template editor.

import type { RoomInput, RoomState } from '../../src/lib/room-control';

const NOW = 1_800_000_000;
export const ago = (min: number): number => NOW - min * 60;

/** A settled Heat·Cool zone: room 0 selected, 2 degrees colder than the thermostat. */
export const BASE: RoomInput = {
  now: NOW,
  live_mode: 'heat_cool',
  sp: null,
  lo: 70,
  hi: 80,
  t: 72,
  action: 'idle',
  dmin: 50,
  dmax: 90,
  step: 1,
  blk_mode: 'heat_cool',
  blk_h: 68,
  blk_c: 78,
  new: false,
  hold: {},
  sel: 0,
  r: 70,
  seen: ago(5),
  period: 'p1',
  max_bias: 5,
  st: { p: 'p1', s: 0, k: 'heat_cool|68|78|0', b: 2, c: [70, 80], ok: 1, at: ago(20), n: 0, run: 0, seen: ago(5), fb: 0 },
};

const COOL: Partial<RoomInput> = { live_mode: 'cool', blk_mode: 'cool', blk_h: null, sp: 80, lo: null, hi: null };
const HEAT: Partial<RoomInput> = { live_mode: 'heat', blk_mode: 'heat', blk_c: null, sp: 70, lo: null, hi: null };
const st = (over: Partial<RoomState>): RoomState => ({ ...BASE.st, ...over });
/** As if nothing had been written yet. */
const FRESH: RoomState = {};

export interface Scenario {
  name: string;
  in: Partial<RoomInput>;
  write: boolean;
  cmd?: number[];
  x?: string;
  st?: Partial<RoomState>;
  /** send the targets to Home Assistant as floats (70.0) */
  floats?: boolean;
  hand?: { h: number | null; c: number | null };
}

export const SCENARIOS: Scenario[] = [
  { name: 'steady state writes nothing', in: {}, write: false, x: '', st: { b: 2, ok: 1 } },
  { name: 'heat_cool: one bias moves both ends', in: { st: FRESH, lo: 68, hi: 78 }, write: true, cmd: [70, 80] },
  { name: 'cool: command is C + bias', in: { ...COOL, st: FRESH, sp: 78 }, write: true, cmd: [80] },
  { name: 'heat: command is H + bias', in: { ...HEAT, st: FRESH, sp: 68 }, write: true, cmd: [70] },
  { name: 'warm room pulls the command down', in: { ...COOL, st: FRESH, sp: 78, r: 75 }, write: true, cmd: [75] },
  { name: 'bias is capped and says so', in: { ...HEAT, st: FRESH, sp: 68, r: 60 }, write: true, cmd: [73], x: 'capped' },
  { name: 'device maximum shrinks the bias', in: { ...COOL, blk_c: 88, st: FRESH, sp: 88, r: 68 }, write: true, cmd: [90] },
  { name: 'heat to cool gap too small is refused', in: { blk_h: 76, blk_c: 78, st: FRESH }, write: false, x: 'gap' },
  { name: 'thermostat selected: plain target', in: { sel: -1, st: st({ s: -1, k: 'heat_cool|68|78|-1', b: 0, c: [68, 78] }), lo: 68, hi: 78 }, write: false },
  { name: 'switching to the thermostat writes the plain target at once', in: { sel: -1 }, write: true, cmd: [68, 78], st: { b: 0 } },
  { name: 'drift inside 0.75 of a step is ignored', in: { r: 69.4 }, write: false, st: { b: 2 } },
  { name: 'drift moves one step', in: { r: 68 }, write: true, cmd: [71, 81], st: { b: 3 } },
  { name: 'drift waits five minutes between steps', in: { r: 68, st: st({ at: ago(3) }) }, write: false, st: { b: 2 } },
  { name: 'a block change writes the full bias at once', in: { new: true, r: 68, st: st({ at: ago(1) }) }, write: true, cmd: [72, 82] },
  { name: 'idle: 60 minutes quiet still controls', in: { seen: ago(60) }, write: false, x: '' },
  { name: 'idle: past 65 minutes falls back to the plain target', in: { seen: ago(66) }, write: true, cmd: [68, 78], x: 'silent' },
  { name: 'running: an old reading is fine at the start of a run', in: { action: 'heating', seen: ago(40) }, write: false, x: '' },
  { name: 'running: 15 minutes into a run with no report falls back', in: { action: 'heating', seen: ago(40), st: st({ run: ago(16) }) }, write: true, cmd: [68, 78], x: 'silent' },
  { name: 'running: a report during the run keeps control', in: { action: 'heating', seen: ago(5), st: st({ run: ago(30) }) }, write: false, x: '' },
  { name: 'after a fallback, no newer report means no return', in: { seen: ago(20), lo: 68, hi: 78, st: st({ fb: ago(10), k: 'heat_cool|68|78|-1', b: 0, c: [68, 78] }) }, write: false, x: 'silent' },
  { name: 'after a fallback, a newer report returns control', in: { seen: ago(2), lo: 68, hi: 78, st: st({ fb: ago(10), k: 'heat_cool|68|78|-1', b: 0, c: [68, 78] }) }, write: true, cmd: [70, 80], x: '' },
  { name: 'a new sensor period clears the fallback', in: { period: 'p2', seen: ago(20), st: st({ fb: ago(10) }) }, write: false, x: '' },
  { name: 'unreadable for a moment keeps the last command', in: { r: null }, write: false, x: 'blip', st: { b: 2 } },
  { name: 'unreadable with only the stored report time', in: { r: null, seen: 0 }, write: false, x: 'blip' },
  { name: 'unreadable and long silent falls back', in: { r: null, seen: 0, st: st({ seen: ago(70) }) }, write: true, cmd: [68, 78], x: 'silent' },
  { name: 'never seen: thermostat', in: { seen: 0, st: FRESH, lo: 68, hi: 78 }, write: false, x: 'silent' },
  { name: 'implausible reading: thermostat', in: { r: 200 }, write: true, cmd: [68, 78], x: 'range' },
  { name: 'a hold replaces the target under the same bias', in: { hold: { h: 70, until: NOW + 600 } }, write: true, cmd: [72, 80] },
  { name: 'a hold past its 24-hour fallback is ignored', in: { hold: { h: 74, until: ago(1) } }, write: false },
  // beta.8 A: a new block ends the hold itself, whatever its clock says.
  { name: 'a new block ends a hold before its fallback time', in: { new: true, hold: { h: 70, until: NOW + 600 } }, write: false, st: { k: 'heat_cool|68|78|0' } },
  // beta.8 A: at the block time a run can still see the old block; the hold still stands, so nothing is written.
  { name: 'a hold stands while the same block is in force (no write of the old block)', in: { hold: { h: 70, c: 80, until: NOW + 3600 }, lo: 72, hi: 82, st: st({ k: 'heat_cool|70|80|0', c: [72, 82] }) }, write: false, x: '' },
  { name: 'a change at the thermostat becomes a hold', in: { lo: 66 }, write: false, x: 'hand', hand: { h: 66, c: 80 } },
  { name: 'a change in cool mode holds the cool side', in: { ...COOL, sp: 74, st: st({ k: 'cool|78|0', c: [80] }) }, write: false, x: 'hand', hand: { h: null, c: 74 } },
  { name: 'thermostat switched off: hands off', in: { live_mode: 'off', lo: null, hi: null }, write: false, x: 'off', st: { k: '', c: [70, 80] } },
  { name: 'an off block writes no setpoint', in: { blk_mode: 'off', live_mode: 'off' }, write: false, x: 'off' },
  // beta.5 item 1: the thermostat's live mode picks the block temperatures; the mode is never written.
  { name: 'heat on a Heat-Cool block writes the heat temperature', in: { live_mode: 'heat', sp: 68, lo: null, hi: null, st: FRESH }, write: true, cmd: [70] },
  { name: 'cool on a Heat-Cool block writes the cool temperature', in: { live_mode: 'cool', sp: 78, lo: null, hi: null, st: FRESH }, write: true, cmd: [80] },
  { name: 'heat on a cool-only block has no temperature to write', in: { live_mode: 'heat', blk_mode: 'cool', blk_h: null, sp: 70, lo: null, hi: null, st: FRESH }, write: false, x: 'nodata' },
  { name: 'cool on a heat-only block has no temperature to write', in: { live_mode: 'cool', blk_mode: 'heat', blk_c: null, sp: 70, lo: null, hi: null, st: FRESH }, write: false, x: 'nodata' },
  { name: 'Heat-Cool on a heat-only block never writes one end alone', in: { blk_mode: 'heat', blk_c: null, st: FRESH }, write: false, x: 'nodata' },
  { name: 'an off block writes nothing whatever the thermostat mode', in: { blk_mode: 'off', live_mode: 'heat', sp: 70, lo: null, hi: null }, write: false, x: 'off' },
  { name: 'a mode without a target writes nothing', in: { live_mode: 'fan_only', sp: null, lo: null, hi: null }, write: false, x: 'off' },
  { name: 'heat switched to cool at the thermostat applies the cool temperature, not a hold', in: { live_mode: 'cool', sp: 74, lo: null, hi: null, st: st({ k: 'heat|68|0', c: [70], l: [] }) }, write: true, cmd: [80] },
  { name: 'a mode switch while a command is pending writes fresh, not a hold', in: { live_mode: 'cool', sp: 74, lo: null, hi: null, st: st({ k: 'heat|68|0', c: [70], ok: 0, at: ago(1), l: [68] }) }, write: true, cmd: [80] },
  { name: 'no thermostat reading: no biased write', in: { t: null }, write: false, x: 'nodata' },
  { name: 'unconfirmed write waits before retrying', in: { lo: 68, hi: 78, st: st({ ok: 0, at: ago(2) }) }, write: false, x: '' },
  { name: 'unconfirmed write is retried once', in: { lo: 68, hi: 78, st: st({ ok: 0, at: ago(6) }) }, write: true, cmd: [70, 80], st: { n: 1 } },
  { name: 'then reported as an error, not rewritten', in: { lo: 68, hi: 78, st: st({ ok: 0, at: ago(6), n: 1 }) }, write: false, x: 'error' },
  // Review M5: the command went past the cap or the device range.
  { name: 'a helper above the cap does not raise it', in: { ...HEAT, st: FRESH, sp: 68, r: 60, max_bias: 10 }, write: true, cmd: [73], x: 'capped' },
  { name: 'a target out of device reach is refused, not forced past the cap', in: { ...HEAT, blk_h: 44, st: FRESH, sp: 68 }, write: false, x: 'limit' },
  { name: 'a fractional device maximum is not rounded past', in: { ...COOL, blk_c: 88, st: FRESH, sp: 88, r: 68, dmax: 89.6 }, write: true, cmd: [89.6] },
  // Review M6: a drifting bias sent a second command while the first was unreported.
  { name: 'drift never adds a second outstanding write', in: { r: 68, lo: 68, hi: 78, st: st({ ok: 0, at: ago(6) }) }, write: true, cmd: [70, 80], st: { n: 1, b: 2 } },
  { name: 'once given up, an answer the thermostat already shows is confirmed', in: { r: 72, lo: 68, hi: 78, st: st({ ok: 0, at: ago(6), b: 1, c: [69, 79], n: 1 }) }, write: false, x: '', st: { b: 0, ok: 1, c: [68, 78], l: [69, 79] } },
  { name: 'a write reported late frees the retry again', in: { r: 68, st: st({ ok: 0, n: 1 }) }, write: true, cmd: [71, 81], st: { n: 0 } },
  // Review M7: an unreadable room swallowed a new target.
  { name: 'unreadable room, new target: the plain target is written', in: { r: null, blk_h: 66, blk_c: 76 }, write: true, cmd: [66, 76], x: 'blip', st: { b: 0 } },
  // Review 2, M5: snapping carried the command past the cap.
  { name: 'snapping never passes the cap upward', in: { ...HEAT, blk_h: 70.6, st: FRESH, sp: 68, r: 60 }, write: true, cmd: [75], x: 'capped' },
  { name: 'snapping never passes the cap downward', in: { ...COOL, blk_c: 70.4, st: FRESH, sp: 78, r: 85 }, write: true, cmd: [66], x: 'capped' },
  // Review 3, M6: nothing else is sent while a command is unreported.
  { name: 'a new target waits for the unreported command', in: { blk_h: 66, blk_c: 76, lo: 68, hi: 78, st: st({ ok: 0, at: ago(1) }) }, write: false, st: { c: [70, 80], k: 'heat_cool|68|78|0' } },
  { name: 'a new room waits for the unreported command', in: { sel: -1, lo: 66, hi: 76, st: st({ ok: 0, at: ago(1) }) }, write: false, st: { c: [70, 80] } },
  { name: 'a fallback waits for the unreported command', in: { seen: ago(66), lo: 68, hi: 78, st: st({ ok: 0, at: ago(1) }) }, write: false, x: 'silent', st: { c: [70, 80] } },
  { name: 'once given up, the current target is written', in: { blk_h: 64, blk_c: 74, lo: 68, hi: 78, st: st({ ok: 0, at: ago(6), n: 1 }) }, write: true, cmd: [66, 76], st: { n: 0 } },
  { name: 'nothing sent before a stand-down is retried after it', in: { blk_h: 64, blk_c: 74, lo: 68, hi: 78, st: st({ k: '', ok: 0, at: ago(60) }) }, write: true, cmd: [66, 76] },
  // Review 4: a hand change while pending, a mode flip, and an unreadable thermostat.
  { name: 'a hand change while a command is pending is a hold', in: { lo: 66, hi: 76, st: st({ ok: 0, at: ago(1), l: [68, 78] }) }, write: false, x: 'hand', hand: { h: 66, c: 76 } },
  { name: 'a hand change after giving up is a hold', in: { lo: 66, hi: 76, st: st({ ok: 0, at: ago(60), n: 1, l: [68, 78] }) }, write: false, x: 'hand', hand: { h: 66, c: 76 } },
  { name: 'while pending, the setpoint from before the send is not a hand change', in: { lo: 68, hi: 78, st: st({ ok: 0, at: ago(1), l: [68, 78] }) }, write: false, x: '' },
  { name: 'a write records what the thermostat showed', in: { st: FRESH, lo: 68, hi: 78 }, write: true, cmd: [70, 80], st: { l: [68, 78] } },
  { name: 'a confirmation forgets what showed before', in: { st: st({ ok: 0, at: ago(1), l: [68, 78] }) }, write: false, st: { ok: 1, l: [] } },
  { name: 'a pending heat command is dropped once the block and thermostat cool', in: { ...COOL, sp: 74, st: st({ k: 'heat|70|0', c: [70], ok: 0, at: ago(6) }) }, write: true, cmd: [80] },
  { name: 'it is dropped at once, not after the wait', in: { ...COOL, sp: 74, st: st({ k: 'heat|70|0', c: [70], ok: 0, at: ago(1) }) }, write: true, cmd: [80] },
  // Review 5: a mode switch forgets the whole command; a new block cannot revive a given-up one.
  { name: 'the thermostat switching mode first drops the pending command', in: { live_mode: 'cool', sp: 74, lo: null, hi: null, blk_mode: 'heat', blk_c: null, st: st({ k: 'heat|70|0', c: [70], ok: 0, at: ago(1), l: [68] }) }, write: false, x: 'nodata', st: { k: '', c: [], l: [] } },
  { name: 'a given-up command is not resent by a new block with the same targets', in: { new: true, lo: 68, hi: 78, st: st({ ok: 0, at: ago(60), n: 1 }) }, write: false, x: 'error' },
  { name: 'a pending command outside the new device maximum is dropped, not retried', in: { dmax: 75, sp: 70, lo: null, hi: null, live_mode: 'heat', blk_mode: 'heat', blk_h: 74, blk_c: null, r: 60, st: st({ k: 'heat|74|0', c: [78], ok: 0, at: ago(6) }) }, write: true, cmd: [75] },
  { name: 'an unreadable thermostat keeps the unreported command', in: { t: null, st: st({ ok: 0, at: ago(60), n: 1 }) }, write: false, x: 'nodata', st: { k: 'heat_cool|68|78|0' } },
  // Review 3 follow-up: the last command sent is its own report, however late.
  { name: 'a given-up command that arrives late is confirmed', in: { st: st({ ok: 0, at: ago(60), n: 1, x: 'error' }) }, write: false, x: '', st: { ok: 1 } },
  { name: 'the last sent command arriving after nothing newer was sent is not a hand change', in: { r: 72, lo: 69, hi: 79, st: st({ b: 0, c: [68, 78], l: [69, 79] }) }, write: true, cmd: [68, 78], x: '', st: { l: [69, 79] } },
  { name: 'a value no command carried is still a hand change', in: { lo: 66, hi: 76, st: st({ b: 0, c: [68, 78], l: [69, 79] }) }, write: false, x: 'hand', hand: { h: 66, c: 76 }, st: { l: [] } },
  // Review 3: a float target must not read as a new one (Jinja wrote 70.0 where the key holds 70).
  { name: 'a float target still sees a hand change', floats: true, in: { ...HEAT, sel: -1, blk_h: 70, sp: 71, st: st({ s: -1, k: 'heat|70|-1', b: 0, c: [70] }) }, write: false, x: 'hand', hand: { h: 71, c: null } },
  // 0.8.0 review: a thermostat that rounds to its own step (the command 70 / 80 shows as 70.6 / 80.6).
  { name: 'a rounded report confirms the pending command', in: { lo: 70.6, hi: 80.6, st: st({ ok: 0, at: ago(1), l: [66, 76] }) }, write: false, x: '', st: { ok: 1, r: [70.6, 80.6], l: [] } },
  { name: 'once confirmed, the rounded value stays confirmed', in: { ...HEAT, sp: 70.5, st: st({ k: 'heat|68|0', c: [70], r: [70.5] }) }, write: false, x: '', st: { ok: 1, r: [70.5] } },
  { name: 'one step away from the confirmed value is a hand change', in: { ...HEAT, sp: 71.5, st: st({ k: 'heat|68|0', c: [70], r: [70.5] }) }, write: false, x: 'hand', hand: { h: 71.5, c: null }, st: { r: [] } },
  { name: 'one whole step off the pending command is a hand change', in: { ...HEAT, sp: 71, st: st({ k: 'heat|68|0', c: [70], ok: 0, at: ago(1), l: [66] }) }, write: false, x: 'hand', hand: { h: 71, c: null } },
  { name: 'a setpoint from before the send, near the command, is not a confirmation yet', in: { ...HEAT, sp: 70.5, st: st({ k: 'heat|68|0', c: [70], ok: 0, at: ago(1), l: [70.5] }) }, write: false, x: '', st: { ok: 0 } },
  { name: 'after the retry it is one, so nothing is sent for ever', in: { ...HEAT, sp: 70.5, st: st({ k: 'heat|68|0', c: [70], ok: 0, at: ago(6), n: 1, l: [70.5] }) }, write: false, x: '', st: { ok: 1, r: [70.5] } },
  { name: 'a new target after a rounded report is written', in: { ...HEAT, blk_h: 66, sp: 70.5, st: st({ k: 'heat|68|0', c: [70], r: [70.5] }) }, write: true, cmd: [68], st: { r: [] } },
  { name: 'Heat-Cool reported one end at a time is not a hand change', in: { lo: 70, hi: 76, st: st({ ok: 0, at: ago(1), l: [66, 76] }) }, write: false, x: '', st: { ok: 0 } },
  { name: 'Heat-Cool: an end that is neither the command nor what showed before is a hand change', in: { lo: 70, hi: 84, st: st({ ok: 0, at: ago(1), l: [66, 76] }) }, write: false, x: 'hand', hand: { h: 70, c: 84 } },
  { name: 'Heat-Cool rounded: an end that still shows its old value is not confirmed yet', in: { lo: 70.6, hi: 79.4, st: st({ ok: 0, at: ago(1), l: [66, 79.4] }) }, write: false, x: '', st: { ok: 0 } },
  { name: 'Heat-Cool rounded: with both ends reported it is', in: { lo: 70.6, hi: 80.6, st: st({ ok: 0, at: ago(1), l: [66, 79.4] }) }, write: false, x: '', st: { ok: 1, r: [70.6, 80.6] } },
  { name: 'Heat-Cool rounded: after the retry the old value is accepted, so nothing is sent for ever', in: { lo: 70.6, hi: 79.4, st: st({ ok: 0, at: ago(6), n: 1, l: [66, 79.4] }) }, write: false, x: '', st: { ok: 1, r: [70.6, 79.4] } },
  { name: 'a command confirmed while the room has no reading is recorded', in: { r: null, st: st({ ok: 0, at: ago(1), l: [68, 78] }) }, write: false, x: 'blip', st: { ok: 1, l: [] } },
  { name: 'so a hand change back to the old value in that outage is a hold', in: { r: null, lo: 68, hi: 78, st: st({ ok: 1, l: [] }) }, write: false, x: 'hand', hand: { h: 68, c: 78 } },
  // 0.8.0 review: the room sensor's outage does not hide a hand change.
  { name: 'a hand change while the room has no reading is a hold', in: { r: null, lo: 66, hi: 76 }, write: false, x: 'hand', hand: { h: 66, c: 76 } },
  { name: 'a hand change while the room is silent is a hold', in: { seen: ago(66), lo: 66, hi: 76 }, write: false, x: 'hand', hand: { h: 66, c: 76 } },
  { name: 'a room picked meanwhile is written, not read as a hand change', in: { sel: -1, lo: 66, hi: 76 }, write: true, cmd: [68, 78], x: '' },
  { name: 'unreadable room on a new block: the plain target is written', in: { r: null, new: true }, write: true, cmd: [68, 78], x: 'blip' },
];
