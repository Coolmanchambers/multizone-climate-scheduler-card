import { describe, it, expect } from 'vitest';
import { canonicalInput, allPayloads, inventoryFor, VARIANTS, STEERING_ZONES } from './fixtures/canonical-config';
import { engineAutomation, steeringAutomation, holidayResolutionStep, type ZoneRef } from '../src/lib/automation-payloads';
import { parseEntityId, zoneHolidayScheduleId, zoneScheduleId, HOLIDAY_SUFFIX } from '../src/lib/naming';
import {
  HOLIDAY_SOURCES,
  HOLIDAY_DEFAULT,
  deriveHolidayWeek,
  isDerivedSource,
  holidayRowsInUse,
  holidayDayKey,
  weeksMatch,
} from '../src/lib/holiday';
import type { Week } from '../src/lib/schedule-view';
import type { TimeRange } from '../src/lib/schedule-ranges';

/**
 * Item 63 - which rows an off-peak holiday follows, per zone.
 *
 * Maintainer decisions (2026-09-07): per zone, never global; the chosen rows
 * run AS WRITTEN (no offset on top); a zone left on the default keeps its
 * normal rows plus the offset exactly as before; the pause chip means "treat
 * today as a normal day" for both. The engine can only read a schedule
 * entity's current block, so every non-default choice is a real schedule
 * entity the card keeps in sync (or the user edits, for Custom).
 */

type Node = Record<string, unknown>;
const OFF_PEAK = { features: { off_peak_entity: 'binary_sensor.off_peak_today' } };
const ZONES: ZoneRef[] = [
  { slug: 'zone_one', name: 'Zone One', climate: 'climate.zone_one' },
  { slug: 'zone_two', name: 'Zone Two', climate: 'climate.zone_two' },
];
const SEASONS = [
  { key: 'summer', name: 'Summer', default_mode: 'cool' as const },
  { key: 'winter', name: 'Winter', default_mode: 'heat_cool' as const },
];

function zoneSeq(payload: Node): Node[] {
  const actions = payload.actions as Node[];
  const rep = actions.find((a) => a.repeat) as Node;
  return (rep.repeat as { sequence: Node[] }).sequence;
}
function walk(node: unknown, out: Node[] = []): Node[] {
  if (Array.isArray(node)) for (const n of node) walk(n, out);
  else if (node !== null && typeof node === 'object') {
    out.push(node as Node);
    for (const v of Object.values(node as Node)) walk(v, out);
  }
  return out;
}

const RESOLVE_ALIAS = "Resolve today's schedule (off-peak holiday source)";

// The reviewed resolution step, typed by hand - the anchor `npm run goldens`
// cannot move.
const EXPECTED_RESOLVE = {
  alias: RESOLVE_ALIAS,
  variables: {
    op_day:
      "{{ is_state('binary_sensor.off_peak_today', 'on') and ((states('input_text.climate_off_peak_paused_on') | as_datetime) is none or (states('input_text.climate_off_peak_paused_on') | as_datetime | as_local).date() != now().date()) }}",
    hol_id: "{{ 'schedule.climate_' ~ repeat.item.zone ~ '_' ~ season ~ '_holiday' }}",
    hol: "{{ op_day and states(repeat.item.holiday_source) not in ['Weekday rows', 'unknown', 'unavailable'] and state_attr(hol_id, 'block') is not none }}",
    sched: "{{ hol_id if hol else 'schedule.climate_' ~ repeat.item.zone ~ '_' ~ season }}",
  },
};

describe('item 63: naming', () => {
  it('the holiday schedule id is the season schedule id plus _holiday, and parses back', () => {
    expect(zoneHolidayScheduleId('climate', 'zone_one', 'summer')).toBe('schedule.climate_zone_one_summer_holiday');
    expect(HOLIDAY_SUFFIX).toBe('_holiday');
    expect(parseEntityId('schedule.climate_zone_one_summer_holiday', 'climate', ['zone_one'], ['summer'])).toEqual({
      cls: 'zone_holiday_schedule',
      zone: 'zone_one',
      season: 'summer',
    });
    expect(parseEntityId('input_select.climate_zone_one_holiday_source', 'climate', ['zone_one'], ['summer'])).toEqual({
      cls: 'holiday_source',
      zone: 'zone_one',
    });
  });

  it('a season literally keyed "<x>_holiday" still parses as that season (plain match wins), so the collision guard sees it', () => {
    expect(
      parseEntityId('schedule.climate_zone_one_summer_holiday', 'climate', ['zone_one'], ['summer', 'summer_holiday']),
    ).toEqual({ cls: 'zone_schedule', zone: 'zone_one', season: 'summer_holiday' });
    expect(() => canonicalInputWithSeasons(['summer', 'summer_holiday'])).toThrow(/collision|resolve to/i);
  });

  it('an unknown season tail before _holiday is not ours', () => {
    expect(parseEntityId('schedule.climate_zone_one_autumn_holiday', 'climate', ['zone_one'], ['summer'])).toBeNull();
    expect(zoneScheduleId('climate', 'zone_one', 'summer')).toBe('schedule.climate_zone_one_summer');
  });
});

