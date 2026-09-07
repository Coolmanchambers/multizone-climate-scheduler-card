import { describe, it, expect } from 'vitest';
import {
  ltsWindowStart,
  localDayStart,
  normalizeHourlyLtsRows,
  summarizeLts,
  niceCeiling,
} from '../src/lib/runtime-lts';
import { fetchDailyRuntimeFromStatistics } from '../src/ha-adapter';
import type { HassLike } from '../src/ha-types';

// Backlog 42b: the 30-day runtime view reads the runtime MIRROR's long-term
// statistics (the sensor that actually has a state_class). Backlog 59: it reads
// HOURLY buckets and skips each day's first hour, which carries the previous
// day's total across midnight. Every clock here is fixed - the v0.7.3 release
// CI failed at 01:22 UTC on a today-relative test - and every bucket is built
// with the Date API so the suite holds in any zone, DST or not.
const DAY = 86_400_000;
const HOUR = 3_600_000;
const NOON = (() => {
  const d = new Date(2026, 8, 5, 12, 0, 0, 0); // local noon, 2026-09-05
  return d.getTime();
})();
const TODAY = localDayStart(NOON);

/** Local midnight `back` calendar days before TODAY (DST-safe). */
function dayBack(back: number, from: number = TODAY): number {
  const d = new Date(from);
  d.setDate(d.getDate() - back);
  return d.getTime();
}

type Bucket = { start: number; end: number; max: number };

/**
 * Every hourly bucket between one local midnight and the next, in order. A
 * fall-back day yields 25, a spring-forward day 23, an ordinary day 24. The
 * value of bucket i is `values(i, hourOfDay)`.
 */
function hourBuckets(dayStart: number, values: (i: number, hour: number) => number): Bucket[] {
  // Next midnight from the CALENDAR date, not from the instant: in a zone whose
  // spring-forward is at midnight, `dayStart` resolves to 01:00 and stepping a
  // day from it would overrun into the next date (QA 2026-09-07, reviewer C).
  const d = new Date(dayStart);
  const next = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1, 0, 0, 0, 0);
  const out: Bucket[] = [];
  for (let t = dayStart, i = 0; t < next.getTime(); t += HOUR, i++) {
    out.push({ start: t, end: t + HOUR, max: values(i, new Date(t).getHours()) });
  }
  return out;
}

/** A day whose mirror climbs to `total` by evening, with yesterday's `carry` standing at 00:00. */
function realDay(dayStart: number, carry: number, total: number): Bucket[] {
  return hourBuckets(dayStart, (i, h) => (h === 0 ? carry : Math.min(total, (i / 20) * total)));
}

describe('runtime-lts pure helpers', () => {
  it('window start is local midnight (days - 1) days back', () => {
    expect(ltsWindowStart(NOON, 1)).toBe(TODAY);
    expect(new Date(ltsWindowStart(NOON, 30)).getHours()).toBe(0);
    // 29 calendar days back, DST-safe (compare dates, not ms arithmetic)
    expect(ltsWindowStart(NOON, 30)).toBe(dayBack(29));
  });

  it('summarizes avg, max, and span; null when empty', () => {
    expect(summarizeLts([])).toBeNull();
    const s = summarizeLts([
      { day: TODAY - 3 * DAY, hours: 1 },
      { day: TODAY - 2 * DAY, hours: 5 },
      { day: TODAY - 1 * DAY, hours: 3 },
    ]);
    expect(s).toEqual({ count: 3, avg: 3, max: 5, first: TODAY - 3 * DAY, last: TODAY - 1 * DAY });
  });

  it('niceCeiling is the smallest round hour count at or above the max, never below 1', () => {
    expect(niceCeiling(0)).toBe(1);
    expect(niceCeiling(Number.NaN)).toBe(1);
    expect(niceCeiling(0.5)).toBe(1);
    expect(niceCeiling(1)).toBe(1);
    expect(niceCeiling(1.5)).toBe(2);
    expect(niceCeiling(3)).toBe(4);
    expect(niceCeiling(5.5)).toBe(6);
    expect(niceCeiling(7)).toBe(8);
    expect(niceCeiling(9.5)).toBe(12);
    expect(niceCeiling(12.25)).toBe(16);
    expect(niceCeiling(20)).toBe(24);
    expect(niceCeiling(30)).toBe(36);
  });
});

