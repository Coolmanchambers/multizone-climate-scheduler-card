import { describe, it, expect } from 'vitest';
import { canonicalInput, inventoryFor, signaturesFor, VARIANTS, CANONICAL_ZONES } from './fixtures/canonical-config';
import { captureFlows } from './fixtures/executor-flows';
import { runningOverrides, resolveTrendMinutes, buildDesired, plan, actionable } from '../src/lib/provisioning';
import { fetchExisting } from '../src/registry-read';
import type { HassLike } from '../src/ha-types';

/**
 * Item 66 - the running sensor's delta branch must not count "cool mode,
 * compressor idle, room stuck above setpoint" as runtime (50 minutes measured
 * live 2026-09-07 while the power feed sat at 30 W and the room at 82 vs 80).
 * Power alone is not an option: the same feed stalls for hours. So the delta
 * branch also requires the room to be MOVING toward setpoint, read from a
 * provisioned `trend` helper's gradient, and - for other hardware - the 100 W,
 * 1° and °/h thresholds are helpers (per-zone overrides in config), a kW power
 * sensor is scaled at creation, and the sensor explains itself on the card.
 */
const POWER = { zones: [{ entity: 'climate.zone_one', name: 'Zone One', power_entity: 'sensor.zone_one_power' }, CANONICAL_ZONES[1]!, CANONICAL_ZONES[2]!] };

describe('item 66: inventory', () => {
  it('a power zone adds its trend helper and, once per install, the three running tunables; nothing else changes', () => {
    const base = new Set(inventoryFor(canonicalInput()).map((o) => o.id));
    const added = inventoryFor(canonicalInput(POWER)).filter((o) => !base.has(o.id));
    expect(added.map((o) => o.id).sort()).toEqual([
      'input_number.climate_run_delta_deg',
      'input_number.climate_run_power_w',
      'input_number.climate_run_trend_rate',
      'sensor.climate_zone_one_room_temp',
      'sensor.climate_zone_one_room_trend',
    ]);
    expect(added.find((o) => o.id.endsWith('_room_temp'))).toEqual({
      id: 'sensor.climate_zone_one_room_temp',
      kind: 'template_sensor',
      spec: { name: 'Climate Zone One room temp' },
      meta: { model: 'room_temp', source: 'climate.zone_one' },
    });
    expect(added.find((o) => o.id.endsWith('_room_trend'))).toEqual({
      id: 'sensor.climate_zone_one_room_trend',
      kind: 'stats_sensor',
      spec: { name: 'Climate Zone One room trend' },
      meta: { model: 'statistics_change', minutes: 15 },
    });
    const byId = new Map(added.map((o) => [o.id, o]));
    expect(byId.get('input_number.climate_run_power_w')).toMatchObject({ spec: { min: 5, max: 5000, step: 5, unit: 'W' }, meta: { seed: 100 } });
    expect(byId.get('input_number.climate_run_delta_deg')).toMatchObject({ spec: { min: 0.5, max: 5, step: 0.5, unit: '°' }, meta: { seed: 1 } });
    expect(byId.get('input_number.climate_run_trend_rate')).toMatchObject({ spec: { min: 0, max: 10, step: 0.1, unit: '°/h' }, meta: { seed: 0.5 } });
  });

  it('the seeds reproduce the 0.7.7 literals (100 W, 1°) so a re-created sensor behaves as before at rate 0', () => {
    const inv = inventoryFor(canonicalInput(POWER));
    expect((inv.find((o) => o.id === 'input_number.climate_run_power_w')!.meta as { seed: number }).seed).toBe(100);
    expect((inv.find((o) => o.id === 'input_number.climate_run_delta_deg')!.meta as { seed: number }).seed).toBe(1);
  });

  it('no automation signature moves for a power zone, overrides or a trend window', () => {
    const base = signaturesFor(canonicalInput());
    for (const name of ['power-heuristic', 'power-heuristic-overrides']) {
      const v = VARIANTS.find((x) => x.name === name)!;
      expect(signaturesFor(canonicalInput(v.overrides)), name).toEqual(base);
    }
  });

  it('overrides and the trend window are creation META only: the compared specs equal the plain power variant', () => {
    const plain = inventoryFor(canonicalInput(VARIANTS.find((x) => x.name === 'power-heuristic')!.overrides));
    const over = inventoryFor(canonicalInput(VARIANTS.find((x) => x.name === 'power-heuristic-overrides')!.overrides));
    expect(over.map((o) => [o.id, o.spec])).toEqual(plain.map((o) => [o.id, o.spec]));
    expect(over.find((o) => o.id.endsWith('_room_trend'))!.meta).toEqual({ model: 'statistics_change', minutes: 30 });
    expect(over.find((o) => o.id.endsWith('_zone_one_running'))!.meta).toEqual({
      source: 'hvac_action',
      power: 'sensor.zone_one_power',
      running: { power_w: 250, delta_deg: 2, trend_rate: 1 },
      trend_minutes: 30,
    });
  });

  it('overrides without a power sensor are ignored, and junk overrides are dropped', () => {
    const noPower = canonicalInput({ zones: [{ ...CANONICAL_ZONES[0]!, running: { power_w: 250 } }, CANONICAL_ZONES[1]!, CANONICAL_ZONES[2]!] });
    expect(noPower.zones[0]!.running).toBeUndefined();
    expect(inventoryFor(noPower)).toEqual(inventoryFor(canonicalInput()));
    expect(runningOverrides({ power_w: '250', delta_deg: 'x', trend_rate: -1 })).toEqual({ power_w: 250 });
    expect(runningOverrides({ trend_rate: 0 })).toEqual({ trend_rate: 0 });
    expect(runningOverrides({})).toBeNull();
    expect(runningOverrides('nope')).toBeNull();
    expect(resolveTrendMinutes(undefined)).toBeNull();
    expect(resolveTrendMinutes('30')).toBe(30);
    expect(resolveTrendMinutes(0)).toBe(1);
    expect(resolveTrendMinutes(9999)).toBe(240);
  });
});

