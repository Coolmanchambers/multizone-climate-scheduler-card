import { describe, it, expect } from 'vitest';
import { convertWeek, modeSeeds, withModeSeeds, type SeedWeek } from '../src/lib/mode-migration';
import { buildDesired, provisionInputFromConfig, zoneModesFromConfig } from '../src/lib/provisioning';
import { normalizeCardConfig, type MzcsCardConfig } from '../src/types';
import { slugify } from '../src/lib/naming';
import { defaultSchedules } from '../src/lib/default-schedules';
import type { TimeRange } from '../src/lib/schedule-ranges';

const r = (from: string, to: string, block: string, mode: TimeRange['data']['mode'], cool?: number, heat?: number): TimeRange => ({
  from,
  to,
  data: { block, mode, ...(cool !== undefined ? { cool_temp: cool } : {}), ...(heat !== undefined ? { heat_temp: heat } : {}) },
});
const everyDay = (rows: TimeRange[]): SeedWeek =>
  Object.fromEntries(['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'].map((d) => [d, rows]));

// The upgrade shape this was built for: a cooling season and a heat_cool one.
const SUMMER = everyDay([r('06:00:00', '22:00:00', 'Day', 'cool', 76), r('22:00:00', '24:00:00', 'Sleep', 'cool', 74)]);
const WINTER = everyDay([r('06:00:00', '19:00:00', 'Day', 'heat_cool', 80, 68), r('19:00:00', '24:00:00', 'Evening', 'heat_cool', 78, 66)]);
const SEASONS = [
  { key: 'summer', name: 'Summer' },
  { key: 'winter', name: 'Winter' },
];
const live = (entries: Array<[string, SeedWeek]>) => new Map(entries);

describe('contract v2 migration: each mode seeds from the old season with most time in it', () => {
  const zones = [{ slug: 'upstairs', name: 'Upstairs' }];
  const out = modeSeeds(
    live([
      ['schedule.climate_upstairs_summer', SUMMER],
      ['schedule.climate_upstairs_winter', WINTER],
    ]),
    'climate',
    zones,
    SEASONS,
  );

  it('cool <- Summer and heat_cool <- Winter, rows and names kept', () => {
    expect(out.seedWeeks.upstairs!.cool!.monday).toEqual(SUMMER.monday);
    expect(out.seedWeeks.upstairs!.heat_cool!.monday).toEqual(WINTER.monday);
  });

  it("heat <- Winter's heat temps (no season has heat time), each row re-moded", () => {
    expect(out.seedWeeks.upstairs!.heat!.monday).toEqual([
      r('06:00:00', '19:00:00', 'Day', 'heat', undefined, 68),
      r('19:00:00', '24:00:00', 'Evening', 'heat', undefined, 66),
    ]);
  });

  it('notes name the source of every seed', () => {
    expect(out.notes).toEqual([
      'Upstairs Heat: seeded from Winter',
      'Upstairs Cool: seeded from Summer',
      'Upstairs Heat Cool: seeded from Winter',
    ]);
  });

  it('tie on minutes goes to the first season in config order', () => {
    const t = modeSeeds(
      live([
        ['schedule.climate_upstairs_summer', SUMMER],
        ['schedule.climate_upstairs_winter', SUMMER],
      ]),
      'climate',
      zones,
      SEASONS,
    );
    expect(t.notes).toContain('Upstairs Cool: seeded from Summer');
  });

  it('heat_cool with no heat_cool time anywhere gets the default seed (no entry)', () => {
    const only = modeSeeds(live([['schedule.climate_upstairs_summer', SUMMER]]), 'climate', zones, SEASONS);
    expect(only.seedWeeks.upstairs!.heat_cool).toBeUndefined();
    expect(only.seedWeeks.upstairs!.heat).toBeUndefined();
    expect(Object.keys(only.seedWeeks.upstairs!)).toEqual(['cool']);
  });
});