describe('normalizeHourlyLtsRows (backlog 59: the midnight carry-over)', () => {
  it("the proven defect: a quiet day whose hour-0 bucket holds yesterday's total reads as 0, not as yesterday", () => {
    // Prod 2026-09-04 (office): hour-0 max 5.08 = 09-03's total, hours 1-23 all 0;
    // the day-period max drew 09-04 as 5.08.
    const quiet = hourBuckets(dayBack(1), (_i, h) => (h === 0 ? 5.08 : 0));
    expect(normalizeHourlyLtsRows(quiet, NOON)).toEqual([{ day: dayBack(1), hours: 0 }]);
  });

  it("a real day's value is the max over hours 1-23 (the evening total), never the carry", () => {
    const busy = realDay(dayBack(2), 6, 3.5); // yesterday's 6 h stands at 00:00; today reaches 3.5
    expect(normalizeHourlyLtsRows(busy, NOON)).toEqual([{ day: dayBack(2), hours: 3.5 }]);
  });

  it('excluding hour 0 loses no runtime: the end-of-day total lives in the last bucket', () => {
    // Runtime that accrued during the first hour is still in every later
    // bucket, because runtime_today only climbs until midnight.
    const b = hourBuckets(dayBack(1), (_i, h) => (h === 0 ? 9 : 0.75));
    expect(normalizeHourlyLtsRows(b, NOON)).toEqual([{ day: dayBack(1), hours: 0.75 }]);
  });

  it('the running day is never drawn, even though its early buckets are finished', () => {
    const rows = [...realDay(dayBack(1), 2, 4), ...realDay(TODAY, 4, 5)];
    expect(normalizeHourlyLtsRows(rows, NOON)).toEqual([{ day: dayBack(1), hours: 4 }]);
  });

  it('a bucket is finished when its own end has passed; an unfinished last bucket is skipped, the day still counts once complete', () => {
    // "now" is 00:30 on the day after: yesterday is complete (next local midnight passed),
    // and a bucket whose end is after now (clock skew / in-flight write) is dropped.
    const now = dayBack(0) + 30 * 60_000;
    const rows = realDay(dayBack(1), 1, 2);
    rows.push({ start: dayBack(0), end: dayBack(0) + HOUR, max: 99 }); // today's hour 0: running day AND hour 0
    rows.push({ start: dayBack(1) + 5 * HOUR, end: now + HOUR, max: 99 }); // end > now: unfinished
    expect(normalizeHourlyLtsRows(rows, now)).toEqual([{ day: dayBack(1), hours: 2 }]);
  });

  it('a bucket without end (older cores) counts as one hour long', () => {
    const rows = hourBuckets(dayBack(1), (_i, h) => (h === 0 ? 7 : 1)).map(({ start, max }) => ({ start, max }));
    expect(normalizeHourlyLtsRows(rows, NOON)).toEqual([{ day: dayBack(1), hours: 1 }]);
  });

  it('normalizes ISO starts, drops bad and negative rows, dedupes by max, sorts oldest first', () => {
    const d1 = dayBack(1);
    const d3 = dayBack(3);
    const rows = [
      { start: new Date(d1 + 3 * HOUR).toISOString(), end: new Date(d1 + 4 * HOUR).toISOString(), max: 2.5 },
      { start: d1 + 3 * HOUR, end: d1 + 4 * HOUR, max: 1 }, // duplicate bucket, lower: the max stands
      { start: d3 + 10 * HOUR, end: d3 + 11 * HOUR, max: 4 },
      { start: d3 + 11 * HOUR, end: d3 + 12 * HOUR, max: null },
      { start: d3 + 12 * HOUR, end: d3 + 13 * HOUR, max: Number.NaN },
      { start: d3 + 13 * HOUR, end: d3 + 14 * HOUR, max: -1 },
      { start: 'not a date', end: d3 + 15 * HOUR, max: 1 },
      { start: TODAY + DAY + HOUR, end: TODAY + DAY + 2 * HOUR, max: 9 }, // future bucket
    ];
    expect(normalizeHourlyLtsRows(rows, NOON)).toEqual([
      { day: d3, hours: 4 },
      { day: d1, hours: 2.5 },
    ]);
  });

  it("a day whose statistics begin mid-day keeps its first bucket - nothing carried into it (QA 2026-09-07)", () => {
    const d1 = dayBack(1);
    const rows = [
      { start: d1 + 10 * HOUR, end: d1 + 11 * HOUR, max: 0.5 }, // the sensor was created at 10:00
      { start: d1 + 11 * HOUR, end: d1 + 12 * HOUR, max: 1.25 },
    ];
    expect(normalizeHourlyLtsRows(rows, NOON)).toEqual([{ day: d1, hours: 1.25 }]);
    // A lone mid-day bucket is that day's value, not an absent day.
    expect(normalizeHourlyLtsRows([rows[0]!], NOON)).toEqual([{ day: d1, hours: 0.5 }]);
  });

  it('a day that starts at 01:00 (HA back after a midnight outage) still drops its first bucket - it carries', () => {
    const d1 = dayBack(1);
    const rows = hourBuckets(d1, (_i, h) => (h <= 1 ? 7 : 0.25)).slice(1); // no hour-0 bucket at all
    expect(normalizeHourlyLtsRows(rows, NOON)).toEqual([{ day: d1, hours: 0.25 }]);
  });

  it('tolerates a missing/undefined list and empty rows', () => {
    expect(normalizeHourlyLtsRows(undefined as unknown as [], NOON)).toEqual([]);
    expect(normalizeHourlyLtsRows([], NOON)).toEqual([]);
    expect(normalizeHourlyLtsRows([{}], NOON)).toEqual([]);
  });

  it('DST: a fall-back day (25 buckets, two 01:00s) and a spring-forward day (23) both read their evening total', () => {
    // US transitions in 2026; in a zone without DST (or CI at UTC) these are
    // ordinary 24-bucket days and the assertion holds just the same.
    for (const [y, m, d] of [
      [2026, 10, 1],
      [2026, 2, 8],
    ] as const) {
      const dayStart = new Date(y, m, d, 0, 0, 0, 0).getTime();
      const after = new Date(y, m, d + 2, 12, 0, 0, 0).getTime();
      const rows = realDay(dayStart, 8, 2.25);
      expect(rows.length === 23 || rows.length === 24 || rows.length === 25).toBe(true);
      // The EARLIEST bucket of the day is the carry, whatever hour it is labelled
      // (a zone whose DST starts at midnight has no hour 0 that day).
      const kept = rows.slice(1);
      expect(normalizeHourlyLtsRows(rows, after)).toEqual([
        { day: dayStart, hours: Math.max(...kept.map((b) => b.max)) },
      ]);
    }
  });

  describe('the server zone rules, not the browser zone (QA 2026-09-07: both reviewers reproduced the carry for a cross-zone viewer)', () => {
    // Server in Honolulu (UTC-10, no DST). Its 2026-09-04 runs 10:00Z on the 4th
    // to 10:00Z on the 5th. Fixed UTC instants, so this holds wherever CI runs.
    const Z = Date.UTC(2026, 8, 4, 10, 0, 0); // Honolulu midnight, Sep 4
    const serverDay = (offsetDays: number, values: (h: number) => number): Bucket[] => {
      const out: Bucket[] = [];
      for (let h = 0; h < 24; h++) {
        const start = Z + offsetDays * DAY + h * HOUR;
        out.push({ start, end: start + HOUR, max: values(h) });
      }
      return out;
    };
    const TZ = 'Pacific/Honolulu';
    const labelOf = (y: number, m: number, d: number) => new Date(y, m - 1, d, 0, 0, 0, 0).getTime();

    it("the prod 09-04 defect for a cross-zone viewer: the server's hour-0 carry is dropped, the quiet day reads 0", () => {
      const rows = [
        ...serverDay(-1, (h) => Math.min(5.08, (h / 20) * 5.08)), // Sep 3 busy, reaches 5.08
        ...serverDay(0, (h) => (h === 0 ? 5.08 : 0)), // Sep 4 quiet: only the carry
        ...serverDay(1, (h) => (h === 0 ? 0 : 1)), // Sep 5 running at "now"
      ];
      const now = Z + DAY + 12 * HOUR; // Sep 5 12:00 Honolulu
      expect(normalizeHourlyLtsRows(rows, now, TZ)).toEqual([
        { day: labelOf(2026, 9, 3), hours: 5.08 },
        { day: labelOf(2026, 9, 4), hours: 0 },
      ]);
    });

    it("days are cut at the server's midnight: late-evening runtime stays on the server's day", () => {
      // Sep 3's total lands in its 23:00 Honolulu bucket (09:00Z on the 4th),
      // which is already "Sep 4" for a browser east of UTC-1. Still Sep 3.
      const rows = [...serverDay(-1, (h) => (h === 23 ? 4 : h === 0 ? 9 : 0.5)), ...serverDay(0, (h) => (h === 0 ? 4 : 0))];
      const now = Z + DAY + HOUR;
      expect(normalizeHourlyLtsRows(rows, now, TZ)).toEqual([
        { day: labelOf(2026, 9, 3), hours: 4 },
        { day: labelOf(2026, 9, 4), hours: 0 },
      ]);
    });

    it("the server's running day is excluded even when the browser's date has already rolled", () => {
      const rows = [...serverDay(-1, (h) => Math.min(2, h / 10)), ...serverDay(0, (h) => Math.min(3, h / 10))];
      const now = Z + 23 * HOUR + 30 * 60_000; // Sep 4 23:30 Honolulu = Sep 5 for most of the world
      expect(normalizeHourlyLtsRows(rows, now, TZ)).toEqual([{ day: labelOf(2026, 9, 3), hours: 2 }]);
    });

    it('an unrecognised zone falls back to the browser zone instead of throwing', () => {
      const rows = realDay(dayBack(1), 6, 2);
      expect(normalizeHourlyLtsRows(rows, NOON, 'Not/AZone')).toEqual([{ day: dayBack(1), hours: 2 }]);
    });

    it('the adapter passes hass.config.time_zone through', async () => {
      const MIRROR = 'sensor.climate_studio_runtime_mirror';
      const rows = [...serverDay(-1, (h) => Math.min(5.08, (h / 20) * 5.08)), ...serverDay(0, (h) => (h === 0 ? 5.08 : 0))];
      const hass: HassLike = {
        states: {},
        config: { time_zone: TZ },
        callService: async () => undefined,
        callWS: async (msg) => (msg.type === 'recorder/get_statistics_metadata' ? [{ statistic_id: MIRROR }] : { [MIRROR]: rows }),
      };
      const res = await fetchDailyRuntimeFromStatistics(hass, MIRROR, 30, Z + DAY + 12 * HOUR);
      expect(res.ok).toBe(true);
      if (res.ok) expect(res.rows).toEqual([
        { day: labelOf(2026, 9, 3), hours: 5.08 },
        { day: labelOf(2026, 9, 4), hours: 0 },
      ]);
    });
  });
});

