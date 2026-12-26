// Room control: the card steers a thermostat so the SELECTED ROOM reaches the
// scheduled target. This module is the reference for the decision the generated
// per-zone automation makes in Jinja (ROOM_DECIDE in automation-payloads.ts),
// the card's reader, and the test oracle. Change one, change the other.
// Pure functions, no Lit/hass imports.

import type { TemperatureUnits } from '../types';

/** When a room sensor counts as silent. The one place these cutoffs live. */
export const ROOM_OFFLINE: {
  runningMin: number;
  /** what the running limit is measured from */
  runningFrom: 'run-start' | 'last-report';
  idleMin: number;
} = {
  runningMin: 15,
  runningFrom: 'run-start',
  idleMin: 65,
};

/** A drifting bias moves one setpoint step at most this often. */
export const ROOM_PACE_S = 300;
/**
 * One command at a time: until the thermostat reports it, nothing else is sent.
 * It is retried this many times, then given up as not confirmed.
 */
export const ROOM_RETRIES = 1;
/**
 * A hold ends when the block changes (the applied-block marker moves: new block
 * name, mode or temperatures, or a thermostat mode change). Its stored `until`
 * is only the fallback for a schedule whose marker never moves (one block all
 * week): the hold then ends this long after it was made. Never the schedule's
 * next event: a night block stored as two rows has one at midnight, and at a
 * block time a run can see the clock pass before the schedule flips (beta.8).
 */
export const ROOM_HOLD_MAX_S = 24 * 3600;

/** Plausible room readings, setpoint step and minimum heat-to-cool gap. */
export function roomLimits(units: TemperatureUnits): { lo: number; hi: number; step: number; gap: number; maxBias: number } {
  return units === 'C'
    ? { lo: 4, hi: 43, step: 0.5, gap: 1.5, maxBias: 3 }
    : { lo: 40, hi: 110, step: 1, gap: 3, maxBias: 5 };
}

/** The engine-owned state, stored as JSON in the zone's room_state helper. */
export interface RoomState {
  /** sensor period key and selected room index it was computed for */
  p?: string;
  s?: number;
  /** epoch s: current thermostat run started / last good report / fallback */
  run?: number;
  seen?: number;
  fb?: number;
  /** what the command was computed from; empty = write fresh next time */
  k?: string;
  b?: number;
  /** last commanded setpoint(s): [sp] or [low, high] */
  c?: number[];
  ok?: number;
  at?: number;
  n?: number;
  /** the other setpoint that is ours: what showed when c was sent, or a given-up command */
  l?: number[];
  /** what the thermostat shows for `c` when it rounded it to its own step */
  r?: number[];
  /** reason shown by the card */
  x?: string;
}

export interface RoomHold {
  h?: number | null;
  c?: number | null;
  /** epoch s: the fallback end (ROOM_HOLD_MAX_S after it was made); a block change ends it first */
  until?: number;
}

export interface RoomInput {
  now: number;
  /** thermostat state and attributes */
  live_mode: string;
  sp: number | null;
  lo: number | null;
  hi: number | null;
  t: number | null;
  action: string | null;
  dmin: number;
  dmax: number;
  /** the thermostat's own setpoint step (target_temp_step) */
  step: number;
  /** the schedule block in force */
  blk_mode: string | null;
  blk_h: number | null;
  blk_c: number | null;
  /** the block changed on this run */
  new: boolean;
  hold: RoomHold;
  /** selected room index, -1 = thermostat */
  sel: number;
  /** room reading and the epoch s it was last reported (0 = unknown) */
  r: number | null;
  seen: number;
  period: string;
  max_bias: number;
  st: RoomState;
}

export interface RoomDecision {
  write: boolean;
  cmd: number[];
  /** set when someone else changed the thermostat: hold that until the block changes */
  hand: RoomHold | null;
  st: RoomState;
}

/** A room may be picked only while it reads plausibly and has reported lately. */
export function roomEligible(temp: number | null, ageMs: number | undefined, units: TemperatureUnits): boolean {
  const lim = roomLimits(units);
  return temp !== null && temp >= lim.lo && temp <= lim.hi && ageMs !== undefined && ageMs <= ROOM_OFFLINE.idleMin * 60000;
}

