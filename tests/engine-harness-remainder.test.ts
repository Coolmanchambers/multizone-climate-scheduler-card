import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { canonicalInput, allPayloads, allGeneratedPayloads, VARIANTS, zoneRefs } from './fixtures/canonical-config';
import { captureFlows } from './fixtures/executor-flows';
import { zoneEntityId, globalEntityId } from '../src/lib/naming';
import { buildDesired, plan, applyPlan, actionable, type ProvisionInput } from '../src/lib/provisioning';
import { contentHash, parseSignature } from '../src/lib/automation-payloads';
import { fetchExisting } from '../src/registry-read';
import { executePlan, execContextFor } from '../src/provision-exec';
import type { HassLike } from '../src/ha-types';

/** Engine v2 nightly write and model read, pinned exactly (mirrors src/lib/runtime-model.ts). */
const LEARNING_WRITE_VALUE =
  "{% set raw = states(repeat.item.model) %}{% set m = (raw | from_json(default={})) if raw[:1] == '{' else {} %}{% set season = states('input_select.climate_season') %}{% set reset = m.get('s', '') != '' and m.get('s', '') != season %}{% set y = states(repeat.item.runtime) | float(-1) %}{% set t = ((t_raw | float) - 75) / 10 %}{% set w = 0 if reset else (m.get('w', 0) | float(0)) %}{% set st = 0 if reset else (m.get('st', 0) | float(0)) %}{% set sy = 0 if reset else (m.get('sy', 0) | float(0)) %}{% set stt = 0 if reset else (m.get('stt', 0) | float(0)) %}{% set sty = 0 if reset else (m.get('sty', 0) | float(0)) %}{% set n = 0 if reset else (m.get('n', 0) | int(0)) %}{% set sc = 0 if reset else (m.get('sc', 0) | float(0)) %}{% set ch = 0 if reset else (m.get('ch', 0) | float(0)) %}{% set cl = 0 if reset else (m.get('cl', 0) | float(0)) %}{% set has_exp = w > 0 %}{% set m1 = (st / w) if w > 0 else 0 %}{% set my = (sy / w) if w > 0 else 0 %}{% set c11 = stt - w * m1 * m1 + 0.25 %}{% set kt = (sty - w * m1 * my) / c11 %}{% set a = my - kt * m1 %}{% set exp = (a + kt * t) if has_exp else 0 %}{% set off = y < 0.25 %}{% set trusted = has_exp and n >= 10 and sc > 0 %}{% set resid = (y - exp) if has_exp else 0 %}{% set h = (1 / w + ((t - m1) ** 2) / c11) if has_exp else 0 %}{% set z = (resid / (sc * ((1 + h) ** 0.5))) if trusted else 0 %}{% set ec = ([ [resid, 3 * sc] | min, -3 * sc ] | max) if trusted else resid %}{% set y_used = (exp + ec) if trusted else y %}{% set sc_new = ([0.25, 0.9 * sc + 0.1 * 1.2533 * (ec | abs)] | max) if trusted else (([0.25, 1.2533 * (resid | abs)] | max) if (has_exp and n <= 1) else (([0.25, 0.9 * sc + 0.1 * 1.2533 * (resid | abs)] | max) if has_exp else sc)) %}{% set in_range = (n < 5) or (not has_exp) or (((t - m1) | abs) <= 2 * ((c11 / w) ** 0.5)) %}{% set ch_new = ([0, ch + z - 0.5] | max) if (trusted and in_range and n >= 21) else ch %}{% set cl_new = ([0, cl - z - 0.5] | max) if (trusted and in_range and n >= 21) else cl %}{% set spike = trusted and in_range and z > 3.5 and y > exp * (1 + margin / 100) %}{% set drift_up = trusted and in_range and n >= 21 and ch_new > 5 %}{% set drift_down = trusted and in_range and n >= 21 and (not ch_new > 5) and cl_new > 5 %}{% set alert = 'spike' if spike else ('drift_up' if drift_up else ('drift_down' if drift_down else '')) %}{{ dict(v=1, w=((w if off else lam * w + 1) | round(4)), st=((st if off else lam * st + t) | round(4)), sy=((sy if off else lam * sy + y_used) | round(4)), stt=((stt if off else lam * stt + t * t) | round(4)), sty=((sty if off else lam * sty + t * y_used) | round(4)), n=(n if off else n + 1), sc=((sc if off else sc_new) | round(4)), ch=((ch if off else (0 if drift_up else ch_new)) | round(4)), cl=((cl if off else (0 if drift_down else cl_new)) | round(4)), d=today, y=(y | round(4)), e=(exp | round(4)), z=((0 if off else z) | round(4)), a=(\"\" if off else alert), s=season) | to_json }}";
// (the model read lives inside the write template since the single-template close)
const LEARNING_MODEL_READ_UNUSED = "{% set raw = states(repeat.item.model) %}{{ (raw | from_json) if raw[:1] == '{' else {} }}";