function hassWith(callWS?: HassLike['callWS'], states: HassLike['states'] = {}): HassLike {
  return { states, callService: async () => undefined, callWS };
}

describe('fetchDailyRuntimeFromStatistics (adapter)', () => {
  const MIRROR = 'sensor.climate_studio_runtime_mirror';

  it('asks for HOUR-period max of the mirror from the local window start and returns complete days', async () => {
    const seen: Record<string, unknown>[] = [];
    const hass = hassWith(async (msg) => {
      seen.push(msg);
      if (msg.type === 'recorder/get_statistics_metadata') return [{ statistic_id: MIRROR }];
      if (msg.type === 'recorder/statistics_during_period') {
        return {
          [MIRROR]: [...realDay(dayBack(2), 3, 4.25), ...realDay(dayBack(1), 4.25, 5.5), ...realDay(TODAY, 5.5, 1)],
        };
      }
      return {};
    });
    const res = await fetchDailyRuntimeFromStatistics(hass, MIRROR, 30, NOON);
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.statsKnown).toBe(true);
      expect(res.rows).toEqual([
        { day: dayBack(2), hours: 4.25 },
        { day: dayBack(1), hours: 5.5 },
      ]);
    }
    const q = seen.find((m) => m.type === 'recorder/statistics_during_period')!;
    expect(q.statistic_ids).toEqual([MIRROR]);
    expect(q.period).toBe('hour');
    expect(q.types).toEqual(['max']);
    // two extra days: the running day is dropped, and a server whose midnight
    // precedes the browser's starts its oldest wanted day before a 31-day window
    expect(Date.parse(String(q.start_time))).toBe(ltsWindowStart(NOON, 32));
  });

  it('a recorder error is a failure, never "no statistics yet"', async () => {
    const hass = hassWith(async () => {
      throw new Error('recorder is not running');
    });
    const res = await fetchDailyRuntimeFromStatistics(hass, MIRROR, 30, NOON);
    expect(res.ok).toBe(false);
    if (!res.ok) expect(res.error).toContain('recorder is not running');
  });

  it('no metadata AND no rows = the source does not exist (statsKnown false), an honest empty', async () => {
    const hass = hassWith(async (msg) => (msg.type === 'recorder/get_statistics_metadata' ? [] : {}));
    const res = await fetchDailyRuntimeFromStatistics(hass, MIRROR, 30, NOON);
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.statsKnown).toBe(false);
      expect(res.rows).toEqual([]);
    }
  });

  it('metadata present but no complete day yet = statsKnown true with empty rows', async () => {
    const hass = hassWith(async (msg) =>
      msg.type === 'recorder/get_statistics_metadata'
        ? [{ statistic_id: MIRROR }]
        : { [MIRROR]: realDay(TODAY, 0, 0.3) },
    );
    const res = await fetchDailyRuntimeFromStatistics(hass, MIRROR, 30, NOON);
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.statsKnown).toBe(true);
      expect(res.rows).toEqual([]);
    }
  });

  it('a failed metadata read with no rows is unknown (failure), not an empty source', async () => {
    // The metadata call is what proves the source exists; if it fails and the
    // period read is empty too, "no statistics" would be a claim nobody can
    // make (the 0.7.2 "statistics build up" trap).
    const hass = hassWith(async (msg) => {
      if (msg.type === 'recorder/get_statistics_metadata') throw new Error('metadata unavailable');
      return {};
    });
    const res = await fetchDailyRuntimeFromStatistics(hass, MIRROR, 30, NOON);
    expect(res.ok).toBe(false);
    if (!res.ok) expect(res.error).toContain('metadata unavailable');
  });

  it('a failed metadata read WITH rows still succeeds (the rows prove the source)', async () => {
    const hass = hassWith(async (msg) => {
      if (msg.type === 'recorder/get_statistics_metadata') throw new Error('metadata unavailable');
      return { [MIRROR]: realDay(dayBack(1), 0, 2) };
    });
    const res = await fetchDailyRuntimeFromStatistics(hass, MIRROR, 30, NOON);
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.statsKnown).toBe(true);
      expect(res.rows).toEqual([{ day: dayBack(1), hours: 2 }]);
    }
  });

  it('a core with no websocket is a failure', async () => {
    const res = await fetchDailyRuntimeFromStatistics(hassWith(undefined), MIRROR, 30, NOON);
    expect(res.ok).toBe(false);
  });
});

