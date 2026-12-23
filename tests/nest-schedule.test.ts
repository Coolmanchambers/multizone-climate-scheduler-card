import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import {
  addBlock,
  blockFields,
  copyToOtherDays,
  moveTime,
  removeBlock,
  scheduleTitle,
  snapTime,
  stepTemp,
  tempLimits,
} from '../src/lib/nest-schedule';
import { rangesToDayBlocks, replaceSetBlocks, type Week } from '../src/lib/schedule-view';
import { ALL_DAYS, buildWeeklySchedule, type ScheduleBlock } from '../src/lib/schedule-ranges';
import { normalizeCardConfig } from '../src/types';

const hc = (time: string, heat: number, cool: number, name = 'Day'): ScheduleBlock => ({
  time,
  name,
  mode: 'heat_cool',
  heat_temp: heat,
  cool_temp: cool,
});
const DAY = [hc('06:30', 72, 78, 'Wake'), hc('09:00', 68, 78), hc('19:00', 66, 84, 'Night')];
const WEEK = buildWeeklySchedule('all', { all: DAY }) as Week;
const F = tempLimits({ min_temp: 50, max_temp: 90 }, 'F');

describe('15-minute snapping', () => {
  it('rounds to the nearest quarter hour and stays inside the day', () => {
    expect(snapTime(397)).toBe(390);
    expect(snapTime(398)).toBe(405);
    expect(snapTime(-40)).toBe(0);
    expect(snapTime(1439)).toBe(1425);
  });

  it('moves a block, stopping 15 minutes short of each neighbour', () => {
    expect(moveTime(DAY, 1, 608)[1]!.time).toBe('10:15');
    expect(moveTime(DAY, 1, 0)[1]!.time).toBe('06:45');
    expect(moveTime(DAY, 1, 1400)[1]!.time).toBe('18:45');
    expect(moveTime(DAY, 0, -100)[0]!.time).toBe('00:00');
    expect(moveTime(DAY, 2, 2000)[2]!.time).toBe('23:45');
  });

  it('leaves a lone block where it is: one block is stored as the whole day', () => {
    const one = [hc('00:00', 68, 78)];
    expect(moveTime(one, 0, 600)).toBe(one);
  });
});

describe('the Heat-Cool pair', () => {
  it('draws cool above heat, and one number in single modes', () => {
    expect(blockFields(DAY[0]!)).toEqual(['cool_temp', 'heat_temp']);
    expect(blockFields({ ...DAY[0]!, mode: 'cool' })).toEqual(['cool_temp']);
    expect(blockFields({ ...DAY[0]!, mode: 'heat' })).toEqual(['heat_temp']);
  });

  it('pushes the other target to keep a 3 degree gap', () => {
    expect(stepTemp(hc('06:00', 72, 75), 'heat_temp', 1, F)).toMatchObject({ heat_temp: 73, cool_temp: 76 });
    expect(stepTemp(hc('06:00', 72, 75), 'cool_temp', -2, F)).toMatchObject({ heat_temp: 70, cool_temp: 73 });
  });

  it('holds both inside the thermostat range', () => {
    expect(stepTemp(hc('06:00', 80, 90), 'heat_temp', 20, F)).toMatchObject({ heat_temp: 87, cool_temp: 90 });
    expect(stepTemp(hc('06:00', 50, 60), 'cool_temp', -20, F)).toMatchObject({ heat_temp: 50, cool_temp: 53 });
  });

  it('uses Celsius bounds when the thermostat gives none', () => {
    expect(tempLimits({}, 'C')).toEqual({ lo: 5, hi: 35, gap: 1.5 });
    expect(tempLimits(undefined, 'F')).toEqual({ lo: 45, hi: 95, gap: 3 });
  });
});

describe('add, remove, copy', () => {
  it('adds a block that copies what is in force at the tapped time', () => {
    const res = addBlock(DAY, 12 * 60 + 4)!;
    expect(res.idx).toBe(2);
    expect(res.blocks[2]).toEqual(hc('12:00', 68, 78, 'New block 1'));
  });

  it('beta.8: two blocks added in a row get different hidden names (the applied marker tells them apart)', () => {
    const one = addBlock(DAY, 12 * 60)!.blocks;
    const two = addBlock(one, 13 * 60)!.blocks;
    expect(two.map((b) => b.name).filter((n) => n.startsWith('New block'))).toEqual(['New block 1', 'New block 2']);
  });

  it('before the first change copies the last block of the day (the stored overnight rule)', () => {
    expect(addBlock(DAY, 120)!.blocks[0]).toEqual(hc('02:00', 66, 84, 'New block 1'));
  });

  it('refuses a second block on the same quarter hour', () => {
    expect(addBlock(DAY, 9 * 60 + 3)).toBeNull();
  });

  it('removes a block but never the last one', () => {
    expect(removeBlock(DAY, 1)!.map((b) => b.time)).toEqual(['06:30', '19:00']);
    expect(removeBlock([DAY[0]!], 0)).toBeNull();
  });

  it('an added block survives the save round trip on its day only', () => {
    const next = replaceSetBlocks(WEEK, ['tuesday'], addBlock(DAY, 720)!.blocks);
    expect(rangesToDayBlocks(next.tuesday!).map((b) => b.time)).toEqual(['06:30', '09:00', '12:00', '19:00']);
    expect(next.monday).toEqual(WEEK.monday);
    expect(next.tuesday).not.toEqual(next.wednesday);
  });

  it('copies one day onto the other six as separate blocks', () => {
    const edited = replaceSetBlocks(WEEK, ['friday'], removeBlock(DAY, 1)!);
    const entries = copyToOtherDays('friday', rangesToDayBlocks(edited.friday!));
    expect(entries.map(([d]) => d)).toEqual(ALL_DAYS.filter((d) => d !== 'friday'));
    expect(entries[0]![1][0]).not.toBe(entries[1]![1][0]);
    const all = entries.reduce((w, [d, blocks]) => replaceSetBlocks(w, [d], blocks), edited);
    for (const d of ALL_DAYS) expect(all[d]).toEqual(all.friday);
  });

  it('titles the page from the modes stored', () => {
    expect(scheduleTitle(DAY)).toBe('Heat and cool schedule');
    expect(scheduleTitle(DAY.map((b) => ({ ...b, mode: 'cool' as const })))).toBe('Cool schedule');
    expect(scheduleTitle([DAY[0]!, { ...DAY[1]!, mode: 'cool' }])).toBe('Schedule');
  });
});

describe('beta.8: one layout', () => {
  const card = readFileSync(new URL('../src/multizone-climate-scheduler-card.ts', import.meta.url), 'utf8');

  it('every config renders the round dial; a saved `layout:` is accepted and left in the config', () => {
    expect(card).toContain('return this._renderNestLayout();');
    expect(card).not.toMatch(/isNestLayout|_renderScheduleBody|_renderRuntime\(|_renderControls\(/);
    for (const layout of ['nest', 'classic', 'anything']) {
      const cfg = normalizeCardConfig({ type: 'x', layout, zones: [{ entity: 'climate.a', name: 'A' }] } as never);
      expect((cfg as { layout?: unknown }).layout).toBe(layout);
    }
    expect('layout' in normalizeCardConfig({ type: 'x', zones: [{ entity: 'climate.a', name: 'A' }] })).toBe(false);
  });

  it('the schedule page saves through the one fresh-base commit', () => {
    const from = card.indexOf('private _nsFlush(');
    const body = card.slice(from, card.indexOf('\n  private ', from + 10));
    expect(body).toContain('this._commitSchedule(');
    expect(body).not.toContain('updateScheduleWeek(');
  });
});
