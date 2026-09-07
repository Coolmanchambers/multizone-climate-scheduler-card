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

const HOUR = 3_600_000;

interface CalendarDay {
  /** "YYYY-MM-DD" in the chosen zone - the grouping key. */
  date: string;
  y: number;
  m: number;
  d: number;
  /** Hour of day in the chosen zone, 0-23. */
  hour: number;
}

/**
 * The calendar date and hour of an instant in `timeZone` - the SERVER's zone,
 * because that is the zone the runtime mirror resets in and the zone Home
 * Assistant buckets its days by. An absent or unrecognised zone falls back to
 * the browser's own (the pre-0.7.9 behaviour, correct whenever the two match).
 */
function calendarIn(timeZone: string | undefined): (t: number) => CalendarDay {
  const opts: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    // Both spellings: `hour12` wins where both are honoured, and an engine that
    // ignores `hourCycle` would otherwise hand back 12-hour parts, where
    // midnight prints "12" and the carry bucket would silently be kept.
    hour12: false,
    hourCycle: 'h23',
  };
  let fmt: Intl.DateTimeFormat;
  try {
    fmt = new Intl.DateTimeFormat('en-US', { ...opts, timeZone });
  } catch {
    fmt = new Intl.DateTimeFormat('en-US', opts);
  }
  return (t) => {
    const p: Record<string, string> = {};
    for (const part of fmt.formatToParts(t)) p[part.type] = part.value;
    const hour = Number(p.hour) % 24; // some engines print "24" for midnight
    return { date: `${p.year}-${p.month}-${p.day}`, y: Number(p.year), m: Number(p.month), d: Number(p.day), hour };
  };
}

/**
 * HOURLY statistics rows -> complete days, oldest first (backlog 59).
 *
 * A day's runtime is the max of the mirror over that day, but NOT over its
 * first bucket: the mirror copies `runtime_today`, which resets ~35 s AFTER
 * midnight, and Home Assistant's statistics count the value standing at a
 * bucket's start. So the first bucket of every day inherits the previous day's
 * total, and a day-period max (what 0.7.8 read) could never fall below the day
 * before it - a quiet day after a busy one drew as the busy one. Dropping the
 * bucket that contains the reset removes the carry; the real total lives in
 * the last bucket of the day, which is kept. That bucket is each day's
 * EARLIEST one when it starts within the day's first two hours: hour 0 on a
 * normal day, hour 1 in a zone whose DST starts at midnight (no hour 0 that
 * day) or when Home Assistant only came back at 01:00. A day whose statistics
 * begin later (the sensor was created mid-day) keeps its first bucket: nothing
 * carried into it. "Day" and "hour" are judged in the SERVER's zone
 * (`timeZone`, from hass.config.time_zone): the reset happens at the server's
 * midnight, so a viewer in another zone must not re-cut the days at their own
 * (QA 2026-09-07, reviewers A and B, both executed the cross-zone carry).
 *
 * Drops rows without a finite non-negative max, rows whose start cannot be
 * parsed, every UNFINISHED bucket (its own `end` past `nowMs`; a row without
 * `end`, older cores, is taken as one hour long), and every bucket of the
 * server's RUNNING day - a partial day's max is "so far", and the drawer
 * header shows that live. The returned `day` is the browser-local midnight of
 * the server's calendar date, so labels read as the server's days. Known
 * limit: if Home Assistant was down across midnight and past 02:00, the
 * bucket the reset finally lands in still carries and that day over-reports.
 */
export function normalizeHourlyLtsRows(rows: RawStatRow[], nowMs: number, timeZone?: string): LtsDay[] {
  const cal = calendarIn(timeZone);
  const today = cal(nowMs).date;
  const byDay = new Map<string, { key: number; buckets: Array<{ start: number; hour: number; max: number }> }>();
  for (const r of rows ?? []) {
    const start = parseStart(r?.start);
    if (start === undefined) continue;
    const end = parseStart(r?.end) ?? start + HOUR;
    if (end <= start || end > nowMs) continue;
    const max = r?.max;
    if (typeof max !== 'number' || !Number.isFinite(max) || max < 0) continue;
    const c = cal(start);
    if (c.date >= today) continue;
    let entry = byDay.get(c.date);
    if (!entry) {
      entry = { key: new Date(c.y, c.m - 1, c.d, 0, 0, 0, 0).getTime(), buckets: [] };
      byDay.set(c.date, entry);
    }
    entry.buckets.push({ start, hour: c.hour, max });
  }
  const out: LtsDay[] = [];
  for (const { key, buckets } of byDay.values()) {
    const first = Math.min(...buckets.map((b) => b.start));
    const carryStart = buckets.some((b) => b.start === first && b.hour <= 1) ? first : undefined;
    let hours: number | undefined;
    for (const b of buckets) {
      if (b.start === carryStart) continue;
      if (hours === undefined || b.max > hours) hours = b.max;
    }
    if (hours !== undefined) out.push({ day: key, hours });
  }
  return out.sort((a, b) => a.day - b.day);
}

/**
 * The top of the 30-day view's hour axis (backlog 60): the smallest "round"
 * hour count at or above the month's max, so the top label reads as a
 * plain number and the tallest column reaches it. Never below 1.
 */
export function niceCeiling(max: number): number {
  if (!(max > 0)) return 1;
  for (const s of [1, 2, 4, 6, 8, 12, 16, 24]) if (max <= s) return s;
  return Math.ceil(max / 12) * 12;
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
