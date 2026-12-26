// What the card reads back from a room-controlled zone, and what it writes.
// The generated room automation is the only writer of the thermostat; the card
// only picks the room and stores a hold. Pure functions over hass states.

import type { HassLike } from '../ha-types';
import type { ClimateSummary } from '../ha-adapter';
import type { ZoneConfig, TemperatureUnits } from '../types';
import { slugify, zoneEntityId } from './naming';
import { steeringRooms } from './provisioning';
import { roomLimits, type RoomHold, type RoomState } from './room-control';

/** The select option that means "no room": the thermostat's own reading. */
export const THERMOSTAT = 'Thermostat';

export interface RoomControl {
  selectId: string;
  holdId: string;
  /** selected option label */
  selected: string;
  /** room entity -> select option */
  labels: Map<string, string>;
  st: RoomState;
  /** the hold still running, or empty */
  hold: RoomHold;
  /** true while the automation is deciding this zone's setpoints */
  /** the zone's schedule switch is on: +/- never writes the thermostat */
  enabled: boolean;
  controlled: boolean;
  /** true when +/- must store a hold rather than write the thermostat */
  holds: boolean;
  /** the mode the numbers belong to */
  mode: string;
  heat: number | null;
  cool: number | null;
}

function json<T>(raw: string | undefined): T {
  try {
    const v = JSON.parse(raw ?? '') as unknown;
    return (v && typeof v === 'object' ? v : {}) as T;
  } catch {
    return {} as T;
  }
}

/**
 * null = Apply has not provisioned room control for this zone. Decided from what
 * exists in Home Assistant, not the card config: the automation keeps running
 * after the option is switched off, until the next Apply removes it.
 * `pendingHold`: a hold just written that Home Assistant has not reported yet.
 */
export function roomControl(hass: HassLike, prefix: string, zone: ZoneConfig, nowS = Date.now() / 1000, pendingHold?: string): RoomControl | null {
  const rooms = steeringRooms(zone.room_sensors);
  if (!zone.name) return null;
  const slug = slugify(zone.name);
  const state = hass.states[zoneEntityId('room_state', prefix, slug)];
  if (!state) return null;
  const selectId = zoneEntityId('target_room_select', prefix, slug);
  const holdId = zoneEntityId('room_hold', prefix, slug);
  const st = json<RoomState>(state.state);
  const stored = json<RoomHold>(pendingHold ?? hass.states[holdId]?.state);
  const hold = (stored.until ?? 0) > nowS ? stored : {};
  // k is "mode|target|[target|]room": what the last command was computed from.
  const parts = String(st.k ?? '').split('|');
  const enabled = hass.states[zoneEntityId('zone_enabled', prefix, slug)]?.state === 'on';
  const controlled = enabled && parts.length >= 3;
  const climate = hass.states[zone.entity];
  const mode = controlled ? parts[0]! : String(climate?.state ?? '');
  const range = mode === 'heat_cool';
  const attrs = climate?.attributes ?? {};
  const nums = controlled
    ? parts.slice(1, -1).map(Number)
    : (range ? [attrs.target_temp_low, attrs.target_temp_high] : [attrs.temperature]).map(Number);
  // Direct writes only where the automation is deliberately standing down.
  const holds = enabled && ['heat', 'cool', 'heat_cool'].includes(mode) && !['off', 'eco', 'guard', 'noblock'].includes(st.x ?? '');
  return {
    selectId,
    holdId,
    selected: hass.states[selectId]?.state ?? THERMOSTAT,
    labels: new Map(rooms.map((r) => [r.entity, r.label])),
    st,
    hold,
    enabled,
    controlled,
    holds,
    mode,
    heat: mode === 'cool' ? null : ((controlled ? hold.h : null) ?? nums[0]!),
    cool: mode === 'heat' ? null : ((controlled ? hold.c : null) ?? nums[nums.length - 1]!),
  };
}

/** The thermostat's summary with the TARGET in place of the compensated command. */
export function shownSummary(s: ClimateSummary, rc: RoomControl | null): ClimateSummary {
  if (!rc?.controlled) return s;
  const pair = rc.mode === 'heat_cool';
  return {
    ...s,
    setpoint: pair ? null : rc.mode === 'heat' ? rc.heat : rc.cool,
    targetLow: pair ? rc.heat : null,
    targetHigh: pair ? rc.cool : null,
  };
}

/** The room the zone is running on right now; '' = the thermostat itself. */
export function roomInUse(rc: RoomControl | null): string {
  if (!rc?.controlled || rc.st.x === 'silent' || rc.st.x === 'range') return '';
  for (const [entity, label] of rc.labels) if (label === rc.selected) return entity;
  return '';
}

/** A hold after moving one end; null when Heat-Cool would end up too close. */
export function holdValue(rc: RoomControl, end: 'h' | 'c', value: number, until: number, units: TemperatureUnits): string | null {
  const next: RoomHold = { h: rc.hold.h ?? null, c: rc.hold.c ?? null, [end]: value, until };
  if (rc.mode === 'heat_cool') {
    const heat = end === 'h' ? value : rc.heat!;
    const cool = end === 'c' ? value : rc.cool!;
    if (cool - heat < roomLimits(units).gap) return null;
  }
  return JSON.stringify(next);
}

/** Lines under the room list: why the room is not in use, and the Nest's number. */
export function roomNotes(rc: RoomControl): string[] {
  const out: string[] = [];
  const room = rc.selected;
  const x = rc.st.x;
  if (x === 'gap') out.push('Heat and cool targets are too close together to apply.');
  if (x === 'nodata') out.push("Nothing to write: the schedule block has no temperature for the thermostat's mode, or the thermostat's setpoint is unreadable.");
  if (x === 'limit') out.push('The target is outside what the thermostat can reach.');
  // +/- does nothing on an enabled zone while it is stood down, so say why.
  if (rc.enabled && !rc.holds) {
    const why: Record<string, string> = {
      off: 'The schedule block or the thermostat is off',
      eco: 'Eco is on',
      guard: 'The guard entity is on',
      noblock: 'No schedule block is in force',
    };
    const reason = why[x ?? ''] ?? 'The thermostat is not in a mode that takes a target';
    if (reason) out.push(`${reason}, so + and - are unavailable.`);
  }
  if (!rc.controlled) return out;
  if (x === 'silent') out.push(`${room} has not reported. Using the thermostat until it does.`);
  else if (x === 'range') out.push(`${room} reads out of range. Using the thermostat.`);
  else if (x === 'capped') out.push('The adjustment for this room is at its limit.');
  else if (x === 'error') out.push('The thermostat did not confirm the last change.');
  const targets = [rc.heat, rc.cool].filter((v): v is number => v !== null);
  const sent = rc.st.c ?? [];
  if (sent.length && sent.join() !== targets.join()) out.push(`Thermostat set to ${sent.join(' · ')}°.`);
  return out;
}
