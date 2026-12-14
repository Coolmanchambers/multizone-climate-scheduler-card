// Pure view logic for `layout: nest`. No Lit, no hass writes: everything here
// is a function of already-read state so each rule is unit-testable.

import type { ClimateSummary } from '../ha-adapter';
import type { DailyRuntimeDay } from './segments';

/** A room sensor reading older than this cannot be chosen (the maintainer's call: 1 hour). */
export const NEST_STALE_MIN = 60;
/** Amber warning point (a suggestion at build time; not yet confirmed). */
export const NEST_AMBER_MIN = 30;

export type AgeLevel = 'ok' | 'amber' | 'stale';

/** Age chip for a sensor row: "now", "7m", "2h", with its level. null = no usable age. */
export function ageChip(ageMs: number | undefined): { label: string; level: AgeLevel } | null {
  if (ageMs === undefined || !Number.isFinite(ageMs) || ageMs < 0) return null;
  const min = Math.floor(ageMs / 60_000);
  const label = min < 1 ? 'now' : min < 60 ? `${min}m` : `${Math.floor(min / 60)}h`;
  const level: AgeLevel = min >= NEST_STALE_MIN ? 'stale' : min >= NEST_AMBER_MIN ? 'amber' : 'ok';
  return { label, level };
}

export interface NestTile {
  /** big text in the circle: the room reading */
  now: string;
  /** small text under it: the target, or what the zone is doing instead */
  set: string;
  kind: 'temp' | 'eco' | 'off' | 'unavailable';
  /** colours the ring: heating orange, cooling blue */
  active: '' | 'heat' | 'cool';
}

function num(v: number | null | undefined): string {
  return v == null ? '–' : String(Math.round(v));
}

/** What one home-screen tile says. `reading` = the temperature the zone is going by. */
export function tileModel(s: ClimateSummary, ecoOn: boolean, reading: number | null = s.inside): NestTile {
  if (!s.available) return { now: '–', set: '', kind: 'unavailable', active: '' };
  const now = reading == null ? '–' : `${Math.round(reading)}°`;
  const active = s.action === 'heating' ? 'heat' : s.action === 'cooling' ? 'cool' : '';
  if (s.mode === 'off') return { now, set: 'Off', kind: 'off', active: '' };
  if (s.mode === 'dry') return { now, set: 'Dry', kind: 'off', active: '' };
  if (s.mode === 'fan_only' || s.mode === 'fan') return { now, set: 'Fan', kind: 'off', active: '' };
  if (ecoOn) return { now, set: 'Eco', kind: 'eco', active };
  if (s.setpoint == null && s.targetLow != null && s.targetHigh != null) {
    return { now, set: `Set ${num(s.targetLow)} · ${num(s.targetHigh)}`, kind: 'temp', active };
  }
  return { now, set: s.setpoint == null ? '' : `Set ${num(s.setpoint)}`, kind: 'temp', active };
}

export interface NestHero {
  caption: string;
  /** one number, or [low, high] in Heat-Cool; empty for words (OFF, ECO) */
  numbers: number[];
  word: string;
}

/** The hero block at the centre of the dial. */
export function heroModel(s: ClimateSummary, ecoOn: boolean): NestHero {
  if (s.mode === 'off') return { caption: '', numbers: [], word: 'OFF' };
  if (s.mode === 'dry') return { caption: '', numbers: [], word: 'DRY' };
  if (s.mode === 'fan_only' || s.mode === 'fan') return { caption: '', numbers: [], word: 'FAN ONLY' };
  if (ecoOn) return { caption: 'ECO TEMPERATURES', numbers: [], word: 'ECO' };
  if (s.setpoint == null && s.targetLow != null && s.targetHigh != null) {
    return { caption: 'HEAT · COOL', numbers: [s.targetLow, s.targetHigh], word: '' };
  }
  const caption =
    s.mode === 'heat' ? 'HEAT SET TO' : s.mode === 'cool' ? 'COOL SET TO' : s.mode === 'auto' ? 'AUTO SET TO' : 'SET TO';
  return { caption, numbers: s.setpoint != null ? [s.setpoint] : [], word: '' };
}

/** Dial geometry: a 270 degree sweep with the gap at the bottom. */
export const DIAL_A0 = -135;
export const DIAL_A1 = 135;

export function dialAngle(v: number, lo: number, hi: number): number {
  const c = Math.max(lo, Math.min(hi, v));
  return DIAL_A0 + ((c - lo) / (hi - lo)) * (DIAL_A1 - DIAL_A0);
}

/**
 * The dial's temperature range. The climate entity's own min/max when they
 * bracket the current reading (some cloud thermostats report them in the other
 * unit, so an implausible pair is ignored), else 50-90 F / 10-32 C.
 */
export function dialRange(
  attrs: Record<string, unknown> | undefined,
  inside: number | null,
  fallbackSetpoint: number | null,
): { lo: number; hi: number } {
  const ref = inside ?? fallbackSetpoint;
  const lo = attrs?.min_temp;
  const hi = attrs?.max_temp;
  if (typeof lo === 'number' && typeof hi === 'number' && lo < hi && ref != null && ref >= lo && ref <= hi) {
    return { lo, hi };
  }
  return ref != null && ref < 45 ? { lo: 10, hi: 32 } : { lo: 50, hi: 90 };
}

