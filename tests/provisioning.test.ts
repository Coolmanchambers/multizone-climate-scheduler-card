import { describe, it, expect } from 'vitest';
import {
  buildDesired,
  plan,
  applyPlan,
  actionable,
  type ProvisionInput,
  type ExistingObject,
  planIdShape,
} from '../src/lib/provisioning';
import { transitionSets, type ScheduleBlock } from '../src/lib/schedule-ranges';

const cool = (time: string, name: string, temp: number): ScheduleBlock => ({
  time,
  name,
  mode: 'cool',
  cool_temp: temp,
  heat_temp: null,
});
const hc = (time: string, name: string, coolT: number, heatT: number): ScheduleBlock => ({
  time,
  name,
  mode: 'heat_cool',
  cool_temp: coolT,
  heat_temp: heatT,
});

const WD = [cool('06:00', 'Wake', 78), cool('14:00', 'Pre-cool', 76), cool('21:30', 'Sleep', 76)];
const WE = [cool('07:30', 'Wake', 78), cool('21:30', 'Sleep', 76)];
const WINTER = [hc('06:00', 'Day', 84, 66), hc('19:00', 'Evening', 78, 68)];
const heat = (time: string, name: string, temp: number): ScheduleBlock => ({
  time,
  name,
  mode: 'heat',
  cool_temp: null,
  heat_temp: temp,
});
const HEAT = [heat('06:00', 'Day', 68), heat('22:00', 'Sleep', 66)];

function baseInput(): ProvisionInput {
  // Contract v2: one seed per mode. The seasons stay in the input only to name
  // the OLD season schedules an upgrade migrates and deletes.
  const cool = { granularity: 'wdwe' as const, sets: { wd: WD, we: WE } };
  const heat_cool = { granularity: 'all' as const, sets: { all: WINTER } };
  const heatSet = { granularity: 'all' as const, sets: { all: HEAT } };
  const modes = { heat: heatSet, cool, heat_cool };
  return {
    prefix: 'climate',
    zones: [
      { slug: 'upstairs', name: 'Upstairs' },
      { slug: 'downstairs', name: 'Downstairs' },
      { slug: 'owners_office', name: "Owner's Office" },
    ],
    seasons: [
      { key: 'summer', name: 'Summer', default_mode: 'cool' },
      { key: 'winter', name: 'Winter', default_mode: 'heat_cool' },
    ],
    schedules: {
      upstairs: { ...modes },
      downstairs: { ...modes },
      owners_office: { ...modes },
    },
    features: { fan_timer: true, anomaly_alerts: true, steering: false },
  };
}