export function decideRoom(i: RoomInput, units: TemperatureUnits = 'F'): RoomDecision {
  const lim = roomLimits(units);
  let s = i.st;
  const running = i.action === 'heating' || i.action === 'cooling';
  const run = running ? s.run || i.now : 0;
  const samePick = s.s === i.sel;
  const seen = i.seen || (samePick ? (s.seen ?? 0) : 0);
  let fb = samePick && s.p === i.period ? (s.fb ?? 0) : 0;
  let ctrl = false;
  let x = '';
  if (i.sel >= 0) {
    const ref = ROOM_OFFLINE.runningFrom === 'run-start' ? Math.max(seen, run) : seen;
    const silent =
      !seen || i.now - seen > ROOM_OFFLINE.idleMin * 60 || (running && i.now - ref > ROOM_OFFLINE.runningMin * 60);
    if (silent) {
      x = 'silent';
      fb = fb || i.now;
    } else if (fb && seen <= fb) {
      x = 'silent';
    } else {
      fb = 0;
      if (i.r === null) x = 'blip';
      else if (i.r < lim.lo || i.r > lim.hi) x = 'range';
      else ctrl = true;
    }
  }
  let base: RoomState = { ...s, p: i.period, s: i.sel, run, seen: i.sel >= 0 ? seen : 0, fb };
  const none = (st: RoomState): RoomDecision => ({ write: false, cmd: [], hand: null, st });

  // A new block ends the hold (the automation also clears the helper first).
  const hold = !i.new && (i.hold.until ?? 0) > i.now ? i.hold : {};
  const H = hold.h ?? i.blk_h;
  const C = hold.c ?? i.blk_c;
  // The thermostat's own mode decides which block temperatures apply; the mode is never written.
  const m = i.live_mode;
  const range = m === 'heat_cool';
  const targets: Array<number | null> = i.blk_mode === 'off' ? [] : m === 'heat' ? [H] : m === 'cool' ? [C] : range ? [H, C] : [];
  const live: Array<number | null> = range ? [i.lo, i.hi] : [i.sp];
  const stop = !targets.length
    ? 'off'
    : targets.includes(null) || live.includes(null) || (ctrl && i.t === null)
      ? 'nodata'
      : range && C! - H! < lim.gap
        ? 'gap'
        : '';
  // k='' marks a stand-down: what was sent before it is never retried after it.
  // An unreadable thermostat keeps an unreported command, so recovery does not resend it.
  // A command still pending when the thermostat leaves its mode is forgotten whole.
  const left = !s.ok && !!s.k && !s.k.startsWith(`${m}|`);
  const drop = left ? { c: [], l: [] } : {};
  if (stop) return none({ ...base, ...drop, k: stop === 'nodata' && !s.ok && !left ? (s.k ?? '') : '', x: stop });
  // Stored numbers keep 1 decimal: converted units give long floats.
  const tidy = (v: number): number => Math.floor(v * 10 + 0.5) / 10;
  const t = (targets as number[]).map(tidy);
  const now = live as number[];
  const round = (v: number): number => Math.floor(v / lim.step + 0.5) * lim.step;
  const differs = (a: number[], b: number[]): boolean => a.some((v, n) => Math.abs(v - b[n]!) >= lim.step / 2);
  const key = `${m}|${t.join('|')}|${ctrl ? i.sel : -1}`;
  const changed = i.new || s.k !== key;
  const sameTarget = !i.new && (s.k ?? '').startsWith(`${m}|${t.join('|')}|`);
  const prev = s.c ?? [];
  const same = (a: number[]): boolean => a.length === now.length && !differs(now, a);
  const acked = same(prev);
  // A command sent for another mode is dropped: the answer is computed fresh.
  let unacked = !s.ok && prev.length > 0 && !acked && (!s.k || s.k.startsWith(`${m}|`));
  // A thermostat that rounds reports the command less than one of its own steps
  // off. While the command is pending that is its confirmation, unless an end is just
  // what showed before (it may not have been reported yet); then only once the retry
  // has had its time too.
  const tol = Math.max(lim.step / 2, Math.min(i.step, 2) - 0.001);
  const near = (v: number, n: number): boolean => Math.abs(v - prev[n]!) < tol;
  const last = s.l ?? [];
  const stale = last.length === now.length && now.some((v, n) => Math.abs(v - last[n]!) < lim.step / 2 && Math.abs(v - prev[n]!) >= lim.step / 2);
  const rounded =
    unacked && !!s.k && prev.length === now.length && now.every(near) &&
    (!stale || ((s.n ?? 0) >= ROOM_RETRIES && i.now - (s.at ?? 0) >= ROOM_PACE_S));
  if (rounded) {
    s = { ...s, ok: 1, l: [], r: now.map(tidy) };
    base = { ...base, ok: 1, l: [], r: s.r };
    unacked = false;
  }
  const settled = !!s.ok && same(s.r ?? []);
  // Heat-Cool reported one end at a time: each end is the command or what showed before.
  const halfway =
    unacked && last.length === now.length && prev.length === now.length &&
    now.every((v, n) => near(v, n) || Math.abs(v - last[n]!) < lim.step / 2);
  // Neither the last command nor `l`: someone's hand, pending or not. A room that
  // went quiet meanwhile does not hide it; a new target or pick does.
  const foreign = prev.length === now.length && !acked && !settled && !halfway && !same(s.l ?? []);
  if (foreign && (unacked ? !!s.k && !!s.l?.length : s.ok && sameTarget && samePick)) {
    return {
      write: false,
      cmd: [],
      hand: { h: m === 'cool' ? null : now[0]!, c: m === 'heat' ? null : now[now.length - 1]!, until: 0 },
      st: { ...base, k: key, c: now.map(tidy), ok: 1, x: 'hand', l: [], r: [] },
    };
  }
  // A short unreadable reading keeps the last command standing - unless the
  // target moved, which is written plain.
  // An exact report is recorded first: what showed before it is someone's hand again.
  if (x === 'blip' && sameTarget) return none({ ...base, ...(acked && !s.ok ? { ok: 1, l: [] } : {}), x });
  if (unacked) {
    if (i.now - (s.at ?? 0) < ROOM_PACE_S) return none({ ...base, x });
    // A command the thermostat's bounds no longer allow is computed again instead.
    if ((s.n ?? 0) < ROOM_RETRIES && s.k && prev.every((v) => v >= i.dmin && v <= i.dmax))
      return { write: true, cmd: prev, hand: null, st: { ...base, at: i.now, n: (s.n ?? 0) + 1, x } };
  }
  // The helper can only lower the cap, never raise it.
  const cap = Math.min(i.max_bias, lim.maxBias);
  const low = Math.max(i.dmin - Math.min(...t), -cap);
  const high = Math.min(i.dmax - Math.max(...t), cap);
  if (low > high) return none({ ...base, k: '', x: 'limit' });
  const raw = ctrl ? i.t! - i.r! : 0;
  const want = Math.max(-cap, Math.min(cap, raw));
  let b = 0;
  if (ctrl && changed) b = round(want);
  else if (ctrl) {
    b = s.b ?? 0;
    if (Math.abs(want - b) >= 0.75 * lim.step && i.now - (s.at ?? 0) >= ROOM_PACE_S) b += want > b ? lim.step : -lim.step;
  }
  b = tidy(Math.min(high, Math.max(low, b)));
  const cmd = t.map((v) => {
    // Snapping must not carry the command past the cap (70.6 + 5 is not 76).
    let c = round(v + b);
    if (c - v > cap + 1e-6) c -= lim.step;
    else if (v - c > cap + 1e-6) c += lim.step;
    return tidy(Math.min(i.dmax, Math.max(i.dmin, c)));
  });
  let n = s.n ?? 0;
  let at = s.at ?? 0;
  let ok = 0;
  let write = false;
  // The rounded report still stands for this very command: nothing to send.
  const keep = settled && cmd.length === prev.length && !differs(cmd, prev);
  if (ctrl && Math.abs(raw) > cap) x = 'capped';
  // Given up on: the same values in the same mode are not sent again, block or no block.
  if (unacked && n >= ROOM_RETRIES && cmd.length === prev.length && !differs(cmd, prev)) x = 'error';
  else {
    n = 0;
    if (!differs(now, cmd) || keep) ok = 1;
    else {
      write = true;
      at = i.now;
    }
  }
  let l = s.ok || x === 'error' ? (s.l ?? []) : [];
  if (write) l = now.map(tidy);
  else if (unacked && x !== 'error') l = prev;
  return { write, cmd, hand: null, st: { ...base, k: key, b, c: cmd, ok, at, n, x, l, r: keep ? s.r : [] } };
}