describe('runtime-lts: finished-day rule and the 30-finished-days window (QA 2026-09-05)', () => {
  it('a day is finished when its next local midnight has passed, whatever bucket the server is in', () => {
    // 00:30 today: yesterday is complete, today's first bucket is still open.
    const now = TODAY + 30 * 60_000;
    const rows = [...realDay(dayBack(1), 1, 3), { start: TODAY, end: TODAY + HOUR, max: 3 }];
    expect(normalizeHourlyLtsRows(rows, now)).toEqual([{ day: dayBack(1), hours: 3 }]);
  });
  it('the adapter returns up to 30 FINISHED days from a 32-day window, never 29', async () => {
    const MIRROR = 'sensor.climate_studio_runtime_mirror';
    const buckets: Bucket[] = [];
    for (let i = 32; i >= 0; i--) buckets.push(...realDay(dayBack(i), 1 + ((i + 1) % 3), 1 + (i % 3)));
    const hass = hassWith(async (msg) =>
      msg.type === 'recorder/get_statistics_metadata' ? [{ statistic_id: MIRROR }] : { [MIRROR]: buckets },
    );
    const res = await fetchDailyRuntimeFromStatistics(hass, MIRROR, 30, NOON);
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.rows).toHaveLength(30);
      expect(res.rows[res.rows.length - 1]!.day).toBe(dayBack(1)); // yesterday is the last finished day
      expect(res.rows[0]!.day).toBe(dayBack(30));
      expect(res.rows.some((r) => r.day === TODAY)).toBe(false);
      for (const r of res.rows) expect([1, 2, 3]).toContain(r.hours);
    }
  });
});