describe('buildDesired inventory (CONTRACT §5)', () => {
  it('produces the full expected inventory for 3 zones x 3 modes (contract v2)', () => {
    const d = buildDesired(baseInput());
    const byKind = (k: string) => d.filter((x) => x.kind === k).length;
    expect(byKind('helper')).toBe(18); // 3 fan timers + 3 markers + 3 enables + 3 runtime models + 5 numbers + theme (season select, season mode, confirm, dwell retired)
    expect(byKind('template_sensor')).toBe(10); // 3 running + 3 expected + 3 runtime mirrors + outdoor_temp (next_block retired)
    expect(byKind('stats_sensor')).toBe(4); // 3 runtime_today + outdoor_daily_mean
    expect(byKind('schedule')).toBe(9); // zone x heat, cool, heat_cool
    expect(byKind('automation')).toBe(7); // engine, watchdog, learning, alert, 3 fan
    expect(d).toHaveLength(48);
    expect(new Set(d.map((x) => x.id)).size).toBe(48); // no id collisions
  });

  it('number helper specs seed defaults without HA `initial` (restart-reset hazard, QA-R B1-5)', () => {
    const d = buildDesired(baseInput());
    const numbers = d.filter((x) => x.id.startsWith('input_number.') && !x.id.includes('_k'));
    expect(numbers.length).toBe(5); // cdd_base retired by engine v2; season confirm/dwell by contract v2
    for (const n of numbers) {
      expect('initial' in n.spec).toBe(false);
      // Seed lives in creation-only meta so the differ never compares it -
      // a user-tuned live value must not read as drift (extraction parity).
      expect('seed' in n.spec).toBe(false);
      expect(typeof n.meta?.seed).toBe('number');
    }
  });

  it('outdoor chain (G1) is always desired so an existing daily mean is never orphaned', () => {
    const d = buildDesired(baseInput());
    expect(d.some((x) => x.id === 'sensor.climate_outdoor_temp')).toBe(true);
    expect(d.some((x) => x.id === 'sensor.climate_outdoor_daily_mean')).toBe(true);
  });

  it('compound zone x mode id collisions are rejected (QA-R A2-8)', () => {
    const input = baseInput();
    input.zones = [
      { slug: 'up', name: 'Up' },
      { slug: 'up_heat', name: 'Up Heat' },
    ];
    input.schedules = { up: input.schedules.upstairs!, up_heat: input.schedules.upstairs! };
    // up + heat_cool and up_heat + cool both make schedule.climate_up_heat_cool
    expect(() => buildDesired(input)).toThrow(/Naming collision/);
  });

  it('kill switch: every zone gets a toggle whose spec can never flip state (CONTRACT 7c)', () => {
    const d = buildDesired(baseInput());
    const enables = d.filter((x) => x.id.startsWith('input_boolean.'));
    expect(enables.map((e) => e.id).sort()).toEqual([
      'input_boolean.climate_downstairs_enabled',
      'input_boolean.climate_owners_office_enabled',
      'input_boolean.climate_upstairs_enabled',
    ]);
    for (const e of enables) {
      // config-only spec: no state, no initial - reconfiguration cannot enable/disable
      expect(Object.keys(e.spec)).toEqual(['name']);
    }
  });

  it('kill switch: removing a zone deletes its toggle with it', () => {
    const installed = applyPlan(plan(buildDesired(baseInput()), []), []);
    const input = baseInput();
    input.zones = input.zones.filter((z) => z.slug !== 'owners_office');
    delete input.schedules.owners_office;
    const p = plan(buildDesired(input), installed);
    expect(p.delete.map((a) => a.id)).toContain('input_boolean.climate_owners_office_enabled');
  });

  it('steering feature adds its helpers AND a room automation per zone with sensors', () => {
    const input = baseInput();
    input.zones[0]!.rooms = [{ label: 'Room A', entity: 'sensor.room_a_temperature' }];
    input.features.steering = true;
    const d = buildDesired(input);
    expect(d.some((x) => x.id === 'input_select.climate_upstairs_target_room')).toBe(true);
    expect(d.some((x) => x.id === 'schedule.climate_upstairs_sensor_schedule')).toBe(true);
    expect(d.some((x) => x.id === 'input_text.climate_upstairs_room_state')).toBe(true);
    expect(d.some((x) => x.id === 'input_text.climate_upstairs_room_hold')).toBe(true);
    expect(d.filter((x) => x.id.startsWith('automation:climate_mzcs_room_'))).toHaveLength(1);
    // The A2-5 rule still holds in its real form: desiring an automation
    // requires a generator that signs it. One exists now, so it is desired -
    // WITH a real signature, never the revision fallback.
    const auto = d.find((x) => x.id === 'automation:climate_mzcs_room_upstairs');
    expect(auto).toBeDefined();
    expect(String((auto!.spec as Record<string, unknown>).sig)).toMatch(/^[0-9a-f]{8}$/);
  });

  it('steering stays out of the desired set when the feature is off (A2-5, the half that protects everyone)', () => {
    expect(buildDesired(baseInput()).some((x) => x.id.startsWith('automation:climate_mzcs_room_'))).toBe(false);
  });

  it('recommender deferred; learning automation always present', () => {
    const d = buildDesired(baseInput());
    expect(d.some((x) => x.id === 'automation:climate_mzcs_season_recommender')).toBe(false);
    expect(d.some((x) => x.id === 'automation:climate_mzcs_runtime_learning')).toBe(true);
    // Engine v2: the per-zone model blob replaces the k helper.
    expect(d.some((x) => x.id === 'input_text.climate_upstairs_runtime_model')).toBe(true);
    expect(d.some((x) => x.id === 'input_number.climate_upstairs_k')).toBe(false);
  });
});