/**
 * Backlog item 38, the REMAINDER of the round-3 repair list. The structural
 * half (exact gates + ordered call lists across the matrix) shipped in 0.7.3;
 * this file adds the instances the adversarial rounds walked past:
 *
 *   - `repeat.for_each` CONTENTS (the rows were never asserted - a row pointing
 *     a zone's marker at another zone's helper passed everything);
 *   - every `choose` branch ORDER, in every automation (only the engine's apply
 *     step was pinned; the steering pilot's is first-match too);
 *   - every service call's DATA (the ordered call list pins action + target,
 *     not what is sent - `fan_mode: 'on'` was caught only in the fan family);
 *   - executor Jinja goldens (sensor bodies are creation-only and unsigned);
 *   - the two-zone variant (matrix row, its goldens and pins live beside the
 *     others);
 *   - the differ-acts-on-a-stale-signature seam, end to end through the REAL
 *     fetchExisting -> plan -> executePlan;
 *   - the labels fail-safe (an unreadable registry can only adopt, never
 *     delete).
 *
 * Every expectation here is DERIVED from the config through the naming
 * contract, or typed as a literal from a human read of the generator - never
 * read back from the generator under test. Regenerable goldens are the other
 * half of the net; these are the anchors `npm run goldens` cannot move.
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

function actionOf(node: Node): string | undefined {
  const a = node.action ?? node.service;
  return typeof a === 'string' ? a : undefined;
}

function golden(name: string): unknown {
  return JSON.parse(readFileSync(new URL(`./engine-golden/${name}`, import.meta.url), 'utf8'));
}

const ROWS: Array<{ name: string; overrides: Record<string, unknown> }> = [
  { name: 'default', overrides: {} },
  ...VARIANTS.map((v) => ({ name: v.name, overrides: v.overrides as Record<string, unknown> })),
];

const inputOf = (r: { overrides: Record<string, unknown> }): ProvisionInput =>
  canonicalInput(r.overrides as Parameters<typeof canonicalInput>[0]);

const presetOf = (input: ProvisionInput): string | null => {
  const v = input.features.eco_preset;
  if (v === false) return null;
  return typeof v === 'string' && v.trim() ? v.trim().replace(/['"\\]/g, '') : 'eco';
};

// ---------------------------------------------------------------------------
// S0a: repeat.for_each rows, exact, per automation, per variant
// ---------------------------------------------------------------------------
describe('item 38: every repeat.for_each carries EXACTLY the rows the naming contract implies', () => {
  for (const r of ROWS) {
    const input = inputOf(r);
    const p = input.prefix;
    const payloads = allPayloads(input) as Record<string, Node>;
    const refs = zoneRefs(input);

    const forEachOf = (uid: string): unknown[][] =>
      walk(payloads[uid]!)
        .filter((n) => n.repeat && Array.isArray((n.repeat as Node).for_each))
        .map((n) => (n.repeat as Node).for_each as unknown[]);

    it(`${r.name}: the engine loops over every configured zone with its own marker, switch and thermostat`, () => {
      const rows = forEachOf(`${p}_mzcs_engine`);
      expect(rows).toHaveLength(1);
      expect(rows[0]).toEqual(
        refs.map((z) => ({
          zone: z.slug,
          climate: z.climate,
          marker: zoneEntityId('applied_block_marker', p, z.slug),
          enabled: zoneEntityId('zone_enabled', p, z.slug),
          // Item 63: off-peak installs carry the zone's holiday-source select.
          ...(input.features.off_peak_entity ? { holiday_source: zoneEntityId('holiday_source', p, z.slug) } : {}),
          ...(input.features.steering ? { override_timer: zoneEntityId('room_override_timer', p, z.slug) } : {}),
          // Item 44: only a zone WITH a guard carries the key.
          ...(z.guard ? { guard: z.guard } : {}),
        })),
      );
    });

    it(`${r.name}: learning scores each zone's OWN runtime and writes its OWN model`, () => {
      const rows = forEachOf(`${p}_mzcs_runtime_learning`);
      expect(rows).toHaveLength(1);
      expect(rows[0]).toEqual(
        refs.map((z) => ({
          name: z.name,
          model: zoneEntityId('runtime_model', p, z.slug),
          runtime: zoneEntityId('runtime_today', p, z.slug),
        })),
      );
    });

    if (input.features.anomaly_alerts) {
      it(`${r.name}: the alert reads each zone's OWN model for its verdict`, () => {
        const rows = forEachOf(`${p}_mzcs_runtime_alert`);
        expect(rows).toHaveLength(1);
        expect(rows[0]).toEqual(
          refs.map((z) => ({
            name: z.name,
            slug: z.slug,
            model: zoneEntityId('runtime_model', p, z.slug),
          })),
        );
      });
    }

    if (input.features.steering) {
      it(`${r.name}: steering loops ONLY over zones with room sensors, with per-zone maps`, () => {
        const rows = forEachOf(`${p}_mzcs_steering`);
        expect(rows).toHaveLength(1);
        const steerable = refs.filter((z) => (z.rooms ?? []).length > 0);
        expect(steerable.length).toBeGreaterThan(0);
        expect(steerable.length).toBeLessThan(refs.length); // the fixture keeps one zone sensorless
        expect(rows[0]).toEqual(
          steerable.map((z) => ({
            zone: z.slug,
            climate: z.climate,
            timer: zoneEntityId('room_override_timer', p, z.slug),
            select: zoneEntityId('target_room_select', p, z.slug),
            target: zoneEntityId('steer_target', p, z.slug),
            enabled: zoneEntityId('zone_enabled', p, z.slug),
            sensor_schedule: zoneEntityId('sensor_schedule', p, z.slug),
            ...(input.features.off_peak_entity ? { holiday_source: zoneEntityId('holiday_source', p, z.slug) } : {}),
            rooms: Object.fromEntries(z.rooms!.map((x) => [x.label, x.entity])),
            labels: Object.fromEntries(z.rooms!.map((x) => [x.entity, x.label])),
            seens: Object.fromEntries(z.rooms!.filter((x) => x.seen).map((x) => [x.entity, x.seen])),
          })),
        );
      });
    }

    it(`${r.name}: no other automation loops at all`, () => {
      for (const uid of Object.keys(payloads)) {
        if (/_(engine|runtime_learning|runtime_alert|steering)$/.test(uid)) continue;
        expect(forEachOf(uid), uid).toEqual([]);
      }
    });
  }
});

// ---------------------------------------------------------------------------
// S0b: every `choose` in every automation, branch conditions in order
// ---------------------------------------------------------------------------
describe('item 38: every choose branch order is pinned (choose is first-match, so order IS behaviour)', () => {
  for (const r of ROWS) {
    const input = inputOf(r);
    const p = input.prefix;
    const payloads = allPayloads(input) as Record<string, Node>;
    const preset = presetOf(input);
    const presetClause = preset === null ? '' : ` and state_attr(repeat.item.climate, 'preset_mode') != '${preset}'`;
    // Item 51: the pilot's sanity bounds are the steer_target helper's, per units.
    const band = input.units === 'C' ? { lo: 10, hi: 35 } : { lo: 50, hi: 95 };

    const choosesOf = (uid: string) =>
      walk(payloads[uid]!)
        .filter((n) => Array.isArray(n.choose))
        .map((n) => ({
          conditions: (n.choose as Node[]).map((c) =>
            (c.conditions as Node[]).map((x) => String(x.value_template)),
          ),
          default: n.default,
        }));

    it(`${r.name}: the engine has exactly one choose - heat_cool, then off, then single target`, () => {
      expect(choosesOf(`${p}_mzcs_engine`)).toEqual([
        {
          conditions: [["{{ blk_mode == 'heat_cool' }}"], ["{{ blk_mode == 'off' }}"], ['{{ blk_cool is not none or blk_heat is not none }}']],
          default: [],
        },
      ]);
    });

    if (input.features.steering) {
      it(`${r.name}: steering's three chooses - revert-vs-steer, the daypart pilot, the kill-switch cancel`, () => {
        const chooses = choosesOf(`${p}_mzcs_steering`);
        expect(chooses).toHaveLength(3);
        expect(chooses[0]!.conditions).toEqual([["{{ trigger.platform == 'event' }}"]]);
        expect(Array.isArray(chooses[0]!.default) && (chooses[0]!.default as unknown[]).length).toBe(2);
        expect(chooses[1]).toEqual({
          conditions: [
            [
              `{{ dp_label is not none and is_state(repeat.item.timer, 'idle') and is_state(repeat.item.enabled, 'on') and blk_mode == 'cool' and blk_cool is not none and blk_cool | float(0) >= ${band.lo} and blk_cool | float(0) <= ${band.hi} and dp_fresh${presetClause} }}`,
            ],
          ],
          default: [],
        });
        expect(chooses[2]).toEqual({
          conditions: [["{{ is_state(repeat.item.timer, 'active') and not is_state(repeat.item.enabled, 'on') }}"]],
          default: [],
        });
      });
    }

    if (input.features.fan_timer) {
      it(`${r.name}: each fan automation's single choose is [off listed, auto listed], default empty (item 51)`, () => {
        for (const z of zoneRefs(input)) {
          expect(choosesOf(`${p}_mzcs_fan_timer_${z.slug}`), z.slug).toEqual([
            {
              conditions: [
                [`{{ 'off' in (state_attr('${z.climate}', 'fan_modes') or []) }}`],
                [`{{ 'auto' in (state_attr('${z.climate}', 'fan_modes') or []) }}`],
              ],
              default: [],
            },
          ]);
        }
      });
    }

    it(`${r.name}: no other automation branches`, () => {
      for (const uid of Object.keys(payloads)) {
        if (/_(engine|steering|fan_timer_[a-z0-9_]+)$/.test(uid)) continue;
        expect(choosesOf(uid), uid).toEqual([]);
      }
    });
  }
});

// ---------------------------------------------------------------------------
// S0c: every service call's DATA, exact, in document order
// ---------------------------------------------------------------------------
describe('item 38: every service call sends EXACTLY its expected data, in order', () => {
  for (const r of ROWS) {
    const input = inputOf(r);
    const p = input.prefix;
    const payloads = allPayloads(input) as Record<string, Node>;
    const offPeak = Boolean(input.features.off_peak_entity);

    const callsOf = (uid: string) =>
      walk(payloads[uid]!)
        .filter((n) => actionOf(n))
        .map((n) => ({ action: actionOf(n), target: n.target, data: n.data }));

    it(`${r.name}: the engine's writes`, () => {
      expect(callsOf(`${p}_mzcs_engine`)).toEqual([
        {
          action: 'climate.set_temperature',
          target: { entity_id: '{{ repeat.item.climate }}' },
          // 0.7.12: the block's own values on EVERY install (the off-peak
          // offset and its app_* expressions are retired).
          data: { target_temp_high: '{{ blk_cool }}', target_temp_low: '{{ blk_heat }}', hvac_mode: 'heat_cool' },
        },
        { action: 'climate.set_hvac_mode', target: { entity_id: '{{ repeat.item.climate }}' }, data: { hvac_mode: 'off' } },
        // Item 62: mode first (when it differs), then the temperature ALONE.
        { action: 'climate.set_hvac_mode', target: { entity_id: '{{ repeat.item.climate }}' }, data: { hvac_mode: '{{ blk_mode }}' } },
        {
          action: 'climate.set_temperature',
          target: { entity_id: '{{ repeat.item.climate }}' },
          data: {
            temperature: "{{ blk_heat if blk_mode == 'heat' else (blk_cool if blk_cool is not none else blk_heat) }}",
          },
        },
        { action: 'input_text.set_value', target: { entity_id: '{{ repeat.item.marker }}' }, data: { value: '{{ mark }}' } },
      ]);
    });

    it(`${r.name}: the marker step is exactly the reviewed expression, and an off-peak install adds only the resolution step`, () => {
      const step = walk(payloads[`${p}_mzcs_engine`]!).find((n) => (n.variables as Node | undefined)?.mark)!;
      // 0.7.12: the same marker on EVERY install - no |op suffix, no adj.
      expect(step.variables).toEqual({ mark: "{{ season ~ '|' ~ blk ~ '|' ~ blk_mode ~ '|' ~ blk_cool ~ '|' ~ blk_heat }}" });
      const resolve = walk(payloads[`${p}_mzcs_engine`]!).find((n) => n.alias === "Resolve today's schedule (off-peak holiday source)");
      if (!offPeak) {
        expect(resolve).toBeUndefined();
        return;
      }
      const entity = String(input.features.off_peak_entity);
      const paused = globalEntityId('off_peak_paused_on', p);
      // Item 63: the day gate lives in the shared resolution step (pinned in
      // holiday.test.ts).
      expect((resolve!.variables as Node).op_day).toBe(
        `{{ is_state('${entity}', 'on') and ((states('${paused}') | as_datetime) is none or (states('${paused}') | as_datetime | as_local).date() != now().date()) }}`,
      );
    });

    it(`${r.name}: the watchdog and the alert only notify, with the reviewed text`, () => {
      expect(callsOf(`${p}_mzcs_watchdog`)).toEqual([
        {
          action: 'persistent_notification.create',
          target: undefined,
          data: {
            title: 'Climate schedule engine is down',
            message:
              'The Climate: schedule engine automation is off or unavailable. Zone schedules are not being applied - your thermostats hold their last setpoints (their own app schedules still work).',
          },
        },
      ]);
      if (input.features.anomaly_alerts) {
        expect(callsOf(`${p}_mzcs_runtime_alert`)).toEqual([
          {
            action: 'persistent_notification.create',
            target: undefined,
            data: {
              notification_id: `${p}_runtime_{{ repeat.item.slug }}`,
              title: "{{ 'HVAC running high' if verdict == 'spike' else ('HVAC runtime drifting up' if verdict == 'drift_up' else 'HVAC runtime dropped') }}",
              message:
                "{% set raw = states(repeat.item.model) %}{% set m = (raw | from_json(default={})) if raw[:1] == '{' else {} %}{% set ran_h = m.get('y', 0) | float(0) %}{% set exp_h = m.get('e', 0) | float(0) %}{% set miss_h = m.get('sc', 0) | float(0) %}{% if verdict == 'spike' %}{{ repeat.item.name }} ran {{ ran_h | round(1) }}h today vs ~{{ exp_h | round(1) }}h expected from its own history and today's weather (a typical miss is {{ miss_h | round(1) }}h). Worth a look (filters, doors, refrigerant).{% elif verdict == 'drift_up' %}{{ repeat.item.name }} has been running above what its history and the weather predict for several days in a row (today {{ ran_h | round(1) }}h vs ~{{ exp_h | round(1) }}h). Check the filter and refrigerant, and whether anything changed.{% else %}{{ repeat.item.name }} has been running well below what its history predicts for several days (today {{ ran_h | round(1) }}h vs ~{{ exp_h | round(1) }}h). If the unit is fine, its running sensor or power feed may have stopped counting.{% endif %}",
            },
          },
        ]);
      }
    });

    it(`${r.name}: learning writes the whole model blob and nothing else`, () => {
      expect(callsOf(`${p}_mzcs_runtime_learning`)).toEqual([
        {
          action: 'input_text.set_value',
          target: { entity_id: '{{ repeat.item.model }}' },
          data: { value: LEARNING_WRITE_VALUE.replace("input_select.climate_season", `input_select.${p}_season`).replace('((t_raw | float) - 75) / 10', input.units === 'C' ? '((t_raw | float) - 24) / 5' : '((t_raw | float) - 75) / 10') },
        },
      ]);
      const learn = payloads[`${p}_mzcs_runtime_learning`]!;
      const vars = walk(learn).find((n) => (n.variables as Node | undefined)?.t_raw)!;
      expect(vars.variables).toEqual({
        t_raw: `{{ states('sensor.${p}_outdoor_daily_mean') }}`,
        lam: `{{ 1 - 2 / ((states('${globalEntityId('runtime_learn_days', p)}') | float(30)) + 1) }}`,
        margin: `{{ states('${globalEntityId('runtime_alert_margin', p)}') | float(20) }}`,
        today: "{{ now().strftime('%Y-%m-%d') }}",
      });
      // The feature scaling and the model read live inside the write template (one
      // template per zone; see the generator's header comment).
      expect(String((walk(learn).find((n) => n.action === 'input_text.set_value')!.data as Node).value)).toContain(input.units === 'C' ? '((t_raw | float) - 24) / 5' : '((t_raw | float) - 75) / 10');
    });

    if (input.features.fan_timer) {
      it(`${r.name}: each fan automation turns ITS zone's fan off and nothing else`, () => {
        for (const z of zoneRefs(input)) {
          expect(callsOf(`${p}_mzcs_fan_timer_${z.slug}`), z.slug).toEqual([
            { action: 'climate.set_fan_mode', target: { entity_id: z.climate }, data: { fan_mode: 'off' } },
            { action: 'climate.set_fan_mode', target: { entity_id: z.climate }, data: { fan_mode: 'auto' } },
          ]);
        }
      });
    }

    if (input.features.steering) {
      it(`${r.name}: steering's six writes carry exactly the reviewed data`, () => {
        expect(callsOf(`${p}_mzcs_steering`)).toEqual([
          { action: 'input_text.set_value', target: { entity_id: '{{ marker }}' }, data: { value: '' } },
          { action: 'input_select.select_option', target: { entity_id: '{{ repeat.item.select }}' }, data: { option: '{{ dp_label }}' } },
          { action: 'input_number.set_value', target: { entity_id: '{{ repeat.item.target }}' }, data: { value: '{{ blk_cool | float }}' } },
          {
            action: 'timer.start',
            target: { entity_id: '{{ repeat.item.timer }}' },
            data: {
              duration:
                "{{ [ ((state_attr(repeat.item.sensor_schedule, 'next_event') - now()).total_seconds() | int) if state_attr(repeat.item.sensor_schedule, 'next_event') is not none else 1800, 300 ] | max }}",
            },
          },
          { action: 'timer.cancel', target: { entity_id: '{{ repeat.item.timer }}' }, data: undefined },
          { action: 'climate.set_temperature', target: { entity_id: '{{ repeat.item.climate }}' }, data: { temperature: '{{ commanded }}' } },
        ]);
        const cmd = walk(payloads[`${p}_mzcs_steering`]!).find((n) => (n.variables as Node | undefined)?.commanded)!;
        const fb = input.units === 'C' ? { smin: 20, smax: 29, moff: 3 } : { smin: 68, smax: 85, moff: 5 };
        expect(cmd.variables).toEqual({
          smin: `{{ states('${globalEntityId('steer_min_setpoint', p)}') | float(${fb.smin}) }}`,
          smax: `{{ states('${globalEntityId('steer_max_setpoint', p)}') | float(${fb.smax}) }}`,
          moff: `{{ states('${globalEntityId('steer_max_offset', p)}') | float(${fb.moff}) }}`,
          commanded:
            '{{ [ [ [ [ (t_thermo | float) - (t_room - t_target), (blk_cool | float) - moff ] | max, (blk_cool | float) + moff ] | min, smin ] | max, smax ] | min | round(1) }}',
        });
      });
    }
  }
});

// ---------------------------------------------------------------------------
// S0d: executor Jinja goldens - what the REAL executor feeds each sensor flow
// ---------------------------------------------------------------------------
describe('item 38: executor Jinja goldens (sensor bodies are creation-only and unsigned)', () => {
  for (const r of ROWS) {
    it(`${r.name}: the flows the executor drives match the committed golden`, async () => {
      expect(await captureFlows(inputOf(r))).toEqual(golden(`flows.${r.name}.json`));
    });
  }

  it('the default install creates exactly these flow-created sensors', async () => {
    const flows = await captureFlows(canonicalInput());
    expect(Object.keys(flows)).toEqual([
      'binary_sensor.climate_zone_one_running',
      'binary_sensor.climate_zone_three_running',
      'binary_sensor.climate_zone_two_running',
      'sensor.climate_next_block',
      'sensor.climate_zone_one_runtime_expected',
      'sensor.climate_zone_one_runtime_mirror',
      'sensor.climate_zone_one_runtime_today',
      'sensor.climate_zone_three_runtime_expected',
      'sensor.climate_zone_three_runtime_mirror',
      'sensor.climate_zone_three_runtime_today',
      'sensor.climate_zone_two_runtime_expected',
      'sensor.climate_zone_two_runtime_mirror',
      'sensor.climate_zone_two_runtime_today',
    ]);
  });

  it('the default running sensor is the hvac_action template, exactly', async () => {
    const flows = await captureFlows(canonicalInput());
    expect(flows['binary_sensor.climate_zone_one_running']).toEqual({
      handler: 'template',
      menu: 'binary_sensor',
      fields: {
        name: 'Climate Zone One running',
        state: "{{ state_attr('climate.zone_one', 'hvac_action') in ['cooling', 'heating'] }}",
        device_class: 'running',
      },
    });
  });

  it('a zone power sensor switches ONLY that zone to the power-OR-delta template (item 29 + 66), with the asymmetric sentinels', () => {
    // The exact template is pinned in running-trend.test.ts (item 66); here:
    // only the power zone changes, the sentinels stay asymmetric, and the
    // other zones keep the hvac_action template byte for byte.
    return captureFlows(canonicalInput(VARIANTS.find((x) => x.name === 'power-heuristic')!.overrides)).then((flows) => {
      const state = String(flows['binary_sensor.climate_zone_one_running']!.fields.state);
      expect(state).toContain("(states('sensor.zone_one_power') | float(0)) > (");
      expect(state).toContain("(state_attr('climate.zone_one', 'current_temperature') | float(-9999)) - (state_attr('climate.zone_one', 'temperature') | float(9999))");
      expect(state).toContain("(state_attr('climate.zone_one', 'temperature') | float(-9999)) - (state_attr('climate.zone_one', 'current_temperature') | float(9999))");
      expect(flows['binary_sensor.climate_zone_two_running']!.fields.state).toBe(
        "{{ state_attr('climate.zone_two', 'hvac_action') in ['cooling', 'heating'] }}",
      );
    });
  });

  it('the mirror mirrors runtime_today with state_class measurement; expected runtime solves the zone model (engine v2)', async () => {
    const flows = await captureFlows(canonicalInput());
    expect(flows['sensor.climate_zone_one_runtime_mirror']).toEqual({
      handler: 'template',
      menu: 'sensor',
      fields: {
        name: 'Climate Zone One runtime mirror',
        state: "{{ states('sensor.climate_zone_one_runtime_today') | float(0) }}",
        unit_of_measurement: 'h',
        state_class: 'measurement',
      },
    });
    expect(flows['sensor.climate_zone_one_expected_runtime']).toBeUndefined();
    expect(flows['sensor.climate_zone_one_runtime_expected']).toEqual({
      handler: 'template',
      menu: 'sensor',
      fields: {
        name: 'Climate Zone One expected runtime',
        state:
          "{% set raw = states('input_text.climate_zone_one_runtime_model') %}{% set m = (raw | from_json(default={})) if raw[:1] == '{' else {} %}{% set w = m.get('w', 0) | float(0) %}{% set tr = states('sensor.climate_outdoor_daily_mean') %}{% if w > 0 and is_number(tr) %}{% set t = ((tr | float) - 75) / 10 %}{% set m1 = (m.get('st', 0) | float(0)) / w %}{% set my = (m.get('sy', 0) | float(0)) / w %}{% set c11 = (m.get('stt', 0) | float(0)) - w * m1 * m1 + 0.25 %}{% set kt = ((m.get('sty', 0) | float(0)) - w * m1 * my) / c11 %}{{ ([my - kt * m1 + kt * t, 0] | max) | round(2) }}{% else %}{{ none }}{% endif %}",
        unit_of_measurement: 'h',
        state_class: 'measurement',
      },
    });
  });

  it('runtime_today is a history_stats over the running sensor, today, on-time', async () => {
    const flows = await captureFlows(canonicalInput());
    expect(flows['sensor.climate_zone_two_runtime_today']).toEqual({
      handler: 'history_stats',
      menu: null,
      fields: {
        name: 'Climate Zone Two runtime today',
        entity_id: 'binary_sensor.climate_zone_two_running',
        type: 'time',
        state: ['on'],
        start: '{{ today_at() }}',
        end: '{{ now() }}',
      },
    });
  });

  it('the next-block sensor enumerates the active season schedules by an ANCHORED id pattern', async () => {
    const flows = await captureFlows(canonicalInput());
    expect(flows['sensor.climate_next_block']!.fields).toEqual({
      name: 'Climate next block',
      // Item 51: sibling season keys that END in `_<season>` (late_summer for
      // summer) are rejected explicitly; the id list stays zone-agnostic.
      state:
        "{% set season = {'Summer': 'summer', 'Winter': 'winter'}.get(states('input_select.climate_season'), states('input_select.climate_season') | lower) %}" +
        "{% set others = ['summer', 'winter'] | reject('eq', season) | select('search', '_' ~ season ~ '$') | list %}" +
        "{% set ns = namespace(ids=states.schedule | selectattr('entity_id', 'search', '^schedule\\.climate_[a-z0-9_]+_' ~ season ~ '$') | list) %}" +
        "{% if others %}{% set ns.ids = ns.ids | rejectattr('entity_id', 'search', '_(' ~ (others | join('|')) ~ ')$') | list %}{% endif %}" +
        "{% set evs = ns.ids | map(attribute='attributes.next_event') | reject('none') | list %}" +
        "{{ evs | min if evs | count > 0 else 'unknown' }}",
    });
  });

  it('without a weather entity the outdoor pair is never created; with one, both flows carry the reviewed bodies', async () => {
    const none = await captureFlows(canonicalInput());
    expect(Object.keys(none).filter((k) => k.includes('outdoor'))).toEqual([]);
    const v = VARIANTS.find((x) => x.name === 'with-weather')!;
    const flows = await captureFlows(canonicalInput(v.overrides));
    expect(flows['sensor.climate_outdoor_temp']).toEqual({
      handler: 'template',
      menu: 'sensor',
      fields: {
        name: 'Climate outdoor temp',
        state: "{{ state_attr('weather.forecast_home', 'temperature') }}",
        unit_of_measurement: '°F',
        state_class: 'measurement',
      },
    });
    expect(flows['sensor.climate_outdoor_daily_mean']).toEqual({
      handler: 'statistics',
      menu: null,
      fields: {
        name: 'Climate outdoor daily mean',
        entity_id: 'sensor.climate_outdoor_temp',
        state_characteristic: 'mean',
        sampling_size: 500,
        max_age: { hours: 24, minutes: 0, seconds: 0 },
        keep_last_sample: false,
        percentile: 50,
        precision: 1,
      },
    });
  });

  it('a second prefix carries its prefix into every flow body (no cross-instance reads)', async () => {
    const flows = await captureFlows(canonicalInput({ prefix: 'hvac' }));
    for (const [id, f] of Object.entries(flows)) {
      const body = JSON.stringify(f.fields);
      expect(body, id).not.toContain('climate_');
      expect(id.startsWith('binary_sensor.hvac_') || id.startsWith('sensor.hvac_'), id).toBe(true);
    }
  });
});

// ---------------------------------------------------------------------------
// S0f: the differ-acts-on-a-stale-signature seam, end to end
// ---------------------------------------------------------------------------
const slug = (n: string) => n.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');

/**
 * An applied registry (same shape as registry-roundtrip's) whose stored ENGINE
 * config is whatever the test hands in, so the read side sees a real stale or
 * customized automation rather than a hand-built ExistingObject.
 */
