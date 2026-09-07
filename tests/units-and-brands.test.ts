import { describe, it, expect } from 'vitest';
import { canonicalInput, allPayloads, inventoryFor, signaturesFor, VARIANTS, STEERING_ZONES } from './fixtures/canonical-config';
import { captureFlows } from './fixtures/executor-flows';
import { resolveUnits, hassIsMetric } from '../src/types';
import { executePlan, execContextFor } from '../src/provision-exec';
import type { HassLike } from '../src/ha-types';

/**
 * Item 51 - Celsius / non-Nest correctness. Every fix is a declared template
 * change; the Fahrenheit path stays the historical literals byte for byte.
 */
type Node = Record<string, unknown>;
function walk(node: unknown, out: Node[] = []): Node[] {
  if (Array.isArray(node)) for (const n of node) walk(n, out);
  else if (node !== null && typeof node === 'object') {
    out.push(node as Node);
    for (const v of Object.values(node as Node)) walk(v, out);
  }
  return out;
}

describe('resolveUnits', () => {
  it('config only: C when asked, F otherwise - never Home Assistant\'s unit system (QA A, M2)', () => {
    expect(resolveUnits({ units: 'C' })).toBe('C');
    expect(resolveUnits({ units: 'F' })).toBe('F');
    expect(resolveUnits({})).toBe('F');
    expect(resolveUnits({ units: 'kelvin' })).toBe('F');
    expect(resolveUnits(undefined)).toBe('F');
    expect(hassIsMetric('°C')).toBe(true);
    expect(hassIsMetric('°F')).toBe(false);
    expect(hassIsMetric(undefined)).toBe(false);
  });
});

describe('item 51: Celsius installs', () => {
  const C = canonicalInput({ units: 'C' });
  const F = canonicalInput();

  it('the degree-valued helpers get Celsius ranges, seeds and units; everything else is identical', () => {
    const cById = new Map(inventoryFor(C).map((o) => [o.id, o]));
    const fInv = inventoryFor(F);
    expect(inventoryFor(C).map((o) => o.id)).toEqual(fInv.map((o) => o.id));
    const moved: string[] = [];
    for (const f of fInv) {
      const c = cById.get(f.id)!;
      if (JSON.stringify(c.spec) !== JSON.stringify(f.spec) || JSON.stringify(c.meta) !== JSON.stringify(f.meta)) moved.push(f.id);
    }
    expect(moved.sort()).toEqual([
      'automation:climate_mzcs_runtime_learning',
      'input_number.climate_cdd_base',
      'input_number.climate_dev_amber_max',
      'input_number.climate_dev_green_max',
    ]);
    expect(cById.get('input_number.climate_cdd_base')).toMatchObject({ spec: { min: 15, max: 27, step: 1, unit: '°C' }, meta: { seed: 24 } });
    expect(cById.get('input_number.climate_dev_green_max')).toMatchObject({ spec: { min: 1, max: 6, unit: '°C' }, meta: { seed: 1 } });
    expect(cById.get('input_number.climate_dev_amber_max')).toMatchObject({ spec: { min: 1, max: 8, unit: '°C' }, meta: { seed: 2 } });
  });

  it('only the learning signature moves (cdd fallback 24); engine, fans and watchdog keep their hashes', () => {
    const f = signaturesFor(F);
    const c = signaturesFor(C);
    const moved = Object.keys(f).filter((k) => f[k] !== c[k]);
    expect(moved).toEqual(['climate_mzcs_runtime_learning']);
    const learn = allPayloads(C)['climate_mzcs_runtime_learning'] as Node;
    expect(JSON.stringify(learn)).toContain("| float(24)), 0 ] | max");
    expect(JSON.stringify(allPayloads(F)['climate_mzcs_runtime_learning'])).toContain('| float(75)), 0 ] | max');
  });

  it('steering + off-peak in Celsius: band 10-35, clamp fallbacks 20/29/3, offset helper 0-5 °C', () => {
    const input = canonicalInput({ units: 'C', zones: STEERING_ZONES, features: { steering: true, off_peak_entity: 'binary_sensor.off_peak_today' } });
    const st = allPayloads(input)['climate_mzcs_steering'] as Node;
    const s = JSON.stringify(st);
    expect(s).toContain('blk_cool | float(0) >= 10 and blk_cool | float(0) <= 35');
    expect(s).toContain("| float(20) }}");
    expect(s).toContain("| float(29) }}");
    expect(s).toContain("| float(3) }}");
    expect(s).not.toContain('>= 50');
    const inv = new Map(inventoryFor(input).map((o) => [o.id, o]));
    expect(inv.get('input_number.climate_steer_min_setpoint')).toMatchObject({ spec: { min: 10, max: 27 }, meta: { seed: 20 } });
    expect(inv.get('input_number.climate_steer_max_setpoint')).toMatchObject({ spec: { min: 21, max: 35 }, meta: { seed: 29 } });
    expect(inv.get('input_number.climate_steer_max_offset')).toMatchObject({ spec: { min: 1, max: 6 }, meta: { seed: 3 } });
    // 0.7.12: the off-peak offset helper is retired on every unit system.
    expect(inv.has('input_number.climate_off_peak_offset')).toBe(false);
    // QA reviewer A, M1: the steer TARGET must follow the units too, or the
    // pilot's set_value is refused and the zone steers 3 °C warm.
    expect(inv.get('input_number.climate_zone_one_steer_target')).toMatchObject({ spec: { min: 10, max: 35, step: 1 } });
    const f = new Map(inventoryFor(canonicalInput({ zones: STEERING_ZONES, features: { steering: true } })).map((o) => [o.id, o]));
    expect(f.get('input_number.climate_zone_one_steer_target')).toMatchObject({ spec: { min: 50, max: 95, step: 1 } });
  });

  it('the executor writes the outdoor sensor in °C and the expected-runtime fallback at 24', async () => {
    const flows = await captureFlows(canonicalInput({ units: 'C', weather_entity: 'weather.forecast_home' }));
    expect(flows['sensor.climate_outdoor_temp']!.fields.unit_of_measurement).toBe('°C');
    expect(String(flows['sensor.climate_zone_one_expected_runtime']!.fields.state)).toContain('| float(24)), 0 ] | max');
    const f = await captureFlows(canonicalInput({ weather_entity: 'weather.forecast_home' }));
    expect(f['sensor.climate_outdoor_temp']!.fields.unit_of_measurement).toBe('°F');
  });

  it('both Celsius variants are in the matrix', () => {
    expect(VARIANTS.map((v) => v.name)).toEqual(expect.arrayContaining(['celsius', 'celsius-steering-off-peak']));
  });
});