describe('plan + idempotence', () => {
  it('fresh install = all creates; apply → replan = zero actionable', () => {
    const desired = buildDesired(baseInput());
    const p1 = plan(desired, []);
    // 48 desired minus the conditional outdoor pair (item 37): the canonical
    // fixture has no weather entity, so a fresh weather-less install creates
    // 48 and SETTLES - it no longer plans the 2 Creates the executor would
    // only skip.
    expect(p1.create).toHaveLength(46);
    expect(actionable(plan(desired, applyPlan(p1, [])))).toHaveLength(0);
  });

  it('adopts pre-existing unmanaged objects (running sensors from another session)', () => {
    const desired = buildDesired(baseInput());
    const existing: ExistingObject[] = [
      {
        id: 'binary_sensor.climate_upstairs_running',
        kind: 'template_sensor',
        spec: { name: 'whatever the user named it', source: 'hvac_action' },
        managed: false,
      },
    ];
    const p = plan(desired, existing);
    expect(p.adopt.map((a) => a.id)).toEqual(['binary_sensor.climate_upstairs_running']);
    expect(p.create).toHaveLength(45);
    // Adopt labels only (executor parity): the divergent display name shows
    // as exactly one rename Update on the next plan, and converges after it.
    const p2 = plan(desired, applyPlan(p, existing));
    expect(p2.update.map((a) => a.id)).toEqual(['binary_sensor.climate_upstairs_running']);
    expect(actionable(plan(desired, applyPlan(p2, applyPlan(p, existing))))).toHaveLength(0);
  });

  it('a zone with `modes: [heat_cool]` deletes exactly its other two mode schedules', () => {
    const full = buildDesired(baseInput());
    const installed = applyPlan(plan(full, []), []);
    const input = baseInput();
    input.zones[2] = { ...input.zones[2]!, modes: ['heat_cool'] };
    const p = plan(buildDesired(input), installed);
    expect(p.delete.map((a) => a.id).sort()).toEqual([
      'schedule.climate_owners_office_cool',
      'schedule.climate_owners_office_heat',
    ]);
    // the engine's per-zone `modes` list moves its signature, nothing else
    expect(p.update.map((a) => a.id)).toEqual(['automation:climate_mzcs_engine']);
    expect(p.create).toHaveLength(0);
  });

  it('a zone with `modes: []` keeps its zone objects and desires no schedule', () => {
    const input = baseInput();
    input.zones[2] = { ...input.zones[2]!, modes: [] };
    delete input.schedules.owners_office;
    const d = buildDesired(input);
    expect(d.filter((x) => x.id.startsWith('schedule.climate_owners_office'))).toEqual([]);
    expect(d.some((x) => x.id === 'input_boolean.climate_owners_office_enabled')).toBe(true);
    expect(d.filter((x) => x.kind === 'schedule')).toHaveLength(6);
  });

  it('unmanaged foreign entities are never deleted', () => {
    const desired = buildDesired(baseInput());
    const existing: ExistingObject[] = [
      { id: 'timer.sprinkler_zone_1', kind: 'helper', spec: {}, managed: false },
    ];
    const p = plan(desired, existing);
    expect(p.delete).toHaveLength(0);
  });
});

describe('schedule blocks are creation seeds, never reprovisioned (extraction parity)', () => {
  it('week payloads ride on create meta; wizard block edits never replan an installed schedule', () => {
    const d = buildDesired(baseInput());
    const schedCreates = plan(d, []).create.filter((a) => a.kind === 'schedule');
    expect(schedCreates.length).toBeGreaterThan(0);
    for (const a of schedCreates) {
      expect(a.meta?.week).toBeDefined();
      expect('week' in a.spec).toBe(false);
    }
    const installed = applyPlan(plan(d, []), []);
    const input = baseInput();
    for (const z of Object.keys(input.schedules)) {
      const c = input.schedules[z]!.cool!;
      input.schedules[z]!.cool = {
        granularity: 'days',
        sets: transitionSets('wdwe', 'days', c.sets),
      };
    }
    // Diverge a day too: live schedule BLOCKS are owned by the card's schedule
    // editor after provisioning, so even a changed wizard week must not plan an
    // Update (an Apply re-run would otherwise stomp the user's live edits).
    input.schedules.upstairs!.cool!.sets.saturday = [cool('09:00', 'Lazy', 79)];
    const p2 = plan(buildDesired(input), installed);
    expect(p2.create).toHaveLength(0);
    expect(p2.delete).toHaveLength(0);
    expect(p2.update).toHaveLength(0);
  });
});