describe('item 66: the templates the real executor writes', () => {
  const RUNNING = 'binary_sensor.climate_zone_one_running';

  it('a power zone: helper-read thresholds, the trend gradient in °/h ANDed into both delta branches', async () => {
    const flows = await captureFlows(canonicalInput(POWER));
    expect(flows[RUNNING]!.fields.state).toBe(
      "{{ (states('sensor.zone_one_power') | float(0)) > (states('input_number.climate_run_power_w') | float(100)) or " +
        "(is_state('climate.zone_one', 'cool') and (state_attr('climate.zone_one', 'current_temperature') | float(-9999)) - (state_attr('climate.zone_one', 'temperature') | float(9999)) >= (states('input_number.climate_run_delta_deg') | float(1)) and (states('sensor.climate_zone_one_room_trend') | float(0)) * 4 <= -(states('input_number.climate_run_trend_rate') | float(0.5))) or " +
        "(is_state('climate.zone_one', 'heat') and (state_attr('climate.zone_one', 'temperature') | float(-9999)) - (state_attr('climate.zone_one', 'current_temperature') | float(9999)) >= (states('input_number.climate_run_delta_deg') | float(1)) and (states('sensor.climate_zone_one_room_trend') | float(0)) * 4 >= (states('input_number.climate_run_trend_rate') | float(0.5))) }}",
    );
    // The other zones keep the hvac_action template, byte for byte.
    expect(flows['binary_sensor.climate_zone_two_running']!.fields.state).toBe(
      "{{ state_attr('climate.zone_two', 'hvac_action') in ['cooling', 'heating'] }}",
    );
  });

  it('the room-temp mirror is a template sensor over current_temperature; the trend is a statistics CHANGE over the window', async () => {
    // QA reviewer A (M3): HA's `trend` config flow takes only counter/sensor
    // sources and keeps its sampling fields in the OPTIONS flow, so a trend
    // helper on the climate entity could never have been created. The
    // statistics flow is the one the outdoor mean already uses live.
    const flows = await captureFlows(canonicalInput(POWER));
    expect(flows['sensor.climate_zone_one_room_temp']).toEqual({
      handler: 'template',
      menu: 'sensor',
      fields: {
        name: 'Climate Zone One room temp',
        state: "{{ state_attr('climate.zone_one', 'current_temperature') }}",
        unit_of_measurement: '°F',
        state_class: 'measurement',
      },
    });
    expect(flows['sensor.climate_zone_one_room_trend']).toEqual({
      handler: 'statistics',
      menu: null,
      fields: {
        name: 'Climate Zone One room trend',
        entity_id: 'sensor.climate_zone_one_room_temp',
        state_characteristic: 'change',
        sampling_size: 120,
        max_age: { hours: 0, minutes: 15, seconds: 0 },
        keep_last_sample: false,
        percentile: 50,
        precision: 2,
      },
    });
    const over = await captureFlows(canonicalInput(VARIANTS.find((x) => x.name === 'power-heuristic-overrides')!.overrides));
    expect(over['sensor.climate_zone_one_room_trend']!.fields.max_age).toEqual({ hours: 0, minutes: 30, seconds: 0 });
    // ...and the running template converts that 30-minute change to °/h (x2).
    expect(String(over[RUNNING]!.fields.state)).toContain("(states('sensor.climate_zone_one_room_trend') | float(0)) * 2 <= -(1))");
    // Celsius mirrors carry °C.
    const c = await captureFlows(canonicalInput({ ...POWER, units: 'C' }));
    expect(c['sensor.climate_zone_one_room_temp']!.fields.unit_of_measurement).toBe('°C');
  });

  it('per-zone overrides bake literals in place of the helper reads', async () => {
    const over = await captureFlows(canonicalInput(VARIANTS.find((x) => x.name === 'power-heuristic-overrides')!.overrides));
    const state = String(over[RUNNING]!.fields.state);
    expect(state).toContain('> (250)');
    expect(state).toContain('>= (2) and');
    expect(state).toContain('<= -(1))');
    expect(state).toContain('>= (1))');
    expect(state).not.toContain('input_number.climate_run_');
  });

  it('a kW power sensor is scaled to watts from its unit at creation; W and unknown units are not', async () => {
    const kw = await captureFlows(canonicalInput(POWER), {
      'sensor.zone_one_power': { state: '0.3', attributes: { unit_of_measurement: 'kW' } },
    });
    expect(String(kw[RUNNING]!.fields.state)).toContain("(states('sensor.zone_one_power') | float(0)) * 1000 > (");
    const w = await captureFlows(canonicalInput(POWER), {
      'sensor.zone_one_power': { state: '300', attributes: { unit_of_measurement: 'W' } },
    });
    expect(String(w[RUNNING]!.fields.state)).toContain("(states('sensor.zone_one_power') | float(0)) > (");
    expect(String(w[RUNNING]!.fields.state)).not.toContain('* 1000');
  });

  it('a trend_rate override of 0 restores the pre-item-66 delta branch (any non-rising room counts)', async () => {
    const zero = await captureFlows(
      canonicalInput({
        zones: [{ entity: 'climate.zone_one', name: 'Zone One', power_entity: 'sensor.zone_one_power', running: { trend_rate: 0 } }, CANONICAL_ZONES[1]!, CANONICAL_ZONES[2]!],
      }),
    );
    expect(String(zero[RUNNING]!.fields.state)).toContain('* 4 <= -(0))');
  });
});

