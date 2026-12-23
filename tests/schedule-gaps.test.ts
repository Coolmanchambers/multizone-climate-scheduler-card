import { describe, it, expect } from 'vitest';
import { rangesToDayBlocks, rangesToDayBlocksWithGaps, replaceSetBlocks, type Week } from '../src/lib/schedule-view';
import { addBlock, scheduleTitle } from '../src/lib/nest-schedule';
import type { TimeRange } from '../src/lib/schedule-ranges';

const r = (from: string, to: string, block: string, t: number): TimeRange => ({ from: `${from}:00`, to: `${to}:00`, data: { block, mode: 'heat', heat_temp: t } });
const roundTrip = (ranges: TimeRange[]): TimeRange[] =>
  replaceSetBlocks({ monday: ranges } as Week, ['monday'], rangesToDayBlocksWithGaps(ranges)).monday!;

describe('beta.8: round-dial keeps off periods', () => {
  const cases: Record<string, TimeRange[]> = {
    'gap in the middle': [r('00:00', '06:00', 'Night', 66), r('08:00', '24:00', 'Day', 70)],
    'gaps at both ends': [r('06:00', '22:00', 'Day', 70)],
    'head equal to the last range, gap between': [r('00:00', '06:00', 'Sleep', 66), r('08:00', '22:00', 'Sleep', 66)],
    'empty day': [],
    'no gaps (night split in two rows)': [r('00:00', '06:00', 'Sleep', 66), r('06:00', '22:00', 'Day', 70), r('22:00', '24:00', 'Sleep', 66)],
  };
  for (const [name, ranges] of Object.entries(cases)) {
    it(`${name}: saving the day unchanged writes the same ranges`, () => {
      expect(roundTrip(ranges)).toEqual(ranges);
    });
  }
  it('a week without gaps reads exactly as before', () => {
    const ranges = cases['no gaps (night split in two rows)']!;
    expect(rangesToDayBlocksWithGaps(ranges)).toEqual(rangesToDayBlocks(ranges));
  });
  it('an off period shows as an Off block at its start', () => {
    const b = rangesToDayBlocksWithGaps(cases['gaps at both ends']!);
    expect(b.map((x) => [x.time, x.gap ?? false])).toEqual([['00:00', true], ['06:00', false], ['22:00', true]]);
  });
  it('a block added inside an off period copies the real block before it', () => {
    const b = rangesToDayBlocksWithGaps(cases['gaps at both ends']!);
    const res = addBlock(b, 23 * 60)!;
    expect(res.blocks[res.idx]).toMatchObject({ time: '23:00', mode: 'heat', heat_temp: 70 });
    expect(res.blocks[res.idx]!.gap).toBeUndefined();
    expect(addBlock(rangesToDayBlocksWithGaps([]), 600)).toBeNull();
  });
  it('the title ignores off periods', () => {
    expect(scheduleTitle(rangesToDayBlocksWithGaps(cases['gaps at both ends']!))).toBe('Heat schedule');
  });
  it('Sol review: an off period after 23:45 keeps its real start when the day is saved', () => {
    const ranges = [r('23:46', '23:50', 'Late', 70)];
    expect(roundTrip(ranges)).toEqual(ranges);
  });
  it('Sol review: a day the stored week leaves out is still written when targeted', () => {
    const week = { monday: [r('00:00', '24:00', 'Day', 70)] } as Week;
    const out = replaceSetBlocks(week, ['tuesday'], rangesToDayBlocksWithGaps(week.monday!));
    expect(out.tuesday).toEqual(week.monday);
    expect(out.wednesday).toBeUndefined();
  });
});