function registryWithEngine(
  input: ProvisionInput,
  engineCfg: Record<string, unknown>,
  opts: { registryThrows?: boolean; unlabelled?: boolean; extraStates?: Record<string, { state: string; attributes: Record<string, unknown> }> } = {},
): { hass: HassLike; posted: Map<string, Record<string, unknown>>; deleted: string[] } {
  const desired = buildDesired(input);
  const payloads = allGeneratedPayloads(input);
  const states: HassLike['states'] = { ...(opts.extraStates ?? {}) };
  const lists: Record<string, Array<Record<string, unknown>>> = { timer: [], input_select: [], input_number: [], schedule: [] };
  for (const d of desired) {
    if (d.id.startsWith('automation:')) {
      const uid = d.id.slice('automation:'.length);
      const p = payloads[uid]!;
      states[`automation.${slug(String(p.alias))}`] = { state: 'on', attributes: { id: uid, friendly_name: p.alias } };
      continue;
    }
    const dot = d.id.indexOf('.');
    const domain = d.id.slice(0, dot);
    const objectId = d.id.slice(dot + 1);
    states[d.id] = {
      state: '0',
      attributes: { friendly_name: d.spec.name, ...(typeof d.spec.max === 'number' ? { max: d.spec.max } : {}) },
    };
    if (domain in lists) {
      const item: Record<string, unknown> = { id: objectId, name: d.spec.name };
      if (domain === 'input_number') {
        Object.assign(item, { min: d.spec.min, max: d.spec.max, step: d.spec.step });
        if (d.spec.unit) item.unit_of_measurement = d.spec.unit;
      }
      if (domain === 'input_select') item.options = d.spec.options;
      if (domain === 'timer') item.restore = d.spec.restore;
      lists[domain]!.push(item);
    }
  }
  const stored = new Map<string, Record<string, unknown>>();
  for (const [uid, p] of Object.entries(payloads)) stored.set(uid, p);
  stored.set(`${input.prefix}_mzcs_engine`, engineCfg);
  const posted = new Map<string, Record<string, unknown>>();
  const deleted: string[] = [];
  const hass: HassLike = {
    states,
    callService: async () => undefined,
    callWS: async (msg) => {
      const t = String(msg.type);
      if (t === 'config/entity_registry/get_entries') {
        if (opts.registryThrows) throw new Error('registry unavailable');
        const ids = (msg.entity_ids as string[]) ?? [];
        return Object.fromEntries(ids.map((id) => [id, { labels: opts.unlabelled ? [] : ['mzcs'] }]));
      }
      if (t.endsWith('/list')) return lists[t.slice(0, -'/list'.length)] ?? [];
      if (t.endsWith('/delete')) {
        deleted.push(t);
        return {};
      }
      return {};
    },
    callApi: async (method, path, data) => {
      const m = path.match(/^config\/automation\/config\/(.+)$/);
      if (m && method === 'GET' && stored.has(m[1]!)) return stored.get(m[1]!);
      if (m && method === 'POST') {
        posted.set(m[1]!, data as Record<string, unknown>);
        stored.set(m[1]!, data as Record<string, unknown>);
        return { result: 'ok' };
      }
      if (m && method === 'DELETE') {
        deleted.push(path);
        return { result: 'ok' };
      }
      throw { status_code: 404, message: 'not found' };
    },
  };
  return { hass, posted, deleted };
}