describe('item 66: the trend entries are ours to delete', () => {
  it('fetchExisting reports the managed statistics/template sensors as deletable, and a zone losing its power sensor plans both for delete', async () => {
    const input = canonicalInput(POWER);
    const hass: HassLike = {
      states: {
        'sensor.climate_zone_one_room_trend': { state: '-0.5', attributes: { friendly_name: 'Climate Zone One room trend' } },
        'sensor.climate_zone_one_room_temp': { state: '80', attributes: { friendly_name: 'Climate Zone One room temp' } },
      },
      callService: async () => undefined,
      callWS: async (msg) => {
        const t = String(msg.type);
        if (t === 'config/entity_registry/get_entries') {
          return {
            'sensor.climate_zone_one_room_trend': { labels: ['mzcs'], config_entry_id: 'e_stat' },
            'sensor.climate_zone_one_room_temp': { labels: ['mzcs'], config_entry_id: 'e_tpl' },
          };
        }
        if (t === 'config_entries/get') return [{ entry_id: 'e_stat', domain: 'statistics' }, { entry_id: 'e_tpl', domain: 'template' }];
        if (t.endsWith('/list')) return [];
        return {};
      },
      callApi: async () => {
        throw new Error('not found');
      },
    };
    const existing = await fetchExisting(hass, 'climate', input.zones.map((z) => z.slug), ['summer', 'winter']);
    for (const id of ['sensor.climate_zone_one_room_trend', 'sensor.climate_zone_one_room_temp']) {
      const e = existing.find((x) => x.id === id)!;
      expect(e.managed, id).toBe(true);
      expect(e.foreignEntry, id).toBe(false);
    }
    const p = plan(buildDesired(canonicalInput()), existing);
    expect(p.delete.map((a) => a.id).sort()).toEqual(['sensor.climate_zone_one_room_temp', 'sensor.climate_zone_one_room_trend']);
  });
});