/** Climate modes in Nest order: the main four, then (after a divider) the mini-split extras. */
export function modeSections(modes: string[]): { main: string[]; extra: string[] } {
  const mainOrder = ['heat', 'cool', 'heat_cool', 'off'];
  const extraOrder = ['auto', 'dry', 'fan_only'];
  const main = mainOrder.filter((m) => modes.includes(m));
  const extra = extraOrder.filter((m) => modes.includes(m));
  // Any mode the card has never heard of stays reachable, after the extras.
  const rest = modes.filter((m) => !mainOrder.includes(m) && !extraOrder.includes(m));
  return { main, extra: [...extra, ...rest] };
}

export const NEST_MODE_LABEL: Record<string, string> = {
  heat: 'Heat',
  cool: 'Cool',
  heat_cool: 'Heat · Cool',
  off: 'Off',
  auto: 'Auto',
  dry: 'Dry',
  fan_only: 'Fan only',
};

/** Eco is a Nest thing: the mini-split has no preset to offer, so no button. */
export function ecoAvailable(attrs: Record<string, unknown> | undefined, preset: string | null): boolean {
  const p = attrs?.preset_modes;
  return preset !== null && Array.isArray(p) && p.includes(preset);
}

/**
 * Which fan sheet a zone gets. Plain auto/on/off fans (the Nests) run for a chosen
 * duration through the zone's fan timer; a unit with real speeds (the
 * mini-split) lists them instead. No timer and no speeds = no fan control.
 */
export function fanKind(attrs: Record<string, unknown> | undefined, hasTimer: boolean): 'speed' | 'timer' | 'none' {
  const modes = attrs?.fan_modes;
  if (Array.isArray(modes) && modes.some((m) => typeof m === 'string' && m !== 'auto' && m !== 'on' && m !== 'off')) return 'speed';
  return hasTimer ? 'timer' : 'none';
}

export function fanSpeeds(attrs: Record<string, unknown> | undefined): string[] {
  const modes = attrs?.fan_modes;
  return Array.isArray(modes) ? modes.filter((m): m is string => typeof m === 'string') : [];
}

export function fanLabel(m: string): string {
  const w = m.replace(/_/g, ' ');
  return w.charAt(0).toUpperCase() + w.slice(1);
}

export interface SensorRow {
  key: string;
  name: string;
  temp: number | null;
  chip: { label: string; level: AgeLevel } | null;
  /** age in ms when known (feeds the stale row's "No reading for" line) */
  ageMs?: number;
  /** true when it reads older than the stale point: greyed, never the one in use */
  stale: boolean;
  /** the sensor the zone is using right now (the thermostat itself when no room is in use) */
  inUse: boolean;
}

/**
 * Display-only sensor list. `usingKey` is the row in use ('' = the thermostat).
 * A stale row can never be marked in use: if the chosen room went quiet the
 * thermostat's own reading is what the zone is on.
 */
export function sensorRows(
  thermostat: { name: string; temp: number | null },
  rooms: Array<{ key: string; name: string; temp: number | null; ageMs?: number }>,
  usingKey: string,
): SensorRow[] {
  const rows: SensorRow[] = rooms.map((r) => {
    const chip = ageChip(r.ageMs);
    return { key: r.key, name: r.name, temp: r.temp, chip, ...(r.ageMs !== undefined ? { ageMs: r.ageMs } : {}), stale: chip?.level === 'stale', inUse: false };
  });
  const using = rows.find((r) => r.key === usingKey && !r.stale);
  if (using) using.inUse = true;
  return [
    { key: '', name: thermostat.name, temp: thermostat.temp, chip: { label: 'now', level: 'ok' }, stale: false, inUse: !using },
    ...rows,
  ];
}

/** "Using <Room>" under the dial; nothing while the thermostat itself is in use. */
export function usingLine(rows: SensorRow[]): string {
  const r = rows.find((x) => x.inUse && x.key !== '');
  return r ? `Using ${r.name}` : '';
}

export interface HistoryRow {
  day: number;
  label: string;
  hours: number;
  partial: boolean;
  today: boolean;
}

/** Energy History list: today first, then closed days newest first; days with no recorded history are left out. */
export function historyRows(rows: DailyRuntimeDay[], nowMs: number): HistoryRow[] {
  const closeOf = (d: DailyRuntimeDay): number => {
    if (d.end !== undefined) return d.end;
    const n = new Date(d.day);
    n.setDate(n.getDate() + 1);
    return n.getTime();
  };
  return rows
    .filter((d) => d.coverage !== 'none')
    .map((d) => ({
      day: d.day,
      label: new Date(d.day).toLocaleDateString(undefined, { weekday: 'short', day: 'numeric' }),
      hours: d.hours,
      partial: d.coverage === 'partial',
      today: closeOf(d) > nowMs,
    }))
    .sort((a, b) => b.day - a.day);
}

/** "1¼ hr" style label; under an hour reads in minutes, as the Nest app does. */
export function usageLabel(hours: number): string {
  if (!Number.isFinite(hours) || hours <= 0) return 'No usage';
  const q = Math.round(hours * 4) / 4;
  if (q < 1) return `${Math.max(1, Math.round(hours * 60))} min`;
  const whole = Math.floor(q);
  const f = q - whole;
  return `${whole}${f === 0.25 ? '¼' : f === 0.5 ? '½' : f === 0.75 ? '¾' : ''} hr`;
}

/** Only the exact value `nest` opts in; anything else keeps the default layout. */
export function isNestLayout(config: { layout?: unknown } | undefined): boolean {
  return config?.layout === 'nest';
}

/** "No reading for 2 h 10 min" tail for a stale row. */
export function quietFor(ageMs: number): string {
  const min = Math.max(0, Math.floor(ageMs / 60_000));
  const h = Math.floor(min / 60);
  const m = min % 60;
  return h === 0 ? `${m} min` : m === 0 ? `${h} h` : `${h} h ${m} min`;
}
