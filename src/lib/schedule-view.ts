// Reading + editing views over a schedule helper's weekly config (S8).
// Pure functions - the card fetches the week via schedule/list and renders/edits
// through these. Inverse of schedule-ranges.ts's blocks→ranges conversion.

import type { ScheduleBlock, TimeRange, DayKey } from './schedule-ranges';
import { ALL_DAYS } from './schedule-ranges';
import type { BlockMode } from '../types';

export type Week = Partial<Record<DayKey, TimeRange[]>>;

const dataOfRange = (r: TimeRange): ScheduleBlock => dataOf(r);
function dataOf(r: TimeRange): ScheduleBlock {
  const d = r.data as {
    block?: string;
    mode?: BlockMode;
    cool_temp?: number | null;
    heat_temp?: number | null;
  };
  return {
    time: r.from.slice(0, 5),
    name: d.block ?? '?',
    // A row made in Home Assistant's own editor may have no mode: its temperatures say it.
    mode: d.mode ?? (d.heat_temp == null ? 'cool' : d.cool_temp == null ? 'heat' : 'heat_cool'),
    cool_temp: d.cool_temp ?? null,
    heat_temp: d.heat_temp ?? null,
  };
}

function sameData(a: TimeRange, b: TimeRange): boolean {
  const da = dataOf(a);
  const db = dataOf(b);
  return (
    da.name === db.name &&
    da.mode === db.mode &&
    da.cool_temp === db.cool_temp &&
    da.heat_temp === db.heat_temp
  );
}

/**
 * Inverse of blocksToDayRanges: contiguous ranges → instant blocks.
 * The 00:00 head range is the previous night's tail when its data matches the
 * final range of the day - in that case it is dropped (its instant belongs to
 * the prior evening).
 */
export function rangesToDayBlocks(ranges: TimeRange[]): ScheduleBlock[] {
  if (ranges.length === 0) return [];
  const sorted = [...ranges].sort((a, b) => a.from.localeCompare(b.from));
  const first = sorted[0]!;
  const last = sorted[sorted.length - 1]!;
  const dropHead =
    sorted.length > 1 && first.from === '00:00:00' && sameData(first, last);
  const kept = dropHead ? sorted.slice(1) : sorted;
  return kept.map(dataOf);
}

/**
 * rangesToDayBlocks for an editor that keeps off periods: each gap between
 * ranges (and an empty day) becomes a `gap` block at its start, which
 * blocksBackToRanges writes back as no range. A week without gaps gives the
 * same blocks as rangesToDayBlocks.
 */
/** HH:MM with no editor clamp: an imported boundary keeps its real minute (23:46 stays 23:46). */
const exactTime = (min: number): string => `${String(Math.floor(min / 60)).padStart(2, '0')}:${String(min % 60).padStart(2, '0')}`;

export function rangesToDayBlocksWithGaps(ranges: TimeRange[]): ScheduleBlock[] {
  const gaps = stripSegmentsFromRanges(ranges)
    .filter((s) => s.block === null)
    .map((s): ScheduleBlock => ({ time: exactTime(s.fromMin), name: '', mode: 'off', cool_temp: null, heat_temp: null, gap: true }));
  if (gaps.length === 0) return rangesToDayBlocks(ranges);
  // With an off period in the day, a 00:00 range is a block of its own, not the night's tail.
  return [...ranges.map(dataOf), ...gaps].sort((a, b) => a.time.localeCompare(b.time));
}

const JS_DAY_TO_KEY: DayKey[] = [
  'sunday',
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
];

function hm(now: Date): string {
  return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
}

/** The next block INSTANT after now (skips the overnight-tail head ranges). */
function sameBlockData(a: ScheduleBlock, b: ScheduleBlock): boolean {
  return (
    a.name === b.name && a.mode === b.mode && a.cool_temp === b.cool_temp && a.heat_temp === b.heat_temp
  );
}

export interface ResolvedBlock extends ScheduleBlock {
  day: DayKey;
  /** minutes from `now` until this block starts (next-block resolution only) */
  minutesUntil?: number;
}

/**
 * Next SETPOINT TRANSITION after `now`. Works on the raw ranges rather than
 * rangesToDayBlocks so midnight is handled truthfully (QA-R A1-1/A1-2): a
 * range start counts as a transition only when its data differs from the data
 * in effect immediately before it (the previous range, or the previous day's
 * last range at 00:00). A hold schedule that never changes returns null
 * instead of a phantom midnight block; a real midnight change (different
 * overnight temps between day-sets) is reported. Day iteration walks weekday
 * indices, not epoch milliseconds, so DST days are never skipped (A1-4).
 */
