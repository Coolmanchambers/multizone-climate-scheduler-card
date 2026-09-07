import { describe, it, expect } from 'vitest';
import { serverDayBounds } from '../src/lib/runtime-lts';
import { dailyRuntimeFromHistory } from '../src/lib/segments';

/**
 * Item 64: the 10-day runtime view cut its days at the BROWSER's midnight
 * while the 30-day view (0.7.9) cuts at the server's, so a viewer in another
 * zone saw the two disagree about which day a late-evening run belonged to.
 * The day bounds now come from the server's zone (hass.config.time_zone) for
 * both, with fixed UTC instants so the test is independent of the CI zone.
 */
const H = 3_600_000;

describe('serverDayBounds', () => {
  it('cuts days at the server midnight (Honolulu, UTC-10, no DST)', () => {
    const now = Date.parse('2026-09-07T15:00:00Z'); // 05:00 in Honolulu on 09-07
    const b = serverDayBounds(now, 3, 'Pacific/Honolulu');
    expect(b).toHaveLength(3);
    expect(b.map((d) => new Date(d.start).toISOString())).toEqual([
      '2026-09-05T10:00:00.000Z',
      '2026-09-06T10:00:00.000Z',
      '2026-09-07T10:00:00.000Z',
    ]);
    expect(b.map((d) => new Date(d.end).toISOString())).toEqual([
      '2026-09-06T10:00:00.000Z',
      '2026-09-07T10:00:00.000Z',
      '2026-09-08T10:00:00.000Z',
    ]);
    // The label is the BROWSER-local midnight of the server's calendar date,
    // the same key the 30-day view uses.
    expect(b.map((d) => d.day)).toEqual([
      new Date(2026, 8, 5).getTime(),
      new Date(2026, 8, 6).getTime(),
      new Date(2026, 8, 7).getTime(),
    ]);
  });

  it('a DST day is 23 or 25 hours long in the server zone', () => {
    // New York springs forward 2026-03-08 02:00 -> the day is 23 h.
    const now = Date.parse('2026-03-09T12:00:00Z');
    const b = serverDayBounds(now, 2, 'America/New_York');
    const spring = b[0]!;
    expect(new Date(spring.start).toISOString()).toBe('2026-03-08T05:00:00.000Z');
    expect(new Date(spring.end).toISOString()).toBe('2026-03-09T04:00:00.000Z');
    expect(spring.end - spring.start).toBe(23 * H);
    // ...and falls back 2026-11-01: 25 h.
    const fall = serverDayBounds(Date.parse('2026-11-02T12:00:00Z'), 2, 'America/New_York')[0]!;
    expect(fall.end - fall.start).toBe(25 * H);
  });

  it('a zone whose DST starts AT midnight still opens the day on its first existing instant (QA B, C8: Cairo/Beirut)', () => {
    const cal = (tz: string) => {
      const f = new Intl.DateTimeFormat('en-US', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', hour12: false, hourCycle: 'h23' });
      return (t: number) => {
        const p: Record<string, string> = {};
        for (const part of f.formatToParts(t)) p[part.type] = part.value;
        return `${p.year}-${p.month}-${p.day}`;
      };
    };
    for (const [tz, date, nowIso] of [
      ['Africa/Cairo', '2026-04-24', '2026-04-25T12:00:00Z'],
      ['Asia/Beirut', '2026-03-29', '2026-03-30T12:00:00Z'],
    ] as const) {
      const b = serverDayBounds(Date.parse(nowIso), 2, tz);
      const day = b[0]!;
      const local = cal(tz);
      // the start is ON the date, and the minute before it is on the day before
      expect(local(day.start), tz).toBe(date);
      expect(local(day.start - 60_000), tz).not.toBe(date);
      // the day is 23 hours long (its first hour does not exist)
      expect(day.end - day.start, tz).toBe(23 * H);
    }
  });

  it('an unrecognised zone falls back to the browser zone (the pre-item-64 behaviour)', () => {
    const now = Date.parse('2026-09-07T15:00:00Z');
    const b = serverDayBounds(now, 2, 'Nowhere/Land');
    const local = new Date(now);
    local.setHours(0, 0, 0, 0);
    expect(b[1]!.start).toBe(local.getTime());
    expect(b[1]!.day).toBe(local.getTime());
  });
});

describe('dailyRuntimeFromHistory with server bounds', () => {
  it('assigns a late-evening run to the SERVER day it belongs to, and clamps today to now', () => {
    // A 30-minute run 23:00-23:30 Honolulu on 09-06 = 09:00-09:30Z on 09-07.
    const now = Date.parse('2026-09-07T15:00:00Z');
    const points = [
      { t: Date.parse('2026-09-05T10:00:00Z'), state: 'off' },
      { t: Date.parse('2026-09-07T09:00:00Z'), state: 'on' },
      { t: Date.parse('2026-09-07T09:30:00Z'), state: 'off' },
    ];
    const bounds = serverDayBounds(now, 3, 'Pacific/Honolulu');
    const rows = dailyRuntimeFromHistory(points, 3, now, 'on', bounds);
    expect(rows.map((r) => [new Date(r.day).getDate(), Number(r.hours.toFixed(2)), r.coverage])).toEqual([
      [5, 0, 'complete'],
      [6, 0.5, 'complete'],
      [7, 0, 'complete'],
    ]);
    // A UTC-cut view would have put that run on the 7th; the bounds are what decide.
    expect(rows[1]!.start).toBe(Date.parse('2026-09-06T10:00:00Z'));
    expect(rows[2]!.end).toBe(Date.parse('2026-09-08T10:00:00Z'));
  });

  it('without bounds the legacy browser-midnight cut is unchanged', () => {
    const now = Date.parse('2026-09-07T15:00:00Z');
    const rows = dailyRuntimeFromHistory([], 2, now);
    const local = new Date(now);
    local.setHours(0, 0, 0, 0);
    expect(rows[1]!.day).toBe(local.getTime());
    expect(rows[1]!.start).toBeUndefined();
  });
});