describe('row conversion', () => {
  it('a row without the temperature the mode needs, or an off row, is dropped and counted', () => {
    const week: SeedWeek = {
      monday: [r('00:00:00', '06:00:00', 'Night', 'off'), r('06:00:00', '24:00:00', 'Day', 'cool', 76)],
    };
    expect(convertWeek(week, 'heat')).toEqual({ week: { monday: [] }, dropped: 2 });
    expect(convertWeek(week, 'cool')).toEqual({ week: { monday: [r('06:00:00', '24:00:00', 'Day', 'cool', 76)] }, dropped: 1 });
  });

  it('a drop is reported in the notes', () => {
    const mixed = everyDay([r('00:00:00', '06:00:00', 'Night', 'off'), r('06:00:00', '24:00:00', 'Day', 'heat_cool', 80, 68)]);
    const n = modeSeeds(live([['schedule.climate_z_winter', mixed]]), 'climate', [{ slug: 'z', name: 'Z' }], SEASONS).notes;
    expect(n).toContain('Z Heat Cool: 7 row(s) dropped (no heat cool temperature, or off)');
  });
});

describe('holiday twins and zone modes', () => {
  it("each mode's twin seeds from the SAME season's twin, so a Custom twin survives", () => {
    const twin = everyDay([r('08:00:00', '24:00:00', 'Holiday', 'cool', 79)]);
    const s = modeSeeds(
      live([
        ['schedule.climate_up_summer', SUMMER],
        ['schedule.climate_up_summer_holiday', twin],
      ]),
      'climate',
      [{ slug: 'up', name: 'Up' }],
      SEASONS,
    );
    expect(s.seedWeeks.up!.cool_holiday!.monday).toEqual(twin.monday);
  });

  it('a mode no season ran, or one whose rows were all dropped, gets the default and the log says so', () => {
    const OFF = everyDay([r('00:00:00', '24:00:00', 'Off', 'off')]);
    const s = modeSeeds(
      live([['schedule.climate_up_summer', SUMMER], ['schedule.climate_up_winter', OFF]]),
      'climate',
      [{ slug: 'up', name: 'Up' }],
      SEASONS,
    );
    expect(s.seedWeeks.up!.cool).toBeDefined();
    expect(s.seedWeeks.up!.heat).toBeUndefined();
    expect(s.seedWeeks.up!.heat_cool).toBeUndefined();
    expect(s.notes).toContain('Up Heat: starts from the default (one Day block all week): no old season ran this mode');
    expect(s.notes).toContain('Up Heat Cool: starts from the default (one Day block all week): no old season ran this mode');
    const allOff = modeSeeds(live([['schedule.climate_up_winter', everyDay([r('00:00:00', '24:00:00', 'Day', 'heat_cool', 80)])]]), 'climate', [{ slug: 'up', name: 'Up' }], SEASONS);
    expect(allOff.seedWeeks.up?.heat_cool).toBeUndefined();
    expect(allOff.notes.some((n) => n.startsWith('Up Heat Cool: starts from the default (one Day block all week): every row of Winter was dropped'))).toBe(true);
    // ...but valid custom holiday rows of that season still migrate.
    const withTwin = modeSeeds(
      live([
        ['schedule.climate_up_winter', everyDay([r('00:00:00', '24:00:00', 'Day', 'heat_cool', 80)])],
        ['schedule.climate_up_winter_holiday', everyDay([r('00:00:00', '24:00:00', 'Hol', 'heat_cool', 76, 68)])],
      ]),
      'climate',
      [{ slug: 'up', name: 'Up' }],
      SEASONS,
    );
    expect(withTwin.seedWeeks.up?.heat_cool).toBeUndefined();
    expect(withTwin.seedWeeks.up?.heat_cool_holiday?.monday?.[0]?.data).toEqual({ block: 'Hol', mode: 'heat_cool', heat_temp: 68, cool_temp: 76 });
  });

  it('an old season keyed exactly like a mode IS that mode schedule: kept, and said so', () => {
    const s = modeSeeds(
      live([['schedule.climate_up_cool', SUMMER], ['schedule.climate_up_winter', WINTER]]),
      'climate',
      [{ slug: 'up', name: 'Up' }],
      [{ key: 'cool', name: 'Cool' }, { key: 'winter', name: 'Winter' }],
    );
    expect(s.seedWeeks.up!.cool).toBeUndefined();
    expect(s.notes).toContain('Up Cool: kept the old season schedule keyed "cool" as it is');
    expect(s.notes).toContain('Up Heat Cool: seeded from Winter');
  });

    it('a zone with `modes: []` gets no seeds', () => {
    const s = modeSeeds(live([['schedule.climate_up_summer', SUMMER]]), 'climate', [{ slug: 'up', name: 'Up', modes: [] }], SEASONS);
    expect(s.seedWeeks).toEqual({});
    expect(s.notes).toEqual([]);
  });

  it('a fresh install (no old schedules) seeds nothing and the defaults apply', () => {
    expect(modeSeeds(new Map(), 'climate', [{ slug: 'up', name: 'Up' }], SEASONS)).toEqual({ seedWeeks: {}, notes: [] });
  });
});