export function nextBlockAfter(week: Week, now: Date): ResolvedBlock | null {
  const startIdx = now.getDay();
  const nowMin = now.getHours() * 60 + now.getMinutes();
  const nowT = `${hm(now)}:00`;
  // Memoized per weekday: prevLastData re-walks days, so without this the
  // same day arrays get copied+sorted dozens of times per call (scan S13-A3).
  const rangeCache = new Map<number, TimeRange[]>();
  const dayRanges = (idx: number): TimeRange[] => {
    const norm = (((startIdx + idx) % 7) + 7) % 7;
    let rs = rangeCache.get(norm);
    if (!rs) {
      rs = [...(week[JS_DAY_TO_KEY[norm]!] ?? [])].sort((a, b) => a.from.localeCompare(b.from));
      rangeCache.set(norm, rs);
    }
    return rs;
  };
  const prevLastData = (idx: number): ScheduleBlock | null => {
    for (let back = 1; back <= 7; back++) {
      const rs = dayRanges(idx - back);
      if (rs.length) return dataOfRange(rs[rs.length - 1]!);
    }
    return null;
  };
  for (let offset = 0; offset <= 7; offset++) {
    const rs = dayRanges(offset);
    for (let i = 0; i < rs.length; i++) {
      const r = rs[i]!;
      if (offset === 0 && r.from <= nowT) continue;
      if (offset === 7 && r.from > nowT) break;
      const before = i > 0 ? dataOfRange(rs[i - 1]!) : prevLastData(offset);
      const b = dataOfRange(r);
      if (before && sameBlockData(before, b)) continue;
      const [bh, bm] = r.from.slice(0, 5).split(':').map(Number);
      const minutesUntil = offset * 1440 + (bh! * 60 + bm!) - nowMin;
      if (minutesUntil <= 0) continue;
      const day = JS_DAY_TO_KEY[(startIdx + offset) % 7]!;
      return { ...b, day, minutesUntil };
    }
  }
  return null;
}

/**
 * True when any day's ranges do not contiguously cover 00:00-24:00. Schedules
 * authored in HA's native grid editor may contain OFF periods; the card's
 * block model would silently convert them into active coverage on save
 * (QA-R A1-3), so gap-weeks must be treated as read-only by the editor.
 */
export function weekHasGaps(week: Week): boolean {
  for (const d of ALL_DAYS) {
    const rs = [...(week[d] ?? [])].sort((a, b) => a.from.localeCompare(b.from));
    if (rs.length === 0) return true;
    if (rs[0]!.from !== '00:00:00') return true;
    for (let i = 1; i < rs.length; i++) {
      if (rs[i]!.from !== rs[i - 1]!.to) return true;
    }
    if (rs[rs.length - 1]!.to !== '24:00:00') return true;
  }
  return false;
}

/** Strip geometry straight from ranges, representing OFF gaps as block:null. */
export function stripSegmentsFromRanges(
  ranges: TimeRange[],
): Array<{ block: ScheduleBlock | null; fromMin: number; toMin: number }> {
  const rs = [...ranges].sort((a, b) => a.from.localeCompare(b.from));
  const out: Array<{ block: ScheduleBlock | null; fromMin: number; toMin: number }> = [];
  let cur = 0;
  for (const r of rs) {
    const f = timeToMin(r.from.slice(0, 5));
    const t = r.to === '24:00:00' ? 1440 : timeToMin(r.to.slice(0, 5));
    if (f > cur) out.push({ block: null, fromMin: cur, toMin: f });
    out.push({ block: dataOfRange(r), fromMin: f, toMin: t });
    cur = t;
  }
  if (cur < 1440) out.push({ block: null, fromMin: cur, toMin: 1440 });
  return out;
}

/**
 * Replace an entire set's block list across every day it covers (SE2 editor:
 * supports add/remove/rename, not just per-block patches). Other days keep
 * their existing ranges untouched.
 */
export function replaceSetBlocks(week: Week, setDays: DayKey[], blocks: ScheduleBlock[]): Week {
  const out: Week = {};
  for (const day of ALL_DAYS) {
    // A targeted day is written even when the stored week left its key out (an empty day).
    if (setDays.includes(day)) out[day] = blocksBackToRanges(blocks);
    else if (week[day]) out[day] = week[day];
  }
  return out;
}

export function timeToMin(time: string): number {
  const [h, m] = time.split(':').map(Number);
  return (h ?? 0) * 60 + (m ?? 0);
}

export function minToTime(min: number): string {
  const v = Math.max(0, Math.min(1425, min));
  return `${String(Math.floor(v / 60)).padStart(2, '0')}:${String(v % 60).padStart(2, '0')}`;
}

/** blocks → contiguous ranges (mirror of schedule-ranges, local to avoid cycle). */
function blocksBackToRanges(blocks: ScheduleBlock[]): TimeRange[] {
  const sorted = [...blocks].sort((a, b) => a.time.localeCompare(b.time));
  if (sorted.length === 0) return [];
  const first = sorted[0]!;
  const last = sorted[sorted.length - 1]!;
  // The schedule helper rejects null data values ("expected bool ... Got None") -
  // temps must be OMITTED when absent, never sent as null.
  const toData = (b: ScheduleBlock) => ({
    block: b.name,
    mode: b.mode,
    ...(b.cool_temp != null ? { cool_temp: b.cool_temp } : {}),
    ...(b.heat_temp != null ? { heat_temp: b.heat_temp } : {}),
  });
  if (sorted.length === 1) return first.gap ? [] : [{ from: '00:00:00', to: '24:00:00', data: toData(first) }];
  const ranges: TimeRange[] = [];
  if (first.time !== '00:00' && !last.gap) {
    ranges.push({ from: '00:00:00', to: `${first.time}:00`, data: toData(last) });
  }
  for (let i = 0; i < sorted.length; i++) {
    const cur = sorted[i]!;
    const next = sorted[i + 1];
    if (cur.gap) continue;
    ranges.push({
      from: `${cur.time}:00`,
      to: next ? `${next.time}:00` : '24:00:00',
      data: toData(cur),
    });
  }
  return ranges;
}

