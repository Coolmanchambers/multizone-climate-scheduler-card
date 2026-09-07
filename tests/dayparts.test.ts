import { describe, it, expect } from 'vitest';
import { rowsToDayRanges, dayRangesToRows, weekFromDayRanges, WEEK_DAYS } from '../src/lib/dayparts';

/**
 * Backlog 61: dayparts get an end time and a midnight wrap. The pre-0.7.9 rows
 * were "start + room, runs until the next", which made "one bedroom from 19:00
 * to 06:00" a THREE-row affair. Storage shape does not change (CONTRACT: the
 * sensor schedule holds plain time ranges with `data.sensor`), only what the
 * editor can express.
 */
const ROOM = 'sensor.bedroom_1_temperature';
const OTHER = 'sensor.bedroom_2_temperature';

describe('rowsToDayRanges', () => {
  it("one row 19:00 -> 06:00 wraps past midnight and is stored as two ranges (the maintainer's real case)", () => {
    expect(rowsToDayRanges([{ from: '19:00', to: '06:00', sensor: ROOM }])).toEqual([
      { from: '00:00:00', to: '06:00:00', data: { sensor: ROOM } },
      { from: '19:00:00', to: '24:00:00', data: { sensor: ROOM } },
    ]);
  });

  it('a blank "to" runs until the next daypart; the last runs to midnight (pre-0.7.9 meaning kept)', () => {
    expect(
      rowsToDayRanges([
        { from: '22:00', sensor: ROOM },
        { from: '06:00', sensor: 'thermostat' },
        { from: '00:00', sensor: ROOM },
      ]),
    ).toEqual([
      { from: '00:00:00', to: '06:00:00', data: { sensor: ROOM } },
      { from: '06:00:00', to: '22:00:00', data: { sensor: 'thermostat' } },
      { from: '22:00:00', to: '24:00:00', data: { sensor: ROOM } },
    ]);
  });

  it('an explicit "to" leaves the rest of the day unmapped (a gap is normal scheduling)', () => {
    expect(rowsToDayRanges([{ from: '06:00', to: '08:00', sensor: ROOM }])).toEqual([
      { from: '06:00:00', to: '08:00:00', data: { sensor: ROOM } },
    ]);
  });

  it('a blank "to" followed by an explicit row ends at that row, not at midnight', () => {
    expect(
      rowsToDayRanges([
        { from: '06:00', sensor: ROOM },
        { from: '09:00', to: '11:00', sensor: OTHER },
      ]),
    ).toEqual([
      { from: '06:00:00', to: '09:00:00', data: { sensor: ROOM } },
      { from: '09:00:00', to: '11:00:00', data: { sensor: OTHER } },
    ]);
  });

  it('an empty list clears the day', () => {
    expect(rowsToDayRanges([])).toEqual([]);
  });

  it('overlapping dayparts are refused with a readable message and nothing is produced', () => {
    expect(() =>
      rowsToDayRanges([
        { from: '19:00', to: '06:00', sensor: ROOM },
        { from: '05:00', to: '08:00', sensor: OTHER },
      ]),
    ).toThrow(/Dayparts overlap: 19:00-06:00 and 05:00-08:00/);
    expect(() =>
      rowsToDayRanges([
        { from: '06:00', to: '12:00', sensor: ROOM },
        { from: '11:00', to: '14:00', sensor: OTHER },
      ]),
    ).toThrow(/overlap: 06:00-12:00 and 11:00-14:00/);
  });

  it('a wrap that runs into a blank-"to" row overlaps at the start of the day', () => {
    // 22:00 -> 06:00 covers 00:00-06:00; the 04:00 row (runs until 22:00) starts inside it.
    expect(() =>
      rowsToDayRanges([
        { from: '22:00', to: '06:00', sensor: ROOM },
        { from: '04:00', sensor: OTHER },
      ]),
    ).toThrow(/overlap/);
  });

  it('touching dayparts (one ends where the next starts) are not an overlap', () => {
    expect(
      rowsToDayRanges([
        { from: '19:00', to: '06:00', sensor: ROOM },
        { from: '06:00', to: '19:00', sensor: OTHER },
      ]),
    ).toHaveLength(3);
  });

  it('two rows starting at the same minute are refused (the pre-0.7.9 message, kept)', () => {
    expect(() =>
      rowsToDayRanges([
        { from: '06:00', sensor: ROOM },
        { from: '06:00', sensor: OTHER },
      ]),
    ).toThrow('Two dayparts start at the same time - give each its own start.');
  });

  it('a "to" of 00:00 means "until midnight": one range to 24:00, never a zero-length range (QA 2026-09-07)', () => {
    expect(rowsToDayRanges([{ from: '19:00', to: '00:00', sensor: ROOM }])).toEqual([
      { from: '19:00:00', to: '24:00:00', data: { sensor: ROOM } },
    ]);
    // ...and it is stable: loads with a blank "to", saves the same range again.
    const stored = rowsToDayRanges([{ from: '19:00', to: '00:00', sensor: ROOM }]);
    expect(dayRangesToRows(stored)).toEqual([{ from: '19:00', sensor: ROOM }]);
    expect(rowsToDayRanges(dayRangesToRows(stored))).toEqual(stored);
    // A row from 00:00 to 00:00 is still refused (to == from).
    expect(() => rowsToDayRanges([{ from: '00:00', to: '00:00', sensor: ROOM }])).toThrow(/leave "to" blank/);
  });

  it('a "to" equal to its "from" is refused with a pointer to leaving it blank', () => {
    expect(() => rowsToDayRanges([{ from: '06:00', to: '06:00', sensor: ROOM }])).toThrow(/leave "to" blank/);
  });

  it('bad times are refused', () => {
    expect(() => rowsToDayRanges([{ from: '25:00', sensor: ROOM }])).toThrow(/Bad start time/);
    expect(() => rowsToDayRanges([{ from: '06:00', to: '6pm', sensor: ROOM }])).toThrow(/Bad end time/);
  });
});

