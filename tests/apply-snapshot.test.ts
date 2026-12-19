import { describe, it, expect } from 'vitest';
import { buildApplySnapshot, snapshotFileName, SNAPSHOT_FORMAT } from '../src/apply-snapshot';
import type { HassLike } from '../src/ha-types';
import type { ExistingObject } from '../src/lib/provisioning';

const WEEK = { monday: [{ from: '06:00:00', to: '22:00:00', data: { block: 'Day', mode: 'cool', cool_temp: 76 } }] };

function fake(opts: { failAutomation?: boolean | Error; failRegistry?: boolean; dropSchedule?: boolean } = {}): HassLike {
  return {
    states: {
      'schedule.climate_zone_a_summer': { state: 'on', attributes: { next_event: 'x' } },
      'input_select.climate_season': { state: 'Winter', attributes: { options: ['Summer', 'Winter'] } },
      'sensor.climate_next_block': { state: 'unknown', attributes: { friendly_name: 'Climate next block' } },
    },
    callService: async () => undefined,
    callWS: async (msg) => {
      if (msg.type === 'config/entity_registry/get_entries') {
        if (opts.failRegistry) throw new Error('registry down');
        return {
          // a renamed schedule: its storage id is the unique_id, not the object id
          'schedule.climate_zone_a_summer': { unique_id: 'store_a_summer' },
          'input_select.climate_season': { unique_id: 'climate_season' },
          'sensor.climate_next_block': { config_entry_id: 'entry_nb' },
        };
      }
      if (msg.type === 'schedule/list') return opts.dropSchedule ? [] : [{ id: 'store_a_summer', name: 'Climate Zone A Summer', ...WEEK }];
      if (msg.type === 'input_select/list') return [{ id: 'climate_season', name: 'Climate season', options: ['Summer', 'Winter'] }];
      return [];
    },
    callApi: async (_m, path) => {
      if (opts.failAutomation) throw opts.failAutomation instanceof Error ? opts.failAutomation : new Error('boom');
      return { id: path.split('/').pop(), alias: 'Engine', description: 'x [mzcs-sig:12345678]' };
    },
  } as HassLike;
}

const EXISTING: ExistingObject[] = [
  { id: 'schedule.climate_zone_a_summer', kind: 'schedule', spec: {}, managed: true },
  { id: 'input_select.climate_season', kind: 'helper', spec: {}, managed: true },
  { id: 'sensor.climate_next_block', kind: 'template_sensor', spec: {}, managed: true },
  { id: 'automation:climate_mzcs_engine', kind: 'automation', spec: {}, managed: true },
  { id: 'timer.someone_elses', kind: 'helper', spec: {}, managed: false },
];
const META = { prefix: 'climate', cardVersion: '9.9.9', cardConfig: { type: 'custom:x' }, now: new Date('2026-12-18T10:00:00Z') };

describe('pre-Apply snapshot (contract v2 delete safety)', () => {
  it('holds every managed object live: schedule week by storage id, helper config and state, sensor entry, automation body', async () => {
    const s = await buildApplySnapshot(fake(), EXISTING, META);
    expect(s).toMatchObject({ format: SNAPSHOT_FORMAT, version: 1, created: '2026-12-18T10:00:00.000Z', card_version: '9.9.9', prefix: 'climate' });
    expect(s.card_config).toEqual({ type: 'custom:x' });
    expect(s.objects.map((o) => o.id)).toEqual(EXISTING.filter((e) => e.managed).map((e) => e.id));
    const byId = Object.fromEntries(s.objects.map((o) => [o.id, o]));
    expect(byId['schedule.climate_zone_a_summer']!.config).toEqual({ id: 'store_a_summer', name: 'Climate Zone A Summer', ...WEEK });
    expect(byId['input_select.climate_season']).toMatchObject({ config: { options: ['Summer', 'Winter'] }, state: 'Winter' });
    expect(byId['sensor.climate_next_block']).toMatchObject({ config_entry_id: 'entry_nb', state: 'unknown' });
    expect(byId['automation:climate_mzcs_engine']!.config).toMatchObject({ id: 'climate_mzcs_engine', alias: 'Engine' });
  });

  it('refuses (throws) when any object cannot be read: an automation, the registry, a missing storage item', async () => {
    await expect(buildApplySnapshot(fake({ failAutomation: true }), EXISTING, META)).rejects.toThrow('boom');
    await expect(buildApplySnapshot(fake({ failRegistry: true }), EXISTING, META)).rejects.toThrow('registry down');
    await expect(buildApplySnapshot(fake({ dropSchedule: true }), EXISTING, META)).rejects.toThrow(/no schedule storage item "store_a_summer"/);
  });

  it('an automation with no stored config (404: YAML or removed) is recorded as not_stored, not a refusal', async () => {
    const gone = Object.assign(new Error('Resource not found'), { status_code: 404 });
    const s = await buildApplySnapshot(fake({ failAutomation: gone }), EXISTING, META);
    expect(s.objects.find((o) => o.id === 'automation:climate_mzcs_engine')).toEqual({
      id: 'automation:climate_mzcs_engine',
      kind: 'automation',
      not_stored: true,
    });
    // Any other failure still refuses.
    const busy = Object.assign(new Error('Service unavailable'), { status_code: 503 });
    await expect(buildApplySnapshot(fake({ failAutomation: busy }), EXISTING, META)).rejects.toThrow('Service unavailable');
  });

  it('names the file by prefix and local time', () => {
    const at = new Date(2026, 11, 18, 9, 5, 7);
    expect(snapshotFileName({ prefix: 'climate' } as never, at)).toBe('mzcs-snapshot-climate-20261218-090507.json');
  });
});