describe('extraction parity contract (every compared spec key is registry-readable)', () => {
  // fetchExisting() can only read these keys back per domain/kind. Any desired
  // spec key OUTSIDE this set can never compare equal against a live snapshot
  // and makes the plan non-converging (the S13 Update-28 asymmetry). Creation
  // payloads that are not readable back (seed, week, template types) belong in
  // meta, never spec.
  const READABLE: Array<{ match: (id: string, kind: string) => boolean; keys: string[] }> = [
    { match: (id) => id.startsWith('input_number.'), keys: ['name', 'min', 'max', 'step', 'unit'] },
    { match: (id) => id.startsWith('input_select.'), keys: ['name', 'options'] },
    { match: (id) => id.startsWith('timer.'), keys: ['name', 'restore'] },
    { match: (id) => id.startsWith('schedule.'), keys: ['name'] },
    { match: (id) => id.startsWith('automation:'), keys: ['alias', 'sig'] },
    // input_text: name + max (backlog 55 - `max` is a state attribute on every input_text)
    { match: (id) => id.startsWith('input_text.'), keys: ['name', 'max'] },
    { match: () => true, keys: ['name'] }, // sensors, input_boolean: friendly_name only
  ];
  it('all desired specs (steering on) stay within the readable key sets', () => {
    const input = baseInput();
    input.features.steering = true;
    for (const d of buildDesired(input)) {
      const allowed = READABLE.find((r) => r.match(d.id, d.kind))!.keys;
      for (const k of Object.keys(d.spec)) {
        expect(allowed, `${d.id} spec key "${k}" is not registry-readable - move it to meta`).toContain(k);
      }
    }
  });
});

describe('conditional outdoor pair (item 37): weather-less installs settle', () => {
  const OUTDOOR = ['sensor.climate_outdoor_temp', 'sensor.climate_outdoor_daily_mean'];

  it('weather-less: the outdoor pair is desired but never planned as a Create', () => {
    const d = buildDesired(baseInput());
    const pair = d.filter((o) => OUTDOOR.includes(o.id));
    expect(pair.map((o) => o.conditional)).toEqual([true, true]);
    const p = plan(d, []);
    expect(p.create.map((a) => a.id)).not.toContain(OUTDOOR[0]);
    expect(p.create.map((a) => a.id)).not.toContain(OUTDOOR[1]);
    // and the install SETTLES: replan after apply has zero actionable
    expect(actionable(plan(d, applyPlan(p, [])))).toHaveLength(0);
  });

  it('with a weather entity the pair is unconditional and created', () => {
    const d = buildDesired({ ...baseInput(), weather_entity: 'weather.forecast_home' });
    const pair = d.filter((o) => OUTDOOR.includes(o.id));
    expect(pair.every((o) => !o.conditional)).toBe(true);
    const p = plan(d, []);
    expect(p.create.map((a) => a.id)).toEqual(expect.arrayContaining(OUTDOOR));
  });

  it('removing the weather entity NEVER deletes an already-provisioned pair, and still compares it', () => {
    // provision WITH weather, then replan WITHOUT it
    const withWeather = plan(buildDesired({ ...baseInput(), weather_entity: 'weather.forecast_home' }), []);
    const registry = applyPlan(withWeather, []);
    const without = plan(buildDesired(baseInput()), registry);
    expect(without.delete).toHaveLength(0);
    expect(without.noop.map((a) => a.id)).toEqual(expect.arrayContaining(OUTDOOR));
    // a renamed pair still shows as an Update - conditional means create-skip, not compare-skip
    const renamed = registry.map((e) =>
      e.id === OUTDOOR[0] ? { ...e, spec: { ...e.spec, name: 'user renamed it' } } : e,
    );
    const p2 = plan(buildDesired(baseInput()), renamed);
    expect(p2.update.map((a) => a.id)).toContain(OUTDOOR[0]);
  });
});

/**
 * 0.7.7 fresh review: message-only guards for configs that could NEVER have
 * provisioned (the executor aborted on HA's id mismatch, or HA rejected the
 * duplicate select options), so refusing them readably breaks nobody (R3).
 */