describe('dayRangesToRows', () => {
  it('merges a 00:00-x + y-24:00 pair of the same room into one wrapping row', () => {
    expect(
      dayRangesToRows([
        { from: '19:00:00', to: '24:00:00', data: { sensor: ROOM } },
        { from: '00:00:00', to: '06:00:00', data: { sensor: ROOM } },
      ]),
    ).toEqual([{ from: '19:00', to: '06:00', sensor: ROOM }]);
  });

  it('does NOT merge the pair when the rooms differ', () => {
    expect(
      dayRangesToRows([
        { from: '00:00:00', to: '06:00:00', data: { sensor: ROOM } },
        { from: '19:00:00', to: '24:00:00', data: { sensor: OTHER } },
      ]),
    ).toEqual([
      { from: '00:00', to: '06:00', sensor: ROOM },
      { from: '19:00', sensor: OTHER },
    ]);
  });

  it('does NOT merge a full day split at one point into a row that starts where it ends', () => {
    expect(
      dayRangesToRows([
        { from: '00:00:00', to: '12:00:00', data: { sensor: ROOM } },
        { from: '12:00:00', to: '24:00:00', data: { sensor: ROOM } },
      ]),
    ).toEqual([
      { from: '00:00', to: '12:00', sensor: ROOM },
      { from: '12:00', sensor: ROOM },
    ]);
  });

  it('a single 00:00-24:00 range is one row running to midnight, not a wrap', () => {
    expect(dayRangesToRows([{ from: '00:00:00', to: '24:00:00', data: { sensor: ROOM } }])).toEqual([
      { from: '00:00', sensor: ROOM },
    ]);
  });

  it('skips ranges with unreadable or inverted times and defaults a missing sensor to thermostat', () => {
    expect(
      dayRangesToRows([
        { from: 'x', to: '06:00:00', data: { sensor: ROOM } },
        { from: '08:00:00', to: '07:00:00', data: { sensor: ROOM } },
        { from: '09:00:00', to: '10:00:00' },
      ]),
    ).toEqual([{ from: '09:00', to: '10:00', sensor: 'thermostat' }]);
  });

  it('tolerates an absent list', () => {
    expect(dayRangesToRows(undefined as unknown as [])).toEqual([]);
  });
});

describe('round trips', () => {
  it('rows saved before 0.7.9 (contiguous, blank "to") load and save to byte-identical storage', () => {
    // What the 0.7.5 editor wrote for "00:00 room / 06:00 Thermostat / 19:00 room".
    const stored = [
      { from: '00:00:00', to: '06:00:00', data: { sensor: ROOM } },
      { from: '06:00:00', to: '19:00:00', data: { sensor: 'thermostat' } },
      { from: '19:00:00', to: '24:00:00', data: { sensor: ROOM } },
    ];
    const rows = dayRangesToRows(stored);
    // The same-room head + tail collapse into the one wrapping row the person meant.
    expect(rows).toEqual([
      { from: '06:00', to: '19:00', sensor: 'thermostat' },
      { from: '19:00', to: '06:00', sensor: ROOM },
    ]);
    expect(JSON.stringify(rowsToDayRanges(rows))).toBe(JSON.stringify(stored));
  });

  it('a wrapping row survives save -> load -> save unchanged', () => {
    const rows = [{ from: '19:00', to: '06:00', sensor: ROOM }];
    const stored = rowsToDayRanges(rows);
    expect(dayRangesToRows(stored)).toEqual(rows);
    expect(rowsToDayRanges(dayRangesToRows(stored))).toEqual(stored);
  });

  it('weekFromDayRanges stamps the same day onto all seven days', () => {
    const ranges = rowsToDayRanges([{ from: '19:00', to: '06:00', sensor: ROOM }]);
    const week = weekFromDayRanges(ranges);
    expect(Object.keys(week)).toEqual([...WEEK_DAYS]);
    for (const d of WEEK_DAYS) expect(week[d]).toBe(ranges);
  });
});