describe('withModeSeeds feeds buildDesired: seeds land in creation-only meta', () => {
  it('the cool schedule is created with the migrated week; spec stays name-only', () => {
    const cfg = normalizeCardConfig({ type: 'x', zones: [{ entity: 'climate.up', name: 'Up' }] } as MzcsCardConfig);
    const input = provisionInputFromConfig(cfg, defaultSchedules(['up']), slugify);
    const seeded = withModeSeeds(input, [
      { id: 'schedule.climate_up_summer', week: SUMMER },
      { id: 'schedule.climate_up_winter', week: WINTER },
    ]);
    const cool = buildDesired(seeded).find((o) => o.id === 'schedule.climate_up_cool')!;
    expect(cool.spec).toEqual({ name: 'Climate Up Cool' });
    expect(cool.meta?.week).toEqual(SUMMER);
    expect(seeded.seedNotes).toContain('Up Cool: seeded from Summer');
  });
});

describe('zones[].modes config', () => {
  it('absent = all three; [] = none; a subset keeps MODE_KEYS order', () => {
    expect(zoneModesFromConfig('Z', [])).toEqual([]);
    expect(zoneModesFromConfig('Z', ['heat_cool', 'heat'])).toEqual(['heat', 'heat_cool']);
    const cfg = normalizeCardConfig({
      type: 'x',
      zones: [
        { entity: 'climate.a', name: 'A' },
        { entity: 'climate.b', name: 'B', modes: [] },
      ],
    } as MzcsCardConfig);
    const input = provisionInputFromConfig(cfg, defaultSchedules(['a', 'b']), slugify);
    expect(input.zones[0]!.modes).toBeUndefined();
    expect(input.zones[1]!.modes).toEqual([]);
    const ids = buildDesired(input).filter((o) => o.kind === 'schedule').map((o) => o.id);
    expect(ids.sort()).toEqual(['schedule.climate_a_cool', 'schedule.climate_a_heat', 'schedule.climate_a_heat_cool']);
  });

  it('auto, a bare string or an unknown mode is refused loudly, naming the zone', () => {
    expect(() => zoneModesFromConfig('Den', ['auto'])).toThrow(/Zone "Den": modes must be/);
    expect(() => zoneModesFromConfig('Den', 'heat')).toThrow(/Zone "Den"/);
    expect(() =>
      normalizeCardConfig({ type: 'x', zones: [{ entity: 'climate.a', name: 'A', modes: ['dry'] }] } as unknown as MzcsCardConfig),
    ).toThrow(/Zone 1: modes must be/);
  });
});