describe('0.7.7 review: message-only guards for never-provisionable configs', () => {
  it('two seasons sharing a display name are refused, naming both positions', () => {
    const input: ProvisionInput = {
      ...baseInput(),
      seasons: [
        { key: 'summer', name: 'Summer', default_mode: 'cool' },
        { key: 'summer2', name: 'Summer', default_mode: 'cool' },
      ],
    };
    expect(() => buildDesired(input)).toThrow(/Seasons 1 and 2 share the display name "Summer"/);
  });

  it('duplicate season names are tolerated with zero zones (nothing is provisioned)', () => {
    const input: ProvisionInput = {
      ...baseInput(),
      zones: [],
      schedules: {},
      seasons: [
        { key: 'a', name: 'Same', default_mode: 'cool' },
        { key: 'b', name: 'Same', default_mode: 'cool' },
      ],
    };
    expect(() => buildDesired(input)).not.toThrow();
  });

  it('contract v2: a season key HA cannot keep verbatim builds no id any more, so it is harmless', () => {
    for (const key of ['late summer', 'Summer', 'summer ']) {
      const base = baseInput();
      const input: ProvisionInput = {
        ...base,
        seasons: [
          { key: 'winter', name: 'Winter', default_mode: 'heat_cool' },
          { key, name: 'Late', default_mode: 'cool' },
        ],
      };
      expect(buildDesired(input).some((o) => o.id.includes(key)), JSON.stringify(key)).toBe(false);
    }
  });

  it('a prefix with a capital is refused, naming the prefix', () => {
    const input: ProvisionInput = { ...baseInput(), prefix: 'Climate' };
    expect(() => buildDesired(input)).toThrow(/prefix "Climate"/);
  });

  it('the canonical config still builds (the guards are inert on valid input)', () => {
    expect(() => buildDesired(baseInput())).not.toThrow();
  });
});

describe('backlog 50: a managed sensor owned by a foreign integration is kept, never planned for delete', () => {
  const foreign: ExistingObject = {
    id: 'binary_sensor.climate_studio_running',
    kind: 'template_sensor',
    spec: { name: 'Climate Studio running' },
    managed: true,
    foreignEntry: true,
  };
  it('plans a kept noop (with the reason) instead of a delete', () => {
    const p = plan([], [foreign]);
    expect(p.delete).toEqual([]);
    expect(p.noop).toEqual([{ op: 'noop', id: foreign.id, kind: 'template_sensor', kept: 'foreign integration' }]);
    expect(actionable(p)).toHaveLength(0);
  });
  it('the same object without the flag is still a delete (behaviour unchanged for own sensors)', () => {
    const own = { ...foreign, foreignEntry: false };
    const unknown = { ...foreign };
    delete (unknown as Partial<ExistingObject>).foreignEntry;
    expect(plan([], [own]).delete).toHaveLength(1);
    expect(plan([], [unknown]).delete).toHaveLength(1);
  });
  it('kept rows never enter the plan id shape (the freshness gate ignores them)', () => {
    expect(planIdShape(plan([], [foreign]))).toBe(planIdShape(plan([], [])));
  });
});

describe('backlog 55: input_text helpers carry max 255 in spec; pre-0.7.7 helpers plan one Update each', () => {
  it('every input_text object buildDesired emits has max 255 and nothing else new', () => {
    const desired = buildDesired(baseInput());
    const texts = desired.filter((d) => d.id.startsWith('input_text.'));
    expect(texts.length).toBeGreaterThan(0);
    for (const t of texts) {
      expect(t.spec.max).toBe(255);
      expect(Object.keys(t.spec).sort()).toEqual(['max', 'name']);
    }
    // nothing outside input_text gained a max it did not have
    for (const d of desired) if (!d.id.startsWith('input_text.') && d.kind === 'helper' && !d.id.startsWith('input_number.')) expect(d.spec.max).toBeUndefined();
  });
  it('an existing helper at HA default 100 plans exactly one Update (to max 255); at 255 it is unchanged', () => {
    const desired = buildDesired(baseInput());
    const installed = applyPlan(plan(desired, []), []);
    const aged = installed.map((e) => (e.id.startsWith('input_text.') ? { ...e, spec: { ...e.spec, max: 100 } } : e));
    const p = plan(desired, aged);
    const texts = desired.filter((d) => d.id.startsWith('input_text.')).length;
    expect(p.update).toHaveLength(texts);
    for (const u of p.update) {
      expect(u.id.startsWith('input_text.')).toBe(true);
      expect(u.spec.max).toBe(255);
      expect(u.from.max).toBe(100);
    }
    expect(actionable(plan(desired, applyPlan(p, aged)))).toHaveLength(0);
  });
});