/** Re-sign a config so its embedded token matches its (changed) content. */
function resigned(cfg: Record<string, unknown>): Record<string, unknown> {
  const desc = String(cfg.description ?? '').replace(/\s*\[mzcs-sig:[0-9a-f]{8}\]/, '');
  const base = { ...cfg, description: desc };
  return { ...base, description: `${desc} [mzcs-sig:${contentHash(base)}]` };
}

describe('item 38: the differ acts on a stale signature - the seam, end to end', () => {
  const input = canonicalInput();
  const current = allGeneratedPayloads(input)['climate_mzcs_engine']!;

  it('pure differ: one stale sig plans EXACTLY one Update and nothing else', () => {
    const desired = buildDesired(input);
    const applied = applyPlan(plan(desired, []), []);
    expect(actionable(plan(desired, applied))).toEqual([]);
    const stale = applied.map((e) =>
      e.id === 'automation:climate_mzcs_engine' ? { ...e, spec: { ...e.spec, sig: '00000000' } } : e,
    );
    const p = plan(desired, stale);
    expect(p.update.map((a) => a.id)).toEqual(['automation:climate_mzcs_engine']);
    expect(p.update[0]!.from).toEqual({ ...p.update[0]!.spec, sig: '00000000' });
    expect(p.create).toEqual([]);
    expect(p.adopt).toEqual([]);
    expect(p.delete).toEqual([]);
    // The conditional outdoor pair (item 37) is never created without a
    // weather entity, so it is absent from the applied registry and is
    // neither a noop nor anything else - every other object is a noop.
    expect(p.noop).toHaveLength(desired.filter((d) => !d.conditional).length - 1);
  });

  it('a stale-but-pristine engine (older generator, untouched) is read as stale, planned as ONE Update, and regenerated to the current payload', async () => {
    // "Older generator": the content differs from today's and the token
    // matches THAT content - nobody hand-edited it.
    const older = resigned({ ...current, mode: 'single' });
    expect(parseSignature(older.description)).not.toBe(parseSignature(current.description));
    const { hass, posted } = registryWithEngine(input, older);
    const existing = await fetchExisting(hass, 'climate', input.zones.map((z) => z.slug), ['summer', 'winter']);
    const eng = existing.find((e) => e.id === 'automation:climate_mzcs_engine')!;
    expect(eng.spec.sig).toBe(parseSignature(older.description));
    expect(eng.pristine).toBe(true);
    const p = plan(buildDesired(input), existing);
    expect(actionable(p).map((a) => `${a.op} ${a.id}`)).toEqual(['update automation:climate_mzcs_engine']);
    const res = await executePlan(hass, p, execContextFor(input, () => {}));
    expect(res).toMatchObject({ updated: 1, skipped: 0, created: 0, deleted: 0, ok: true });
    expect(posted.get('climate_mzcs_engine')).toEqual(current);
    // ...and the install then settles.
    const after = await fetchExisting(hass, 'climate', input.zones.map((z) => z.slug), ['summer', 'winter']);
    expect(actionable(plan(buildDesired(input), after))).toEqual([]);
  });

  it('a stale AND customized engine is planned as an Update but KEPT by the executor - the user owns it', async () => {
    const customized = { ...current, mode: 'single' }; // token no longer matches content
    const { hass, posted } = registryWithEngine(input, customized);
    const existing = await fetchExisting(hass, 'climate', input.zones.map((z) => z.slug), ['summer', 'winter']);
    const eng = existing.find((e) => e.id === 'automation:climate_mzcs_engine')!;
    expect(eng.pristine).toBe(false);
    // The differ compares the EMBEDDED token, which is the current one here,
    // so the plan is all-noop: a hand edit alone never triggers a regenerate.
    expect(actionable(plan(buildDesired(input), existing))).toEqual([]);
    // Force the Update the way a generator change would, then prove the
    // executor still refuses to touch it.
    const forced = existing.map((e) => (e.id === eng.id ? { ...e, spec: { ...e.spec, sig: '00000000' } } : e));
    const p = plan(buildDesired(input), forced);
    expect(p.update.map((a) => a.id)).toEqual(['automation:climate_mzcs_engine']);
    const log: string[] = [];
    const res = await executePlan(hass, p, execContextFor(input, (l) => log.push(l)));
    expect(res).toMatchObject({ updated: 0, skipped: 1, ok: true });
    expect(posted.has('climate_mzcs_engine')).toBe(false);
    expect(log.some((l) => l.includes('customized since generation'))).toBe(true);
  });

  it('an unreadable engine config reports sig unknown -> Update planned -> executor keeps it', async () => {
    const { hass, posted } = registryWithEngine(input, current);
    const base = hass.callApi!;
    hass.callApi = async (method, path, data) => {
      if (path === 'config/automation/config/climate_mzcs_engine' && method === 'GET') throw new Error('boom');
      return base(method, path, data);
    };
    const existing = await fetchExisting(hass, 'climate', input.zones.map((z) => z.slug), ['summer', 'winter']);
    const eng = existing.find((e) => e.id === 'automation:climate_mzcs_engine')!;
    expect(eng.spec.sig).toBe('unknown');
    expect(eng.pristine).toBeUndefined();
    const p = plan(buildDesired(input), existing);
    expect(p.update.map((a) => a.id)).toEqual(['automation:climate_mzcs_engine']);
    const res = await executePlan(hass, p, execContextFor(input, () => {}));
    expect(res).toMatchObject({ updated: 0, skipped: 1, ok: true });
    expect(posted.has('climate_mzcs_engine')).toBe(false);
  });
});

