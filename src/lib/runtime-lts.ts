/**
 * Runtime history from long-term statistics (backlog 42b).
 *
 * The per-zone `runtime_mirror` template sensor carries `state_class:
 * measurement`, so Home Assistant keeps daily statistics for it forever - the
 * one thing the history_stats `runtime_today` sensor cannot have. Because the
 * mirror copies a value that climbs from 0 at midnight to the day's total, a
 * day's runtime is that day's statistics MAX. Everything here is pure so it
 * can be pinned with a fixed clock (CI runs at UTC).
 */

/** One complete local day of runtime, from long-term statistics. */
export interface LtsDay {
  /** Local-midnight timestamp (ms) of the day. */
  day: number;
  hours: number;
}

/** The shape `recorder/statistics_during_period` returns per row (subset). */
export interface RawStatRow {
  /** Epoch ms on current cores; older cores sent an ISO string. */
  start?: number | string | null;
  /** Bucket end, same encoding as start. Present on current cores. */
  end?: number | string | null;
  max?: number | null;
}

/** Local midnight `days - 1` days before `nowMs` - the first bucket to ask for. */
export function ltsWindowStart(nowMs: number, days: number): number {
  const d = new Date(nowMs);
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - (days - 1));
  return d.getTime();
}

/** Local midnight of the day containing `nowMs`. */
export function localDayStart(nowMs: number): number {
  const d = new Date(nowMs);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

function parseStart(v: RawStatRow['start']): number | undefined {
  if (typeof v === 'number' && Number.isFinite(v)) return v;
  if (typeof v === 'string') {
    const t = Date.parse(v);
    return Number.isFinite(t) ? t : undefined;
  }
  return undefined;
}

/**
 * Statistics rows -> complete days, oldest first.
 *
 * Drops rows without a finite non-negative max, rows whose start cannot be
 * parsed, and every UNFINISHED bucket - the current day's max is "so far" and
 * the drawer header already shows it live; drawing it as a finished column
 * would understate the day. A bucket is finished when its own `end` has
 * passed `nowMs`: Home Assistant buckets days in ITS time zone while the
 * browser's midnight may differ, so comparing starts against the browser's
 * "today" drew the server's running day as complete for viewers in another
 * zone (QA 2026-09-05). Rows without `end` (older cores) fall back to the
 * browser-local rule. Duplicate day buckets keep the later value.
 */
export function normalizeLtsRows(rows: RawStatRow[], todayStart: number, nowMs?: number): LtsDay[] {
  const byDay = new Map<number, number>();
  for (const r of rows ?? []) {
    const day = parseStart(r?.start);
    if (day === undefined) continue;
    const end = parseStart(r?.end);
    const finished = end !== undefined && nowMs !== undefined ? end <= nowMs : day < todayStart;
    if (!finished) continue;
    const max = r?.max;
    if (typeof max !== 'number' || !Number.isFinite(max) || max < 0) continue;
    byDay.set(day, max);
  }
  return [...byDay.entries()].map(([day, hours]) => ({ day, hours })).sort((a, b) => a.day - b.day);
}

export interface LtsSummary {
  count: number;
  avg: number;
  max: number;
  first: number;
  last: number;
}

/** Average / max / span of a normalized day list; null when there is nothing to summarize. */
export function summarizeLts(rows: LtsDay[]): LtsSummary | null {
  if (!rows.length) return null;
  let sum = 0;
  let max = 0;
  for (const r of rows) {
    sum += r.hours;
    if (r.hours > max) max = r.hours;
  }
  return {
    count: rows.length,
    avg: sum / rows.length,
    max,
    first: rows[0]!.day,
    last: rows[rows.length - 1]!.day,
  };
}
