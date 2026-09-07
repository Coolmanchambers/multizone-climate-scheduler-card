// Off-peak holiday schedule source (backlog item 63). Pure functions, no
// Lit/hass imports.
//
// On an off-peak day a zone can follow a DIFFERENT set of rows than the
// weekday it happens to be: the maintainer's utility observes Monday holidays
// and his weekend rows are the comfortable ones, so "a holiday follows the
// weekend rows" is the whole feature for him. Per zone, never global, and the
// engine can only read the CURRENT block of a schedule entity - it cannot be
// told "use Saturday today" - so every choice except the default is realised
// as a per-zone-per-season HOLIDAY schedule entity that the card keeps in sync
// with the main schedule (a derived copy), or that the user edits directly
// (Custom). The chosen rows apply AS WRITTEN: no off-peak offset on top
// (maintainer decision 2026-09-07).

import type { DayKey, TimeRange } from './schedule-ranges';
import { ALL_DAYS } from './schedule-ranges';
import type { Week } from './schedule-view';

/**
 * Options of the per-zone `holiday_source` select, in order. The FIRST option
 * is what Home Assistant selects at creation, so it must be the one that
 * changes nothing: "Weekday rows" = a holiday runs the rows of the weekday it
 * falls on, as written (0.7.12 retired the offset that used to ride on top).
 */
export const HOLIDAY_SOURCES = [
  'Weekday rows',
  'Weekend rows',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
  'Custom',
] as const;
export type HolidaySource = (typeof HOLIDAY_SOURCES)[number];

export const HOLIDAY_DEFAULT: HolidaySource = 'Weekday rows';
export const HOLIDAY_CUSTOM: HolidaySource = 'Custom';

export function isHolidaySource(v: unknown): v is HolidaySource {
  return typeof v === 'string' && (HOLIDAY_SOURCES as readonly string[]).includes(v);
}

/**
 * True when the holiday schedule is a DERIVED copy the card must keep in sync
 * with the main schedule; false for Custom (user-owned rows). The default
 * "Weekday rows" is derived too (a day-for-day mirror) so that switching to
 * Custom later starts from a faithful copy.
 */
export function isDerivedSource(source: string): boolean {
  return isHolidaySource(source) && source !== HOLIDAY_CUSTOM;
}

/** Whether the engine will read the holiday schedule for this source. */
export function holidayRowsInUse(source: string | undefined): boolean {
  return isHolidaySource(source) && source !== HOLIDAY_DEFAULT;
}

const DAY_BY_LABEL: Record<string, DayKey> = {
  Monday: 'monday',
  Tuesday: 'tuesday',
  Wednesday: 'wednesday',
  Thursday: 'thursday',
  Friday: 'friday',
  Saturday: 'saturday',
  Sunday: 'sunday',
};

/**
 * Which day's rows a holiday source puts in force (the card's "today" badge).
 * "Weekend rows" derives from Saturday - the same representative
 * `deriveHolidayWeek` copies - a named day is itself, and Custom has rows of
 * its own that no season set displays, so it resolves to null (badge nothing).
 * Anything unrecognised falls back to the real day.
 */
export function holidayDayKey(source: string | undefined, fallback: DayKey): DayKey | null {
  if (source === HOLIDAY_CUSTOM) return null;
  if (source === 'Weekend rows') return 'saturday';
  return DAY_BY_LABEL[String(source ?? '')] ?? fallback;
}

/**
 * The holiday week for a derived source, from the MAIN schedule's week:
 *   - Weekday rows: a day-for-day mirror (identical to the main schedule, so
 *     reading it on a holiday changes nothing - and the engine does not read
 *     it for this source anyway);
 *   - Weekend rows: Saturday's rows on all seven days (on a weekday/weekend
 *     schedule that IS the weekend set; on an individual-days schedule
 *     Saturday is the representative - a utility holiday is never a Sunday
 *     already being a weekend);
 *   - a specific day: that day's rows on all seven days.
 * Custom returns null: nothing to derive, the user owns the rows.
 * Ranges are copied, never shared, so a later edit of one cannot touch the other.
 */
export function deriveHolidayWeek(main: Week, source: string): Week | null {
  if (!isDerivedSource(source)) return null;
  const copy = (rs: TimeRange[] | undefined): TimeRange[] =>
    (rs ?? []).map((r) => ({ ...r, data: { ...r.data } }));
  if (source === HOLIDAY_DEFAULT) {
    const out: Week = {};
    for (const d of ALL_DAYS) out[d] = copy(main[d]);
    return out;
  }
  const rep: DayKey = source === 'Weekend rows' ? 'saturday' : DAY_BY_LABEL[source]!;
  const out: Week = {};
  for (const d of ALL_DAYS) out[d] = copy(main[rep]);
  return out;
}

/** Key-order and whitespace independent equality of two weeks' ranges. */
export function weeksMatch(a: Week, b: Week): boolean {
  const norm = (w: Week): string =>
    JSON.stringify(
      ALL_DAYS.map((d) =>
        [...(w[d] ?? [])]
          // A native-editor range may carry no data at all (QA reviewer A m1).
          .map((r) => ({ from: r.from, to: r.to, data: sortKeys((r.data ?? {}) as Record<string, unknown>) }))
          .sort((x, y) => x.from.localeCompare(y.from)),
      ),
    );
  return norm(a) === norm(b);
}

function sortKeys(o: Record<string, unknown>): Record<string, unknown> {
  return Object.fromEntries(Object.keys(o).sort().map((k) => [k, o[k]]));
}