// ---------------------------------------------------------------------------
// S0g: the labels fail-safe - an unreadable registry can only adopt, never delete
// ---------------------------------------------------------------------------
describe('item 38: labels fail-safe - management is the mzcs label, and an unreadable registry means UNMANAGED', () => {
  const input = canonicalInput();
  const current = allGeneratedPayloads(input)['climate_mzcs_engine']!;
  // An orphan zone's kill switch: the live engine remembers `zone_four`, so
  // fetchExisting claims its objects. If they read as managed they are
  // delete-eligible; the fail-safe is that they must NOT when the registry
  // cannot be read.
  const orphan = {
    'input_boolean.climate_zone_four_enabled': { state: 'on', attributes: { friendly_name: 'Climate Zone Four enabled' } },
  };
  const rememberingFour = (): Record<string, unknown> => {
    const cfg = JSON.parse(JSON.stringify(current)) as Record<string, unknown>;
    const rep = walk(cfg).find((n) => n.repeat && Array.isArray((n.repeat as Node).for_each))!;
    ((rep.repeat as Node).for_each as unknown[]).push({ zone: 'zone_four' });
    return resigned(cfg);
  };

  it('control: with a readable registry the orphan IS managed and IS planned for delete', async () => {
    const { hass } = registryWithEngine(input, rememberingFour(), { extraStates: orphan });
    const existing = await fetchExisting(hass, 'climate', input.zones.map((z) => z.slug), ['summer', 'winter']);
    expect(existing.find((e) => e.id === 'input_boolean.climate_zone_four_enabled')?.managed).toBe(true);
    const p = plan(buildDesired(input), existing);
    expect(p.delete.map((a) => a.id)).toEqual(['input_boolean.climate_zone_four_enabled']);
  });

  it('registry read throws -> every object reads UNMANAGED -> the plan adopts everything present and deletes NOTHING', async () => {
    const { hass, deleted } = registryWithEngine(input, rememberingFour(), { extraStates: orphan, registryThrows: true });
    const existing = await fetchExisting(hass, 'climate', input.zones.map((z) => z.slug), ['summer', 'winter']);
    expect(existing.length).toBeGreaterThan(0);
    for (const e of existing) expect(e.managed, e.id).toBe(false);
    const p = plan(buildDesired(input), existing);
    expect(p.delete).toEqual([]);
    expect(p.update).toEqual([]);
    expect(p.create).toEqual([]);
    // Everything desired that exists is an Adopt (label only) - nothing else.
    expect(p.adopt.map((a) => a.id).sort()).toEqual(buildDesired(input).map((d) => d.id).sort());
    const res = await executePlan(hass, p, execContextFor(input, () => {}));
    expect(res.deleted).toBe(0);
    expect(deleted).toEqual([]);
  });

  it('registry readable but the label is ABSENT -> unmanaged too (an id that merely looks like ours is never delete-eligible)', async () => {
    const { hass } = registryWithEngine(input, rememberingFour(), { extraStates: orphan, unlabelled: true });
    const existing = await fetchExisting(hass, 'climate', input.zones.map((z) => z.slug), ['summer', 'winter']);
    for (const e of existing) expect(e.managed, e.id).toBe(false);
    const p = plan(buildDesired(input), existing);
    expect(p.delete).toEqual([]);
    expect(p.adopt.length).toBe(buildDesired(input).length);
  });
});