function canonicalInputWithSeasons(keys: string[]) {
  const input = canonicalInput({
    ...OFF_PEAK,
    seasons: keys.map((k) => ({ key: k, name: k, default_mode: 'cool' as const })),
  });
  return inventoryFor(input);
}

describe('item 63: the pure derivation', () => {
  const r = (from: string, to: string, name: string, t: number): TimeRange => ({
    from,
    to,
    data: { block: name, mode: 'cool', cool_temp: t },
  });
  const main: Week = {
    monday: [r('00:00:00', '08:00:00', 'Night', 80), r('08:00:00', '24:00:00', 'Day', 76)],
    tuesday: [r('00:00:00', '24:00:00', 'Tue', 77)],
    wednesday: [r('00:00:00', '24:00:00', 'Wed', 77)],
    thursday: [r('00:00:00', '24:00:00', 'Thu', 77)],
    friday: [r('00:00:00', '24:00:00', 'Fri', 77)],
    saturday: [r('00:00:00', '09:00:00', 'Sleep', 79), r('09:00:00', '24:00:00', 'Weekend', 75)],
    sunday: [r('00:00:00', '24:00:00', 'Sun', 74)],
  };

  it('the options are fixed, and the FIRST one is the no-change default', () => {
    expect([...HOLIDAY_SOURCES]).toEqual([
      'Weekday rows',
      'Weekend rows',
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
      'Sunday',
      'Custom',
    ]);
    expect(HOLIDAY_SOURCES[0]).toBe(HOLIDAY_DEFAULT);
  });

  it('Weekday rows derives a day-for-day mirror (so the engine, which does not read it for this source, would see no change)', () => {
    const w = deriveHolidayWeek(main, 'Weekday rows')!;
    expect(w).toEqual(main);
    expect(w.monday).not.toBe(main.monday); // copied, never shared
    expect(w.monday![0]!.data).not.toBe(main.monday![0]!.data);
  });

  it('Weekend rows puts SATURDAY on all seven days', () => {
    const w = deriveHolidayWeek(main, 'Weekend rows')!;
    for (const d of Object.keys(w)) expect(w[d as keyof Week]).toEqual(main.saturday);
    expect(Object.keys(w)).toHaveLength(7);
  });

  it('a specific day puts that day on all seven days', () => {
    const w = deriveHolidayWeek(main, 'Sunday')!;
    for (const d of Object.keys(w)) expect(w[d as keyof Week]).toEqual(main.sunday);
    expect(deriveHolidayWeek(main, 'Tuesday')!.saturday).toEqual(main.tuesday);
  });

  it('Custom and junk derive nothing (Custom = user-owned rows; junk = do not touch anything)', () => {
    expect(deriveHolidayWeek(main, 'Custom')).toBeNull();
    expect(deriveHolidayWeek(main, 'Fortnight')).toBeNull();
    expect(deriveHolidayWeek(main, '')).toBeNull();
    expect(isDerivedSource('Custom')).toBe(false);
    expect(isDerivedSource('Weekend rows')).toBe(true);
    expect(isDerivedSource('nonsense')).toBe(false);
  });

  it('holidayDayKey names the day whose rows a source puts in force (the drawer "today" badge)', () => {
    // Reported 2026-09-07: on the holiday the drawer badged "Weekdays today" while
    // the engine was running the Weekend rows - it said the opposite of what
    // was happening.
    expect(holidayDayKey('Weekend rows', 'monday')).toBe('saturday'); // the day deriveHolidayWeek copies
    expect(holidayDayKey('Sunday', 'monday')).toBe('sunday');
    expect(holidayDayKey('Wednesday', 'monday')).toBe('wednesday');
    // Custom rows live in the holiday schedule; no season set shows them.
    expect(holidayDayKey('Custom', 'monday')).toBeNull();
    // The default and anything unrecognised keep the real day.
    expect(holidayDayKey('Weekday rows', 'monday')).toBe('monday');
    expect(holidayDayKey(undefined, 'friday')).toBe('friday');
    expect(holidayDayKey('unavailable', 'friday')).toBe('friday');
  });

  it('the day it names is the day deriveHolidayWeek actually copies, for every source', () => {
    // The badge and the sync must never disagree: whatever day the badge
    // points at is the day whose rows the holiday schedule holds.
    const day = (name: string, t: number): TimeRange[] => [{ from: '00:00:00', to: '24:00:00', data: { block: name, mode: 'cool', cool_temp: t } }];
    const main: Week = {
      monday: day('Mon', 71), tuesday: day('Tue', 72), wednesday: day('Wed', 73), thursday: day('Thu', 74),
      friday: day('Fri', 75), saturday: day('Sat', 76), sunday: day('Sun', 77),
    };
    for (const src of ['Weekend rows', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']) {
      const key = holidayDayKey(src, 'monday')!;
      expect(deriveHolidayWeek(main, src)!.monday, src).toEqual(main[key]);
    }
  });

  it('holidayRowsInUse is true for every source but the default (and for nothing that is not a source)', () => {
    expect(holidayRowsInUse('Weekday rows')).toBe(false);
    expect(holidayRowsInUse('Weekend rows')).toBe(true);
    expect(holidayRowsInUse('Custom')).toBe(true);
    expect(holidayRowsInUse(undefined)).toBe(false);
    expect(holidayRowsInUse('unavailable')).toBe(false);
  });

  it('weeksMatch tolerates a range without data (native-editor rows) - QA A m1', () => {
    const a: Week = { monday: [{ from: '00:00:00', to: '24:00:00' } as unknown as TimeRange] };
    expect(() => weeksMatch(a, a)).not.toThrow();
    expect(weeksMatch(a, { monday: [{ from: '00:00:00', to: '24:00:00', data: {} as TimeRange['data'] }] })).toBe(true);
  });

  it('weeksMatch ignores range order and data key order, and sees a changed setpoint', () => {
    const a: Week = { monday: [r('08:00:00', '24:00:00', 'Day', 76), r('00:00:00', '08:00:00', 'Night', 80)] };
    const b: Week = { monday: [r('00:00:00', '08:00:00', 'Night', 80), { from: '08:00:00', to: '24:00:00', data: { cool_temp: 76, mode: 'cool', block: 'Day' } }] };
    expect(weeksMatch(a, b)).toBe(true);
    expect(weeksMatch(a, { monday: [r('00:00:00', '08:00:00', 'Night', 80), r('08:00:00', '24:00:00', 'Day', 75)] })).toBe(false);
    expect(weeksMatch({}, { monday: [] })).toBe(true);
  });
});

describe('item 63: the engine resolves the schedule per zone on off-peak installs ONLY', () => {
  it('without off-peak there is no resolution step, no holiday_source row, and the block read is the legacy inline id', () => {
    const eng = allPayloads(canonicalInput())['climate_mzcs_engine'] as Node;
    expect(zoneSeq(eng).find((s) => s.alias === RESOLVE_ALIAS)).toBeUndefined();
    const rows = (walk(eng).find((n) => n.repeat)!.repeat as Node).for_each as Node[];
    for (const row of rows) expect(row).not.toHaveProperty('holiday_source');
    const read = zoneSeq(eng).find((s) => String(s.alias).startsWith("Read this zone's active block")) as Node;
    expect((read.variables as Node).blk).toBe("{{ state_attr('schedule.climate_' ~ repeat.item.zone ~ '_' ~ season, 'block') }}");
    expect(JSON.stringify(eng)).not.toContain('_holiday');
  });

  it('with off-peak the resolution step is EXACTLY the reviewed expressions and precedes the block read', () => {
    const eng = allPayloads(canonicalInput(OFF_PEAK))['climate_mzcs_engine'] as Node;
    const seq = zoneSeq(eng);
    const resolveAt = seq.findIndex((s) => s.alias === RESOLVE_ALIAS);
    const readAt = seq.findIndex((s) => String(s.alias).startsWith("Read this zone's active block"));
    expect(resolveAt).toBe(0);
    expect(readAt).toBe(1);
    expect(seq[resolveAt]).toEqual(EXPECTED_RESOLVE);
    expect((seq[readAt]!.variables as Node)).toEqual({
      blk: "{{ state_attr(sched, 'block') }}",
      blk_mode: "{{ state_attr(sched, 'mode') }}",
      blk_cool: "{{ state_attr(sched, 'cool_temp') }}",
      blk_heat: "{{ state_attr(sched, 'heat_temp') }}",
    });
  });

  it('with off-peak every for_each row carries its zone holiday_source select', () => {
    const eng = allPayloads(canonicalInput(OFF_PEAK))['climate_mzcs_engine'] as Node;
    const rows = (walk(eng).find((n) => n.repeat)!.repeat as Node).for_each as Node[];
    expect(rows.map((r) => r.holiday_source)).toEqual([
      'input_select.climate_zone_one_holiday_source',
      'input_select.climate_zone_two_holiday_source',
      'input_select.climate_zone_three_holiday_source',
    ]);
  });

  it('the offset is withheld while holiday rows are in use: adj gates on op_day AND not hol', () => {
    const eng = allPayloads(canonicalInput(OFF_PEAK))['climate_mzcs_engine'] as Node;
    const step = zoneSeq(eng).find((s) => String(s.alias).startsWith('Compute the applied setpoints')) as Node;
    expect((step.variables as Node).adj).toBe(
      "{{ (states('input_number.climate_off_peak_offset') | float(0)) if op_day and not hol else 0 }}",
    );
  });

  it('holiday schedule transitions fire the engine: the schedule trigger lists the twins after the season schedules', () => {
    const eng = allPayloads(canonicalInput(OFF_PEAK))['climate_mzcs_engine'] as Node;
    const trig = (eng.triggers as Node[]).find((t) => t.alias === 'Any zone schedule changed') as Node;
    expect(trig.entity_id).toEqual([
      'schedule.climate_zone_one_summer',
      'schedule.climate_zone_one_winter',
      'schedule.climate_zone_two_summer',
      'schedule.climate_zone_two_winter',
      'schedule.climate_zone_three_summer',
      'schedule.climate_zone_three_winter',
      'schedule.climate_zone_one_summer_holiday',
      'schedule.climate_zone_one_winter_holiday',
      'schedule.climate_zone_two_summer_holiday',
      'schedule.climate_zone_two_winter_holiday',
      'schedule.climate_zone_three_summer_holiday',
      'schedule.climate_zone_three_winter_holiday',
    ]);
  });

  it('the skip gate gains nothing from 63 (only the item-65 hold term rides the off-peak path) and the marker expression is unchanged', () => {
    const eng = allPayloads(canonicalInput(OFF_PEAK))['climate_mzcs_engine'] as Node;
    const gate = zoneSeq(eng).find((s) => String(s.alias).startsWith('Skip when zone disabled')) as Node;
    expect(gate.value_template).toBe(
      "{{ is_state(repeat.item.enabled, 'on') and blk is not none and states(repeat.item.climate) not in ['unavailable', 'unknown'] and mark != states(repeat.item.marker) and state_attr(repeat.item.climate, 'preset_mode') != 'eco' and not (is_state(repeat.item.climate, 'off') and blk_mode != 'off' and states(repeat.item.marker).rsplit('|op', 1)[0] == mark.rsplit('|op', 1)[0]) }}",
    );
    const step = zoneSeq(eng).find((s) => String(s.alias).startsWith('Compute the applied setpoints')) as Node;
    expect((step.variables as Node).mark).toBe(
      "{{ season ~ '|' ~ blk ~ '|' ~ blk_mode ~ '|' ~ blk_cool ~ '|' ~ blk_heat ~ '|op' ~ adj }}",
    );
  });

  it('the resolution step builder is shared, and quotes in the entity id are stripped', () => {
    expect(holidayResolutionStep('climate', 'binary_sensor.off_peak_today', 'input_text.climate_off_peak_paused_on')).toEqual(
      EXPECTED_RESOLVE,
    );
    const p = engineAutomation('climate', ZONES, SEASONS, 'eco', "binary_sensor.off'peak");
    const resolve = zoneSeq(p).find((s) => s.alias === RESOLVE_ALIAS) as Node;
    expect(String((resolve.variables as Node).op_day)).toContain("is_state('binary_sensor.offpeak', 'on')");
  });
});

describe('item 63: steering reads the SAME resolved schedule', () => {
  const both = { zones: STEERING_ZONES, features: { steering: true, off_peak_entity: 'binary_sensor.off_peak_today' } };

  it('without off-peak the steering automation is byte-identical to 0.7.9 (no resolution, inline id)', () => {
    const st = allPayloads(canonicalInput({ zones: STEERING_ZONES, features: { steering: true } }))['climate_mzcs_steering'] as Node;
    expect(walk(st).find((n) => n.alias === RESOLVE_ALIAS)).toBeUndefined();
    expect(JSON.stringify(st)).not.toContain('holiday');
    expect(steeringAutomation('climate', ZONES, SEASONS, 'eco', null)).toEqual(steeringAutomation('climate', ZONES, SEASONS, 'eco'));
  });

  it('with off-peak the steer loop resolves first and reads blk_mode/blk_cool from `sched`', () => {
    const st = allPayloads(canonicalInput(both))['climate_mzcs_steering'] as Node;
    const rep = walk(st).find((n) => n.repeat) as Node;
    const seq = (rep.repeat as Node).sequence as Node[];
    expect(seq[0]).toEqual(EXPECTED_RESOLVE);
    const inputs = seq.find((s) => s.alias === "Resolve this zone's steering inputs") as Node;
    expect((inputs.variables as Node).blk_mode).toBe("{{ state_attr(sched, 'mode') }}");
    expect((inputs.variables as Node).blk_cool).toBe("{{ state_attr(sched, 'cool_temp') }}");
    const rows = (rep.repeat as Node).for_each as Node[];
    expect(rows.map((r) => r.holiday_source)).toEqual([
      'input_select.climate_zone_one_holiday_source',
      'input_select.climate_zone_two_holiday_source',
    ]);
  });

  it('the engine step and the steering step are the identical object', () => {
    const p = allPayloads(canonicalInput(both));
    const engStep = zoneSeq(p['climate_mzcs_engine'] as Node).find((s) => s.alias === RESOLVE_ALIAS);
    const stStep = walk(p['climate_mzcs_steering'] as Node).find((n) => n.alias === RESOLVE_ALIAS);
    expect(engStep).toEqual(stStep);
  });

  it('the steering-off-peak variant is in the matrix', () => {
    expect(VARIANTS.find((v) => v.name === 'steering-off-peak')).toBeDefined();
  });
});

describe('item 63: inventory', () => {
  it('off-peak installs desire one holiday_source select per zone and one holiday schedule per zone x season, seeded as the season seed', () => {
    const inv = inventoryFor(canonicalInput(OFF_PEAK));
    const sel = inv.find((o) => o.id === 'input_select.climate_zone_one_holiday_source')!;
    expect(sel).toEqual({
      id: 'input_select.climate_zone_one_holiday_source',
      kind: 'helper',
      spec: { name: 'Climate Zone One holiday source', options: [...HOLIDAY_SOURCES] },
    });
    const hol = inv.find((o) => o.id === 'schedule.climate_zone_one_summer_holiday')!;
    const main = inv.find((o) => o.id === 'schedule.climate_zone_one_summer')!;
    expect(hol.kind).toBe('schedule');
    expect(hol.spec).toEqual({ name: 'Climate Zone One Summer holiday' });
    expect(hol.meta).toEqual(main.meta);
    expect(inv.filter((o) => o.id.endsWith('_holiday'))).toHaveLength(6);
    expect(inv.filter((o) => o.id.endsWith('_holiday_source'))).toHaveLength(3);
  });

  it('the select seeds nothing and carries only name + options (state is the user\'s)', () => {
    const inv = inventoryFor(canonicalInput(OFF_PEAK));
    for (const o of inv.filter((x) => x.id.endsWith('_holiday_source'))) {
      expect(o.meta).toBeUndefined();
      expect(Object.keys(o.spec as object).sort()).toEqual(['name', 'options']);
    }
  });

  it('installs without off-peak desire none of it', () => {
    const inv = inventoryFor(canonicalInput());
    expect(inv.filter((o) => o.id.includes('holiday'))).toEqual([]);
    for (const v of VARIANTS) {
      if (v.overrides.features?.off_peak_entity) continue;
      expect(inventoryFor(canonicalInput(v.overrides)).filter((o) => o.id.includes('holiday')), v.name).toEqual([]);
    }
  });
});
