// Pure edits behind the `layout: nest` bubble schedule. One day = one list of
// instant blocks in time order; the card saves it through replaceSetBlocks.

import { ALL_DAYS, type DayKey, type ScheduleBlock } from './schedule-ranges';
import { timeToMin, minToTime } from './schedule-view';
import { roomLimits } from './room-control';

export type TempField = 'cool_temp' | 'heat_temp';

export interface TempLimits {
  lo: number;
  hi: number;
  /** smallest heat-to-cool spread in Heat-Cool */
  gap: number;
}

const STEP = 15;
const LAST = 1425;

/** Which numbers a block's mode writes, cool first (the pill draws them top down). */
export function blockFields(b: ScheduleBlock): TempField[] {
  if (b.mode === 'heat_cool') return ['cool_temp', 'heat_temp'];
  if (b.mode === 'heat') return ['heat_temp'];
  return b.mode === 'cool' ? ['cool_temp'] : [];
}

export function tempLimits(attrs: Record<string, unknown> | undefined, units: 'F' | 'C'): TempLimits {
  const num = (v: unknown, d: number) => (typeof v === 'number' && Number.isFinite(v) ? v : d);
  const c = units === 'C';
  const lo = num(attrs?.min_temp, NaN);
  const hi = num(attrs?.max_temp, NaN);
  // Some mini-splits report their limits in the other unit (see clampSetpoint). The size
  // tells: no thermostat goes above 45 C, or stops at 45 F. So does a reported
  // temperature between them (a metric install whose config never set `units`).
  const seen = [attrs?.temperature, attrs?.target_temp_low, attrs?.target_temp_high, attrs?.current_temperature];
  const ok = lo < hi && (c === hi <= 45 || seen.some((v) => typeof v === 'number' && v >= lo && v <= hi));
  return { lo: ok ? lo : c ? 5 : 45, hi: ok ? hi : c ? 35 : 95, gap: roomLimits(units).gap };
}

export function snapTime(min: number): number {
  return Math.max(0, Math.min(LAST, Math.round(min / STEP) * STEP));
}

/**
 * The block with its start moved, snapped to 15 minutes and held 15 minutes
 * clear of its neighbours. A day with one block is stored as 00:00-24:00, so
 * its time cannot move.
 */
export function moveTime(blocks: ScheduleBlock[], idx: number, toMin: number): ScheduleBlock[] {
  const b = blocks[idx];
  if (!b || blocks.length < 2) return blocks;
  const cur = timeToMin(b.time);
  const lo = idx > 0 ? timeToMin(blocks[idx - 1]!.time) + STEP : 0;
  // A block already past 23:45 (HA's own editor) is never pulled earlier by the cap.
  const hi = idx < blocks.length - 1 ? timeToMin(blocks[idx + 1]!.time) - STEP : Math.max(LAST, cur);
  if (lo > hi) return blocks;
  const t = Math.max(lo, Math.min(hi, snapTime(toMin)));
  const time = `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`;
  return blocks.map((x, i) => (i === idx ? { ...x, time } : x));
}

/** One target changed by `delta`; in Heat-Cool the other one is pushed to keep the gap. */
export function stepTemp(b: ScheduleBlock, field: TempField, delta: number, lim: TempLimits): ScheduleBlock {
  const cur = b[field];
  if (cur == null || delta === 0) return b;
  const v = Math.max(lim.lo, Math.min(lim.hi, cur + delta));
  const out = { ...b, [field]: v };
  if (b.mode === 'heat_cool' && out.cool_temp != null && out.heat_temp != null && out.cool_temp - out.heat_temp < lim.gap) {
    if (field === 'heat_temp') {
      out.heat_temp = Math.min(v, lim.hi - lim.gap);
      out.cool_temp = out.heat_temp + lim.gap;
    } else {
      out.cool_temp = Math.max(v, lim.lo + lim.gap);
      out.heat_temp = out.cool_temp - lim.gap;
    }
  }
  return out;
}

/**
 * A new block at the tapped time, copying the mode and targets in force there
 * (before the first block that is the day's last one, the stored overnight
 * rule), or `seed` on a day with no real block. null when a block already
 * starts at that quarter hour.
 */
export function addBlock(blocks: ScheduleBlock[], atMin: number, seed?: ScheduleBlock): { blocks: ScheduleBlock[]; idx: number } | null {
  const t = snapTime(atMin);
  const time = minToTime(t);
  if (blocks.length === 0 || blocks.some((b) => b.time === time && !b.gap)) return null;
  // Copy the nearest real block before it; an off period has no temperatures to copy.
  const real = blocks.filter((b) => !b.gap);
  if (real.length === 0 && !seed) return null;
  const before = real.filter((b) => timeToMin(b.time) < t);
  const { gap: _gap, ...from } = before[before.length - 1] ?? real[real.length - 1] ?? seed!;
  void _gap;
  // A name no other block of the day has: the applied marker is mode, name and
  // targets, so two equal "New block" rows in a row would look already applied.
  const names = new Set(blocks.map((b) => b.name));
  let n = 1;
  while (names.has(`New block ${n}`)) n++;
  const added: ScheduleBlock = { ...from, time, name: `New block ${n}` };
  // On the start of an off period it takes that period's place.
  const out = [...blocks.filter((b) => b.time !== time), added].sort((a, b) => a.time.localeCompare(b.time));
  return { blocks: out, idx: out.indexOf(added) };
}

/** null for the last block: a day has to say something. */
export function removeBlock(blocks: ScheduleBlock[], idx: number): ScheduleBlock[] | null {
  if (blocks.length <= 1 || !blocks[idx]) return null;
  return blocks.filter((_, i) => i !== idx);
}

/** Copy: the same blocks, as separate objects, for each of the other six days. */
export function copyToOtherDays(from: DayKey, blocks: ScheduleBlock[]): Array<[DayKey, ScheduleBlock[]]> {
  return ALL_DAYS.filter((d) => d !== from).map((d) => [d, blocks.map((b) => ({ ...b }))]);
}

export function scheduleTitle(all: ScheduleBlock[]): string {
  const modes = new Set(all.filter((b) => !b.gap).map((b) => b.mode));
  if (modes.size !== 1) return 'Schedule';
  const [m] = modes;
  return m === 'heat_cool' ? 'Heat and cool schedule' : m === 'cool' ? 'Cool schedule' : m === 'heat' ? 'Heat schedule' : 'Schedule';
}