describe('item 51: non-Nest fan timers', () => {
  it('a Fahrenheit install is unaffected by units, but every fan automation now branches on the listed fan modes', () => {
    const fan = allPayloads(canonicalInput())['climate_mzcs_fan_timer_zone_two'] as Node;
    const modes = walk(fan).filter((n) => n.data && (n.data as Node).fan_mode).map((n) => (n.data as Node).fan_mode);
    expect(modes).toEqual(['off', 'auto']);
    const conds = walk(fan).filter((n) => typeof n.value_template === 'string').map((n) => n.value_template);
    expect(conds).toEqual([
      "{{ 'off' in (state_attr('climate.zone_two', 'fan_modes') or []) }}",
      "{{ 'auto' in (state_attr('climate.zone_two', 'fan_modes') or []) }}",
    ]);
  });
});

describe('item 51: next-block sensor ignores a sibling season keyed <x>_<season>', () => {
  it('emits the reject list from the configured keys', async () => {
    const flows = await captureFlows(
      canonicalInput({
        seasons: [
          { key: 'summer', name: 'Summer', default_mode: 'cool' },
          { key: 'late_summer', name: 'Late Summer', default_mode: 'cool' },
        ],
      }),
    );
    const state = String(flows['sensor.climate_next_block']!.fields.state);
    expect(state).toContain("{% set others = ['summer', 'late_summer'] | reject('eq', season) | select('search', '_' ~ season ~ '$') | list %}");
    expect(state).toContain("rejectattr('entity_id', 'search', '_(' ~ (others | join('|')) ~ ')$')");
    // the holiday twins are still excluded by the `$` anchor after the season
    expect(state).toContain("'^schedule\\.climate_[a-z0-9_]+_' ~ season ~ '$'");
  });
});

describe('item 51: a re-created kill switch is switched OFF at creation (restore_state)', () => {
  it('the executor calls input_boolean.turn_off right after creating a zone switch, and only then', async () => {
    const calls: Array<{ domain: string; service: string; data?: Record<string, unknown> }> = [];
    const hass: HassLike = {
      states: {},
      callService: async (domain, service, data) => {
        calls.push({ domain, service, data });
        return undefined;
      },
      callWS: async (msg) => {
        const t = String(msg.type);
        if (t.endsWith('/create')) return { id: String(msg.name) };
        if (t === 'config/entity_registry/get_entries') return {};
        return {};
      },
      callApi: async () => {
        throw { status_code: 404 };
      },
    };
    const input = canonicalInput({ zones: [{ entity: 'climate.zone_one', name: 'Zone One' }] });
    const res = await executePlan(
      hass,
      {
        create: [
          { op: 'create', id: 'input_boolean.climate_zone_one_enabled', kind: 'helper', spec: { name: 'Climate Zone One enabled' } },
          { op: 'create', id: 'input_text.climate_zone_one_applied_block', kind: 'helper', spec: { name: 'Climate Zone One applied block', max: 255 } },
        ],
        adopt: [],
        update: [],
        delete: [],
        noop: [],
      },
      execContextFor(input, () => {}),
    );
    expect(res.created).toBe(2);
    const offs = calls.filter((c) => c.domain === 'input_boolean');
    expect(offs).toEqual([{ domain: 'input_boolean', service: 'turn_off', data: { entity_id: 'input_boolean.climate_zone_one_enabled' } }]);
  });
});
