import { describe, it, expect } from 'vitest';
import {
  ltsWindowStart,
  localDayStart,
  normalizeLtsRows,
  summarizeLts,
} from '../src/lib/runtime-lts';
import { fetchDailyRuntimeFromStatistics } from '../src/ha-adapter';
import type { HassLike } from '../src/ha-types';

// Backlog 42b: the 30-day runtime view reads the runtime MIRROR's long-term
// statistics (the sensor that actually has a state_class). Every clock here is
// fixed - the v0.7.3 release CI failed at 01:22 UTC on a today-relative test.
const DAY = 86_400_000;
const NOON = (() => {
  const d = new Date(2026, 8, 5, 12, 0, 0, 0); // local noon, 2026-09-05
  return d.getTime();
})();
const TODAY = localDayStart(NOON);

describe('runtime-lts pure helpers', () => {
  it('window start is local midnight (days - 1) days back', () => {
    expect(ltsWindowStart(NOON, 1)).toBe(TODAY);
    expect(new Date(ltsWindowStart(NOON, 30)).getHours()).toBe(0);
    // 29 calendar days back, DST-safe (compare dates, not ms arithmetic)
    const s = new Date(ltsWindowStart(NOON, 30));
    const expected = new Date(TODAY);
    expected.setDate(expected.getDate() - 29);
    expect(s.getTime()).toBe(expected.getTime());
  });

  it('normalizes epoch-ms and ISO starts, drops today (no end given), bad and negative rows, sorts oldest first, dedupes', () => {
    const rows = normalizeLtsRows(
      [
        { start: TODAY - 1 * DAY, max: 2.5 },
        { start: new Date(TODAY - 3 * DAY).toISOString(), max: 4 },
        { start: TODAY, max: 0.5 }, // today: "so far", never a finished column
        { start: TODAY + DAY, max: 9 }, // future bucket (clock skew) - never
        { start: TODAY - 2 * DAY, max: null }, // no statistic for that day
        { start: TODAY - 4 * DAY, max: Number.NaN },
        { start: TODAY - 5 * DAY, max: -1 },
        { start: 'not a date', max: 1 },
        { start: TODAY - 1 * DAY, max: 3 }, // duplicate bucket: later wins
      ],
      TODAY,
    );
    expect(rows).toEqual([
      { day: TODAY - 3 * DAY, hours: 4 },
      { day: TODAY - 1 * DAY, hours: 3 },
    ]);
  });

  it('tolerates a missing/undefined list and empty rows', () => {
    expect(normalizeLtsRows(undefined as unknown as [], TODAY)).toEqual([]);
    expect(normalizeLtsRows([], TODAY)).toEqual([]);
    expect(normalizeLtsRows([{}], TODAY)).toEqual([]);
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
});

function hassWith(callWS?: HassLike['callWS'], states: HassLike['states'] = {}): HassLike {
  return { states, callService: async () => undefined, callWS };
}

describe('fetchDailyRuntimeFromStatistics (adapter)', () => {
  const MIRROR = 'sensor.climate_studio_runtime_mirror';

  it('asks for day-period max of the mirror from the local window start and returns complete days', async () => {
    const seen: Record<string, unknown>[] = [];
    const hass = hassWith(async (msg) => {
      seen.push(msg);
      if (msg.type === 'recorder/get_statistics_metadata') return [{ statistic_id: MIRROR }];
      if (msg.type === 'recorder/statistics_during_period') {
        return {
          [MIRROR]: [
            { start: TODAY - 2 * DAY, end: TODAY - DAY, max: 4.25 },
            { start: TODAY - DAY, end: TODAY, max: 5.5 },
            { start: TODAY, end: TODAY + DAY, max: 1 },
          ],
        };
      }
      return {};
    });
    const res = await fetchDailyRuntimeFromStatistics(hass, MIRROR, 30, NOON);
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.statsKnown).toBe(true);
      expect(res.rows).toEqual([
        { day: TODAY - 2 * DAY, hours: 4.25 },
        { day: TODAY - DAY, hours: 5.5 },
      ]);
    }
    const q = seen.find((m) => m.type === 'recorder/statistics_during_period')!;
    expect(q.statistic_ids).toEqual([MIRROR]);
    expect(q.period).toBe('day');
    expect(q.types).toEqual(['max']);
    // two extra buckets: the running day is dropped, and a server whose midnight
    // precedes the browser's starts its oldest wanted bucket before a 31-bucket window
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
        : { [MIRROR]: [{ start: TODAY, max: 0.3 }] },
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
      return { [MIRROR]: [{ start: TODAY - DAY, max: 2 }] };
    });
    const res = await fetchDailyRuntimeFromStatistics(hass, MIRROR, 30, NOON);
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.statsKnown).toBe(true);
      expect(res.rows).toEqual([{ day: TODAY - DAY, hours: 2 }]);
    }
  });

  it('a core with no websocket is a failure', async () => {
    const res = await fetchDailyRuntimeFromStatistics(hassWith(undefined), MIRROR, 30, NOON);
    expect(res.ok).toBe(false);
  });
});

describe('runtime-lts: finished-bucket rule and the 30-finished-days window (QA 2026-09-05)', () => {
  it('a bucket is finished when its own end has passed, whatever the browser thinks "today" is', () => {
    // HA buckets in ITS zone: pretend the server is 7 h behind the browser, so
    // the server's running day starts 7 h before the browser's midnight.
    const serverToday = TODAY - 7 * 3_600_000;
    const rows = normalizeLtsRows(
      [
        { start: serverToday - DAY, end: serverToday, max: 3 }, // finished yesterday (server)
        { start: serverToday, end: serverToday + DAY, max: 0.5 }, // running now: end > now
      ],
      TODAY,
      NOON,
    );
    expect(rows).toEqual([{ day: serverToday - DAY, hours: 3 }]);
  });
  it('without end (older cores) the browser-local rule applies', () => {
    expect(normalizeLtsRows([{ start: TODAY - DAY, max: 1 }, { start: TODAY, max: 1 }], TODAY, NOON)).toEqual([
      { day: TODAY - DAY, hours: 1 },
    ]);
  });
  it('the adapter returns up to 30 FINISHED days from a 31-bucket window, never 29', async () => {
    const MIRROR = 'sensor.climate_studio_runtime_mirror';
    const buckets: Array<{ start: number; end: number; max: number }> = [];
    for (let i = 32; i >= 0; i--) {
      const start = TODAY - i * DAY;
      buckets.push({ start, end: start + DAY, max: 1 + (i % 3) });
    }
    const hass = hassWith(async (msg) =>
      msg.type === 'recorder/get_statistics_metadata' ? [{ statistic_id: MIRROR }] : { [MIRROR]: buckets },
    );
    const res = await fetchDailyRuntimeFromStatistics(hass, MIRROR, 30, NOON);
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.rows).toHaveLength(30);
      expect(res.rows[res.rows.length - 1]!.day).toBe(TODAY - DAY); // yesterday is the last finished day
      expect(res.rows[0]!.day).toBe(TODAY - 30 * DAY);
      expect(res.rows.some((r) => r.day === TODAY)).toBe(false);
    }
  });
});
