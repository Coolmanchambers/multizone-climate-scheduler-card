import { describe, it, expect } from 'vitest';
import { syncHolidaySchedule, syncHolidaySchedules, describeHolidaySync } from '../src/holiday-sync';
import type { HassLike } from '../src/ha-types';
import type { TimeRange } from '../src/lib/schedule-ranges';

/**
 * Item 63: the card-side sync that keeps a derived holiday schedule equal to
 * what the zone's source says. Driven against a fake schedule store that
 * answers schedule/list and schedule/update the way Home Assistant does.
 */
const r = (from: string, to: string, name: string, t: number): TimeRange => ({
  from,
  to,
  data: { block: name, mode: 'cool', cool_temp: t },
});
const WD = [r('00:00:00', '08:00:00', 'Night', 80), r('08:00:00', '24:00:00', 'Day', 76)];
const WE = [r('00:00:00', '09:00:00', 'Sleep', 79), r('09:00:00', '24:00:00', 'Weekend', 75)];

function store(opts: { source?: string; holiday?: Record<string, TimeRange[]>; listFails?: boolean; noHoliday?: boolean } = {}) {
  const items = new Map<string, Record<string, unknown>>();
  items.set('climate_zone_one_summer', {
    id: 'climate_zone_one_summer',
    name: 'Climate Zone One Summer',
    monday: WD, tuesday: WD, wednesday: WD, thursday: WD, friday: WD, saturday: WE, sunday: WE,
  });
  if (!opts.noHoliday) {
    items.set('climate_zone_one_summer_holiday', {
      id: 'climate_zone_one_summer_holiday',
      name: 'Climate Zone One Summer holiday',
      ...(opts.holiday ?? { monday: WD, tuesday: WD, wednesday: WD, thursday: WD, friday: WD, saturday: WE, sunday: WE }),
    });
  }
  const updates: Array<Record<string, unknown>> = [];
  const hass: HassLike = {
    states: {
      'schedule.climate_zone_one_summer': { state: 'on', attributes: {} },
      ...(opts.noHoliday ? {} : { 'schedule.climate_zone_one_summer_holiday': { state: 'on', attributes: {} } }),
      ...(opts.source !== undefined
        ? { 'input_select.climate_zone_one_holiday_source': { state: opts.source, attributes: {} } }
        : {}),
    },
    callService: async () => undefined,
    callWS: async (msg) => {
      if (msg.type === 'schedule/list') {
        if (opts.listFails) throw new Error('boom');
        return [...items.values()];
      }
      if (msg.type === 'schedule/update') {
        updates.push(msg);
        const { type: _t, schedule_id, ...rest } = msg;
        items.set(String(schedule_id), { ...items.get(String(schedule_id))!, ...rest });
        return items.get(String(schedule_id));
      }
      return {};
    },
  };
  return { hass, updates, items };
}

