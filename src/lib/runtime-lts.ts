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
  /** Minute of the hour in the chosen zone, 0-59. */
  minute: number;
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
    minute: '2-digit',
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
    return { date: `${p.year}-${p.month}-${p.day}`, y: Number(p.year), m: Number(p.month), d: Number(p.day), hour, minute: Number(p.minute) };
  };
}

/**
 * The instant of local midnight on a calendar date in `timeZone`. Starts from
 * the UTC instant of that wall-clock date and corrects by the offset the zone
 * shows there; two passes cover an offset that changes at the boundary. A
 * midnight that does not exist (a zone whose DST starts at 00:00) converges
 * on the first instant that does. Falls back to the browser zone when the
 * name is unrecognised, like calendarIn.
 */
function zonedMidnight(y: number, m: number, d: number, cal: (t: number) => CalendarDay): number {
  const target = `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
  let t = Date.UTC(y, m - 1, d);
  for (let i = 0; i < 3; i++) {
    const c = cal(t);
    const wallMin = (Date.UTC(c.y, c.m - 1, c.d) - Date.UTC(y, m - 1, d)) / 60_000 + c.hour * 60 + c.minute;
    if (wallMin === 0) return t;
    t -= wallMin * 60_000;
  }
  // A midnight that does not exist (DST starting at 00:00 - Cairo, Beirut)
  // makes the loop above oscillate and can settle an hour EARLY, on the
  // previous date (QA reviewer B, C8). Walk to the first instant that is on
  // the target date: forward while still on the day before, back while past
  // it, in 15-minute steps (offsets are whole quarter hours).
  const STEP = 15 * 60_000;
  for (let i = 0; i < 12 && cal(t).date < target; i++) t += STEP;
  for (let i = 0; i < 12 && cal(t - STEP).date >= target; i++) t -= STEP;
  return t;
}

export interface ServerDayBound {
  /** browser-local midnight of the server's calendar date - the label key the 30-day view uses */
  day: number;
  /** the server zone's midnight instants that open and close the day */
  start: number;
  end: number;
}

/**
 * The last `days` calendar days of the SERVER's zone, oldest first (item 64):
 * where a run belongs is decided by the zone the install lives in, not by
 * the viewer's browser - the 30-day view already cut days that way, and the
 * 10-day view disagreed with it for a cross-zone viewer. An absent or
 * unrecognised zone yields the browser's own midnights, the pre-item-64 cut.
 */
export function serverDayBounds(nowMs: number, days: number, timeZone: string | undefined): ServerDayBound[] {
  let cal: (t: number) => CalendarDay;
  let known = true;
  try {
    if (timeZone) new Intl.DateTimeFormat('en-US', { timeZone });
    else known = false;
  } catch {
    known = false;
  }
  if (!known) {
    const out: ServerDayBound[] = [];
    for (let i = days - 1; i >= 0; i--) {
      const d = new Date(nowMs);
      d.setHours(0, 0, 0, 0);
      d.setDate(d.getDate() - i);
      const start = d.getTime();
      d.setDate(d.getDate() + 1);
      out.push({ day: start, start, end: d.getTime() });
    }
    return out;
  }
  cal = calendarIn(timeZone);
  const today = cal(nowMs);
  const out: ServerDayBound[] = [];
  for (let i = days - 1; i >= 0; i--) {
    const t = new Date(Date.UTC(today.y, today.m - 1, today.d - i));
    const y = t.getUTCFullYear();
    const m = t.getUTCMonth() + 1;
    const d = t.getUTCDate();
    const n = new Date(Date.UTC(y, m - 1, d + 1));
    out.push({
      day: new Date(y, m - 1, d).getTime(),
      start: zonedMidnight(y, m, d, cal),
      end: zonedMidnight(n.getUTCFullYear(), n.getUTCMonth() + 1, n.getUTCDate(), cal),
    });
  }
  return out;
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
