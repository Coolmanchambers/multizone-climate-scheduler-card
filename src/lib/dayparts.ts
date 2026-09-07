// Dayparts (long-term room steering, backlog 61): the rows a person edits
// ("from / to / room") to and from the time RANGES the native schedule helper
// stores in the zone's sensor schedule. Pure functions, no Lit/hass imports.
//
// Rules, all of them visible in the editor's hint text:
// - `to` left blank = the daypart runs until the next one starts (the last one
//   runs to midnight). That is what every pre-0.7.9 row meant, so stored rows
//   load and save unchanged.
// - `to` earlier than `from` = the daypart wraps past midnight. It is stored as
//   TWO ranges (from-24:00 and 00:00-to), because the helper cannot store a
//   range that crosses midnight, and loads back as ONE row. A `to` of exactly
//   00:00 means "until midnight" (one range to 24:00), since a time input
//   cannot express 24:00.
// - A gap between dayparts is unmapped: normal scheduling ("Thermostat").
// - Two dayparts covering the same minute are refused; nothing is written.

export interface DaypartRow {
  /** "HH:MM" */
  from: string;
  /** "HH:MM", or absent/blank for "until the next daypart". */
  to?: string;
  /** Room sensor entity id, or 'thermostat' for normal scheduling. */
  sensor: string;
}

/** One stored range of a sensor schedule (the helper's own shape). */
export interface DaypartRange {
  from: string; // "HH:MM:SS"
  to: string; // "HH:MM:SS", "24:00:00" for end of day
  data: { sensor: string };
}

const HHMM = /^([01]\d|2[0-3]):[0-5]\d$/;
const DAY_MIN = 24 * 60;

function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  return h! * 60 + m!;
}

function toHms(minutes: number): string {
  if (minutes >= DAY_MIN) return '24:00:00';
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:00`;
}

/** "HH:MM:SS" (or "HH:MM") from storage -> minutes; "24:00:00" -> 1440. */
function storedToMinutes(v: unknown): number | undefined {
  const s = String(v ?? '');
  const m = /^(\d{1,2}):(\d{2})(?::\d{2})?$/.exec(s);
  if (!m) return undefined;
  const h = Number(m[1]);
  const mm = Number(m[2]);
  if (h === 24 && mm === 0) return DAY_MIN;
  if (h > 23 || mm > 59) return undefined;
  return h * 60 + mm;
}

function hhmm(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

/** Readable "19:00-06:00" for messages. */
function span(from: number, to: number): string {
  return `${hhmm(from)}-${to >= DAY_MIN ? '24:00' : hhmm(to)}`;
}

/**
 * Editor rows -> one day's stored ranges, sorted by start. Throws a readable
 * message (nothing is written) on a bad time, two rows starting at the same
 * minute, a `to` equal to its `from`, or any overlap.
 */
export function rowsToDayRanges(rows: DaypartRow[]): DaypartRange[] {
  for (const r of rows) {
    if (!HHMM.test(r.from)) throw new Error(`Bad start time "${r.from}".`);
    const to = (r.to ?? '').trim();
    if (to && !HHMM.test(to)) throw new Error(`Bad end time "${to}".`);
    if (to && to === r.from) {
      throw new Error(`A daypart starting at ${r.from} must end at a different time - or leave "to" blank to run until the next daypart.`);
    }
  }
  const sorted = [...rows].sort((a, b) => a.from.localeCompare(b.from));
  const starts = new Set<string>();
  for (const r of sorted) {
    if (starts.has(r.from)) throw new Error('Two dayparts start at the same time - give each its own start.');
    starts.add(r.from);
  }
  // Resolve every row to same-day segments in minutes; a wrapping row yields two.
  const segs: Array<{ start: number; end: number; sensor: string; row: string }> = [];
  for (let i = 0; i < sorted.length; i++) {
    const r = sorted[i]!;
    const from = toMinutes(r.from);
    const to = (r.to ?? '').trim();
    if (!to) {
      const next = sorted[i + 1];
      const end = next ? toMinutes(next.from) : DAY_MIN;
      segs.push({ start: from, end, sensor: r.sensor, row: span(from, end) });
      continue;
    }
    // "to 00:00" is the only way a time input can say "until midnight"
    // (24:00 cannot be typed); it is the end of the day, not a wrap to a
    // zero-length range (QA 2026-09-07).
    const toMin = to === '00:00' ? DAY_MIN : toMinutes(to);
    if (toMin > from) {
      segs.push({ start: from, end: toMin, sensor: r.sensor, row: span(from, toMin) });
    } else {
      // Wrap past midnight: stored as two ranges, described as one.
      const label = `${hhmm(from)}-${hhmm(toMin)}`;
      segs.push({ start: from, end: DAY_MIN, sensor: r.sensor, row: label });
      segs.push({ start: 0, end: toMin, sensor: r.sensor, row: label });
    }
  }
  segs.sort((a, b) => a.start - b.start || a.end - b.end);
  for (let i = 1; i < segs.length; i++) {
    const prev = segs[i - 1]!;
    const cur = segs[i]!;
    if (cur.start < prev.end) {
      throw new Error(`Dayparts overlap: ${prev.row} and ${cur.row}. Shorten one of them so no minute belongs to two dayparts.`);
    }
  }
  return segs.map((s) => ({ from: toHms(s.start), to: toHms(s.end), data: { sensor: s.sensor } }));
}

/**
 * One day's stored ranges -> editor rows, sorted by start. A `00:00-x` range
 * and a `y-24:00` range for the SAME sensor (with y > x) load as one row
 * `y -> x`, which is how a wrapping daypart was saved. Every other range keeps
 * an explicit `to`, except a range ending at 24:00, which loads with `to`
 * blank ("runs to midnight") - so contiguous rows saved before 0.7.9 round-trip
 * to byte-identical storage. Ranges with an unreadable time are skipped.
 */
export function dayRangesToRows(ranges: ReadonlyArray<Partial<DaypartRange>>): DaypartRow[] {
  type Seg = { start: number; end: number; sensor: string };
  const segs: Seg[] = [];
  for (const r of ranges ?? []) {
    const start = storedToMinutes(r?.from);
    const end = storedToMinutes(r?.to);
    if (start === undefined || end === undefined || end <= start) continue;
    segs.push({ start, end, sensor: String(r?.data?.sensor ?? 'thermostat') });
  }
  segs.sort((a, b) => a.start - b.start);
  const head = segs.find((s) => s.start === 0);
  const tail = segs.find((s) => s.end === DAY_MIN);
  const rows: DaypartRow[] = [];
  let merged: Seg | undefined;
  if (head && tail && head !== tail && head.sensor === tail.sensor && head.end < tail.start) {
    rows.push({ from: hhmm(tail.start), to: hhmm(head.end), sensor: head.sensor });
    merged = head;
  }
  for (const s of segs) {
    if (merged && (s === head || s === tail)) continue;
    rows.push({ from: hhmm(s.start), ...(s.end >= DAY_MIN ? {} : { to: hhmm(s.end) }), sensor: s.sensor });
  }
  return rows.sort((a, b) => a.from.localeCompare(b.from));
}

export const WEEK_DAYS = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'] as const;

/** The same day of ranges stamped onto every weekday, the helper's full payload. */
export function weekFromDayRanges(ranges: DaypartRange[]): Record<(typeof WEEK_DAYS)[number], DaypartRange[]> {
  const week = {} as Record<(typeof WEEK_DAYS)[number], DaypartRange[]>;
  for (const d of WEEK_DAYS) week[d] = ranges;
  return week;
}