describe('syncHolidaySchedule', () => {
  it('Weekend rows: writes Saturday on all seven days, keeping the holiday name, then reports unchanged on a second run', async () => {
    const { hass, updates, items } = store();
    const first = await syncHolidaySchedule(hass, 'climate', 'zone_one', 'summer', 'Weekend rows');
    expect(first).toEqual({ status: 'written', id: 'schedule.climate_zone_one_summer_holiday' });
    expect(updates).toHaveLength(1);
    const u = updates[0]!;
    expect(u.schedule_id).toBe('climate_zone_one_summer_holiday');
    expect(u.name).toBe('Climate Zone One Summer holiday');
    for (const d of ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']) expect(u[d]).toEqual(WE);
    void items;
    const second = await syncHolidaySchedule(hass, 'climate', 'zone_one', 'summer', 'Weekend rows');
    expect(second.status).toBe('unchanged');
    expect(updates).toHaveLength(1);
  });

  it('Weekday rows (the default): a mirror - unchanged when the holiday already mirrors, written when it drifted', async () => {
    const same = store();
    expect((await syncHolidaySchedule(same.hass, 'climate', 'zone_one', 'summer', 'Weekday rows')).status).toBe('unchanged');
    const drifted = store({ holiday: { monday: WE, tuesday: WE, wednesday: WE, thursday: WE, friday: WE, saturday: WE, sunday: WE } });
    const out = await syncHolidaySchedule(drifted.hass, 'climate', 'zone_one', 'summer', 'Weekday rows');
    expect(out.status).toBe('written');
    expect(drifted.updates[0]!.monday).toEqual(WD);
    expect(drifted.updates[0]!.saturday).toEqual(WE);
  });

  it('a specific day copies that day everywhere', async () => {
    const { hass, updates } = store();
    await syncHolidaySchedule(hass, 'climate', 'zone_one', 'summer', 'Sunday');
    expect(updates[0]!.wednesday).toEqual(WE);
  });

  it('Custom is NEVER written, whatever the holiday holds', async () => {
    const { hass, updates } = store({ holiday: { monday: [] } });
    expect(await syncHolidaySchedule(hass, 'climate', 'zone_one', 'summer', 'Custom')).toEqual({
      status: 'custom',
      id: 'schedule.climate_zone_one_summer_holiday',
    });
    expect(updates).toEqual([]);
  });

  it('an unknown source is treated like Custom (never guess, never write)', async () => {
    const { hass, updates } = store();
    expect((await syncHolidaySchedule(hass, 'climate', 'zone_one', 'summer', 'unavailable')).status).toBe('custom');
    expect(updates).toEqual([]);
  });

  it('a holiday entity that is not provisioned yet is absent, not an error - judged from the LIVE list, not the snapshot', async () => {
    const { hass, updates } = store({ noHoliday: true });
    expect((await syncHolidaySchedule(hass, 'climate', 'zone_one', 'summer', 'Weekend rows')).status).toBe('absent');
    expect(updates).toEqual([]);
    // QA A m4: right after Apply the snapshot lacks the twin but the list has it - it must sync.
    const fresh = store();
    delete fresh.hass.states['schedule.climate_zone_one_summer_holiday'];
    expect((await syncHolidaySchedule(fresh.hass, 'climate', 'zone_one', 'summer', 'Weekend rows')).status).toBe('written');
  });

  it('a failed list read is an error and writes nothing (strict read, daypart QA finding 1)', async () => {
    const { hass, updates } = store({ listFails: true });
    const out = await syncHolidaySchedule(hass, 'climate', 'zone_one', 'summer', 'Weekend rows');
    expect(out.status).toBe('error');
    expect(updates).toEqual([]);
  });
});

describe('syncHolidaySchedules + describeHolidaySync', () => {
  it('reads each zone source from hass; a select missing from the snapshot reads as the default (fresh after Apply)', async () => {
    const { hass, updates } = store({ source: 'Weekend rows' });
    const out = await syncHolidaySchedules(hass, 'climate', [
      { zone: 'zone_one', season: 'summer' },
      { zone: 'zone_nine', season: 'summer' }, // no select, no twin in the list -> absent
    ]);
    expect(out).toEqual([
      { status: 'written', id: 'schedule.climate_zone_one_summer_holiday' },
      { status: 'absent', id: 'schedule.climate_zone_nine_summer_holiday' },
    ]);
    expect(updates).toHaveLength(1);
    expect(describeHolidaySync(out)).toBe('1 holiday schedule updated');
  });

  it('describes a mixed batch in one readable line, and nothing for an empty one', () => {
    expect(
      describeHolidaySync([
        { status: 'written', id: 'a' },
        { status: 'written', id: 'b' },
        { status: 'unchanged', id: 'c' },
        { status: 'custom', id: 'd' },
        { status: 'error', id: 'e', error: 'the holiday schedule (x) could not be read' },
        { status: 'absent', id: 'f' },
      ]),
    ).toBe('2 holiday schedules updated, 1 unchanged, 1 custom (left as edited), 1 could not be synced: the holiday schedule (x) could not be read');
    expect(describeHolidaySync([])).toBeNull();
    expect(describeHolidaySync([{ status: 'absent', id: 'f' }])).toBeNull();
  });
});
