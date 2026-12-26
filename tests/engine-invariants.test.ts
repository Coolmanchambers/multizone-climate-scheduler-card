import { describe, it, expect } from 'vitest';
import {
  CUSUM_H,
  CUSUM_K,
  MAD_TO_SIGMA,
  OFF_DAY_HOURS,
  RANGE_SD,
  RIDGE,
  SCALE_ALPHA,
  SCALE_FLOOR,
  WARMUP_DRIFT,
  WARMUP_SPIKE,
  Z_SPIKE,
} from '../src/lib/runtime-model';
import { canonicalInput, allPayloads, zoneRefs, inventoryFor, VARIANTS } from './fixtures/canonical-config';

/**
 * Backlog item 6, part 3: semantic invariants.
 *
 * The goldens catch ANY change; these catch the changes that would be dangerous
 * even if somebody deliberately regenerated the goldens. They assert over the
 * PARSED payload structure rather than over strings, so an intentional rewording
 * leaves them green while a lost safety gate does not.
 *
 * Everything here guards a property that was either paid for with a live
 * incident or is a stated rule in the engine-safety notes.
 */

type Node = Record<string, unknown>;

function engine(overrides = {}): Node {
  return allPayloads(canonicalInput(overrides))['climate_mzcs_engine'] as Node;
}

/**
 * The service call a node performs, under EITHER key.
 *
 * QA finding H1: every action-level assertion used to read `node.action`
 * directly. Home Assistant still accepts `service:` as the legacy alias, so a
 * step written with `service:` was invisible to all of them - a reviewer added
 * `service: 'input_boolean.turn_off'` targeting the zone enable helper, making
 * the engine switch OFF the user's kill switch on every run, and this file
 * passed 27/27. Read both keys, everywhere, always.
 */
function actionOf(node: Node): string | undefined {
  const a = node.action ?? node.service;
  return typeof a === 'string' ? a : undefined;
}

/**
 * Every entity a service call targets, under EITHER spelling.
 *
 * QA finding NEW-2: `actionOf` closed the `service:` alias but the TARGET has a
 * legacy spelling too. Home Assistant accepts `data: { entity_id: ... }` as well
 * as `target: { entity_id: ... }`, so a step written the old way was invisible
 * to a guard that read only `target.entity_id` - a reviewer used
 * `homeassistant.turn_off` with `data.entity_id` pointing at the zone kill
 * switch and the whole suite stayed green.
 */
function targetsOf(node: Node): string[] {
  const out: string[] = [];
  // Item 38 structural fix: read the TOP-LEVEL spelling too (bare
  // `entity_id:` beside the action, the oldest form core still accepts) and
  // the area/device/label selectors. A guard that reads only entity ids under
  // target/data would pass a payload that suddenly targeted a whole area.
  for (const holder of [node.target, node.data, node]) {
    const h = holder as Node | undefined;
    if (!h || typeof h !== 'object') continue;
    for (const key of ['entity_id', 'area_id', 'device_id', 'label_id'] as const) {
      const e = h[key];
      const tag = key === 'entity_id' ? '' : `${key}:`;
      if (typeof e === 'string') out.push(tag + e);
      else if (Array.isArray(e)) out.push(...e.filter((x): x is string => typeof x === 'string').map((x) => tag + x));
    }
  }
  return [...new Set(out)];
}

/** Every service call in a payload, in document order, as `action -> targets`. */
function callsOf(payload: Node): string[] {
  return walk(payload)
    .filter((n) => actionOf(n))
    .map((n) => `${actionOf(n)} -> ${targetsOf(n).join(',') || '(none)'}`);
}

/** Every node in a payload tree, so a structural search cannot miss a nesting. */
function walk(node: unknown, out: Node[] = []): Node[] {
  if (Array.isArray(node)) {
    for (const n of node) walk(n, out);
  } else if (node !== null && typeof node === 'object') {
    out.push(node as Node);
    for (const v of Object.values(node as Node)) walk(v, out);
  }
  return out;
}

/** The step in the engine's per-zone sequence carrying a given alias prefix. */
function zoneStep(payload: Node, aliasStartsWith: string): Node | undefined {
  return walk(payload).find((n) => typeof n.alias === 'string' && (n.alias as string).startsWith(aliasStartsWith));
}

/** The per-zone repeat sequence, in order. */
function zoneSequence(payload: Node): Node[] {
  const rep = walk(payload).find((n) => n.repeat && (n.repeat as Node).sequence);
  return ((rep!.repeat as Node).sequence as Node[]) ?? [];
}

describe('engine: the skip gate (invariants 1-3)', () => {
  /**
   * QA finding NEW-1, the worst hole found in any round: this gate used to be
   * asserted with four separate `toContain` substring checks. Changing the
   * FIRST `and` to `or` left every substring present, so a zone the owner had
   * switched OFF was driven again whenever block data existed - and 364 tests
   * passed.
   *
   * Substring matching cannot see boolean structure: a changed joiner, an added
   * disjunct, an inserted negation. So the gate is now pinned as an exact
   * string. It is the single most safety-critical expression the card
   * generates; if it changes at all, a human should have to say why.
   */
  // 0.7.7 review: the marker term compares the COMPOSED `mark` variable
  // (season|block|mode|cool|heat) and the gate refuses an unavailable/unknown
  // thermostat so a missed transition is retried by the tick instead of being
  // recorded as applied.
  const GATE_DEFAULT =
    "{{ is_state(repeat.item.enabled, 'on') and blk is not none and states(repeat.item.climate) not in ['unavailable', 'unknown'] and mark != states(repeat.item.marker)" +
    " and state_attr(repeat.item.climate, 'preset_mode') != 'eco' }}";

  it('is EXACTLY the expected boolean expression, joiners included', () => {
    const gate = zoneStep(engine(), 'Skip when zone disabled');
    expect(gate).toBeDefined();
    expect(gate!.condition).toBe('template');
    expect(gate!.value_template).toBe(GATE_DEFAULT);
  });

  it('joins every clause with AND - never OR', () => {
    // Spelled out separately so the failure message says what is wrong rather
    // than dumping two long strings.
    const t = String(zoneStep(engine(), 'Skip when zone disabled')!.value_template);
    expect(t).not.toMatch(/\bor\b/);
    expect(t.match(/\band\b/g) ?? []).toHaveLength(4);
    // `is not none` and the availability `not in [...]` are the only negations.
    expect(t).not.toMatch(/\bnot\b(?!\s+(none|in\b))/);
  });

  it('names a custom standby preset instead of the default, exactly', () => {
    const gate = zoneStep(engine({ features: { eco_preset: 'away' } }), 'Skip when zone disabled');
    expect(gate!.value_template).toBe(GATE_DEFAULT.replace("!= 'eco'", "!= 'away'"));
  });

  it('drops ONLY the preset clause when the stand-down is disabled', () => {
    const gate = zoneStep(engine({ features: { eco_preset: false } }), 'Skip when zone disabled');
    expect(gate!.value_template).toBe(
      "{{ is_state(repeat.item.enabled, 'on') and blk is not none and states(repeat.item.climate) not in ['unavailable', 'unknown'] and mark != states(repeat.item.marker) }}",
    );
  });

  it('strips quotes from a hand-edited preset name so the template cannot be broken', () => {
    const gate = zoneStep(engine({ features: { eco_preset: "aw'ay" } }), 'Skip when zone disabled');
    const t = String(gate!.value_template);
    expect(t).toContain("!= 'away'");
    // A stray apostrophe would terminate the Jinja string and change what the
    // condition evaluates.
    expect(t.match(/'/g)!.length % 2).toBe(0);
  });
});

describe('engine: applying a block (invariants 4-5, 7)', () => {
  const apply = () => zoneStep(engine(), "Apply the block's temperatures")!;
  const branch = (cond: string) => (apply().choose as Node[]).find((c) => JSON.stringify(c).includes(cond))!;

  it('picks the schedule from the LIVE mode, and only a mode the zone is scheduled in (contract v2)', () => {
    const seq = zoneSequence(engine());
    expect(seq[0]!.variables).toEqual({
      sm: "{{ states(repeat.item.climate) if states(repeat.item.climate) in repeat.item.modes else '' }}",
    });
    const read = zoneStep(engine(), "Read this zone's active block")!.variables as Node;
    // No live-mode schedule, or an `off` row, is no block: the gate then skips.
    expect(read.blk).toBe(
      "{{ state_attr('schedule.climate_' ~ repeat.item.zone ~ '_' ~ sm, 'block') if sm != '' and state_attr('schedule.climate_' ~ repeat.item.zone ~ '_' ~ sm, 'mode') != 'off' else none }}",
    );
  });

  it('emits BOTH setpoints for heat_cool, and never the mode', () => {
    // A dual-setpoint thermostat given only one bound silently widens or
    // narrows the other, which is a comfort and a cost problem.
    const b = branch("sm == 'heat_cool'");
    expect((b.conditions as Node[])[0]!.value_template).toBe(
      "{{ sm == 'heat_cool' and blk_cool is not none and blk_heat is not none }}",
    );
    const data = walk(b).find((n) => actionOf(n) === 'climate.set_temperature')!.data as Node;
    // QA finding H5: SWAPPING the bounds used to pass. A block of cool 85 /
    // heat 65 would then command high=65, low=85 - an inverted range.
    expect(data).toEqual({ target_temp_high: '{{ blk_cool }}', target_temp_low: '{{ blk_heat }}' });
  });

  it('writes heat_temp in heat and cool_temp in cool, temperature only (M1, item 62)', () => {
    for (const [mode, temp] of [['heat', 'blk_heat'], ['cool', 'blk_cool']] as const) {
      const b = branch(`sm == '${mode}'`);
      expect((b.conditions as Node[])[0]!.value_template).toBe(`{{ sm == '${mode}' and ${temp} is not none }}`);
      const seq = b.sequence as Node[];
      expect(seq).toHaveLength(1);
      expect(actionOf(seq[0]!)).toBe('climate.set_temperature');
      expect(seq[0]!.data).toEqual({ temperature: `{{ ${temp} }}` });
    }
  });

  it('has exactly the three mode branches, in order', () => {
    expect((apply().choose as Node[]).map((c) => (c.conditions as Node[])[0]!.value_template)).toEqual([
      "{{ sm == 'heat_cool' and blk_cool is not none and blk_heat is not none }}",
      "{{ sm == 'heat' and blk_heat is not none }}",
      "{{ sm == 'cool' and blk_cool is not none }}",
    ]);
  });

  it('continues past a failing zone instead of starving the rest of the loop', () => {
    // One offline thermostat must not stop the other zones being applied.
    expect(apply().continue_on_error).toBe(true);
  });

  it('does nothing when no branch matches, rather than guessing', () => {
    expect(apply().default).toEqual([]);
  });
});

describe('engine: ordering and triggers (invariants 6, 8, 9)', () => {
  it('records the applied-block marker AFTER the apply step, never before', () => {
    // Ordering paid for live: writing the marker first means a failed apply is
    // recorded as done, and the zone holds the wrong setpoint until the next
    // block boundary.
    const seq = zoneSequence(engine());
    const applyAt = seq.findIndex((s) => String(s.alias).startsWith("Apply the block's temperatures"));
    const markAt = seq.findIndex((s) => actionOf(s) === 'input_text.set_value'); // the Off-period step only clears it, inside its own `if`
    expect(applyAt).toBeGreaterThanOrEqual(0);
    expect(markAt).toBeGreaterThan(applyAt);
  });

  it('reads no season: the live mode replaced the season select (contract v2)', () => {
    expect(JSON.stringify(engine())).not.toContain('season');
  });

  it('fires on all five triggers, including the zone re-enable edge and a mode change', () => {
    const triggers = engine().triggers as Node[];
    const kinds = triggers.map((t) => `${t.trigger}:${t.event ?? t.minutes ?? t.to ?? ''}`);
    expect(kinds).toContain('homeassistant:start');
    expect(kinds).toContain('time_pattern:/15');
    // Re-enabling a zone must re-assert its block immediately, not at the next
    // 15-minute tick.
    expect(triggers.some((t) => t.trigger === 'state' && t.to === 'on')).toBe(true);
    // A mode change picks another schedule; `to: null` = the state, not attribute noise.
    const mode = triggers.find((t) => t.alias === 'A thermostat changed mode')!;
    expect(mode).toEqual({
      trigger: 'state',
      entity_id: zoneRefs(canonicalInput()).map((z) => z.climate),
      to: null,
      alias: 'A thermostat changed mode',
    });
    expect(triggers.filter((t) => t.trigger === 'state')).toHaveLength(3);
  });

  it('queues rather than dropping overlapping runs', () => {
    expect(engine().mode).toBe('queued');
    expect(engine().max).toBe(5);
  });
});

describe('every generated automation (invariants 10, 12, 13)', () => {
  const input = canonicalInput();
  const payloads = allPayloads(input);
  const climates = new Set(zoneRefs(input).map((z) => z.climate));

  it('never targets a hard-coded entity id outside the configured zones', () => {
    for (const [uid, p] of Object.entries(payloads)) {
      for (const node of walk(p)) {
        if (!actionOf(node)?.startsWith('climate.')) continue;
        const target = (node.target as Node)?.entity_id;
        const ok = typeof target === 'string' && (target.includes('repeat.item.') || climates.has(target));
        expect(ok, `${uid} targets ${String(target)}`).toBe(true);
      }
    }
  });

  it('NEVER writes a zone kill switch', () => {
    // Engine-safety invariant 3: the kill switch is config-only and no code
    // path may change its state. A generated automation that could flip it
    // would let the card override the user's stop button.
    for (const [uid, p] of Object.entries(payloads)) {
      for (const node of walk(p)) {
        const act = actionOf(node);
        if (!act?.startsWith('input_boolean.')) continue;
        expect.unreachable(`${uid} calls ${act} - kill switches are config-only`);
      }
      // The enable helper may only ever appear as a READ: in the repeat's
      // for_each list, or in the skip condition's template. A WRITE shows up as
      // a service call targeting it - under either action spelling AND either
      // target spelling (QA findings H1 and NEW-2: `homeassistant.turn_off`
      // with `data.entity_id` slipped past both earlier versions of this).
      for (const node of walk(p)) {
        const act = actionOf(node);
        if (!act) continue;
        for (const t of targetsOf(node)) {
          expect(
            /_enabled|repeat\.item\.enabled/.test(t),
            `${uid}: ${act} targets the zone enable helper (${t})`,
          ).toBe(false);
        }
      }
    }
  });

  it('never writes to a schedule helper - schedules belong to the editor', () => {
    for (const [uid, p] of Object.entries(payloads)) {
      for (const node of walk(p)) {
        expect(actionOf(node) ?? '', uid).not.toMatch(/^schedule\./);
      }
    }
  });

  it('the engine performs EXACTLY these calls, in this order, at these targets', () => {
    // QA finding NEW-5: assertions used `walk(...).find(...)`, which returns the
    // FIRST match. Appending a second `climate.set_temperature` with the bounds
    // swapped passed every test - and Home Assistant executes both, last write
    // wins. An exhaustive ordered list has no "first match" to hide behind.
    expect(callsOf(payloads['climate_mzcs_engine'] as Node)).toEqual([
      'input_text.set_value -> {{ repeat.item.marker }}', // cleared in an Off period
      'climate.set_temperature -> {{ repeat.item.climate }}',
      'climate.set_temperature -> {{ repeat.item.climate }}',
      'climate.set_temperature -> {{ repeat.item.climate }}',
      'input_text.set_value -> {{ repeat.item.marker }}',
    ]);
  });
});

describe('fan timer automations (invariant 11)', () => {
  it('carry no guard condition by default', () => {
    const fan = allPayloads(canonicalInput())['climate_mzcs_fan_timer_zone_one'] as Node;
    expect(fan.conditions).toEqual([]);
  });

  it('stand down while the fan-guard helper is on', () => {
    const fan = allPayloads(canonicalInput({ features: { fan_guard: 'input_boolean.hvac_fan_guard' } }))[
      'climate_mzcs_fan_timer_zone_one'
    ] as Node;
    const cond = (fan.conditions as Node[])[0]!;
    expect(cond.condition).toBe('state');
    expect(cond.entity_id).toBe('input_boolean.hvac_fan_guard');
    expect(cond.state).toBe('off');
  });

  it('fire on their own zone timer only', () => {
    const fan = allPayloads(canonicalInput())['climate_mzcs_fan_timer_zone_two'] as Node;
    const trig = (fan.triggers as Node[])[0]!;
    expect(trig.event_type).toBe('timer.finished');
    expect((trig.event_data as Node).entity_id).toBe('timer.climate_zone_two_fan');
  });

  it('run in single mode so a re-armed timer cannot stack', () => {
    expect((allPayloads(canonicalInput())['climate_mzcs_fan_timer_zone_one'] as Node).mode).toBe('single');
  });

  it('turn the fan OFF when the thermostat lists off, else AUTO, never on (item 51)', () => {
    const fan = allPayloads(canonicalInput())['climate_mzcs_fan_timer_zone_one'] as Node;
    const step = (fan.actions as Node[])[0]!;
    const branches = step.choose as Node[];
    expect(branches.map((b) => String((b.conditions as Node[])[0]!.value_template))).toEqual([
      "{{ 'off' in (state_attr('climate.zone_one', 'fan_modes') or []) }}",
      "{{ 'auto' in (state_attr('climate.zone_one', 'fan_modes') or []) }}",
    ]);
    expect(branches.map((b) => ((b.sequence as Node[])[0]!.data as Node).fan_mode)).toEqual(['off', 'auto']);
    expect(step.default).toEqual([]);
    for (const n of walk(fan)) if (n.data && (n.data as Node).fan_mode) expect((n.data as Node).fan_mode).not.toBe('on');
  });

  it('turn the fan OFF, on the right zone', () => {
    // QA finding H6: the fan tests asserted trigger, mode and guard but never
    // the action or its data, so flipping `fan_mode` to 'on' passed - the timer
    // would START the blower when it expired instead of stopping it, and run it
    // indefinitely.
    for (const [uid, slug] of [
      ['climate_mzcs_fan_timer_zone_one', 'zone_one'],
      ['climate_mzcs_fan_timer_zone_two', 'zone_two'],
      ['climate_mzcs_fan_timer_zone_three', 'zone_three'],
    ] as const) {
      const fan = allPayloads(canonicalInput())[uid] as Node;
      const call = walk(fan).find((n) => actionOf(n)?.startsWith('climate.'))!;
      expect(actionOf(call), uid).toBe('climate.set_fan_mode');
      expect((call.data as Node).fan_mode, uid).toBe('off');
      expect((call.target as Node).entity_id, uid).toBe(`climate.${slug}`);
    }
  });
});

describe('watchdog (invariant 6 support)', () => {
  // QA finding H6: the watchdog had NO invariant in this file at all. It is the
  // only thing that tells the user their schedule engine has stopped, so a
  // broken watchdog means silent failure of everything else.
  const watchdog = () => allPayloads(canonicalInput())['climate_mzcs_watchdog'] as Node;

  it('watches the engine automation itself', () => {
    const trig = (watchdog().triggers as Node[])[0]!;
    expect(trig.entity_id).toBe('automation.climate_schedule_engine');
    expect(trig.to).toEqual(['off', 'unavailable']);
  });

  it('waits 5 minutes, so a restart does not cry wolf', () => {
    // A plain reload flips the automation off and back within seconds.
    expect((watchdog().triggers as Node[])[0]!.for).toEqual({ minutes: 5 });
  });

  it('notifies rather than touching any equipment', () => {
    const calls = walk(watchdog()).map(actionOf).filter((a): a is string => !!a);
    expect(calls).toEqual(['persistent_notification.create']);
  });

  it('tells the user their thermostats still have their own schedules', () => {
    // The message has to stop someone panicking about an unheated house.
    const msg = String((walk(watchdog()).find((n) => n.data && (n.data as Node).message)!.data as Node).message);
    expect(msg).toContain('their own app schedules still work');
  });
});

describe('learning and alerting stay silent until they have data', () => {
  it('learning skips a night without an outdoor mean, a day already learned, and an unknown runtime', () => {
    const p = allPayloads(canonicalInput())['climate_mzcs_runtime_learning'] as Node;
    const steps = walk(p);
    expect(steps.find((n) => n.alias === 'Skip the night when the outdoor mean is unavailable')!.value_template).toBe('{{ is_number(t_raw) }}');
    expect(steps.find((n) => String(n.alias).startsWith('Skip a day already learned'))!.value_template).toBe(NIGHTLY_SKIP);
  });

  it('the nightly verdict gates are EXACT strings inside the one write template (engine v2)', () => {
    // Pinned exactly (item 38 lesson: substring checks on boolean templates
    // survive and->or). These decide whether a home gets a notification.
    const w = nightlyWrite(canonicalInput());
    expect(setOf(w, 'trusted')).toBe('has_exp and n >= 10 and sc > 0');
    expect(setOf(w, 'in_range')).toBe('(n < 5) or (not has_exp) or (((t - m1) | abs) <= 2 * ((c11 / w) ** 0.5))');
    expect(setOf(w, 'spike')).toBe('trusted and in_range and z > 3.5 and y > exp * (1 + margin / 100)');
    expect(setOf(w, 'drift_up')).toBe('trusted and in_range and n >= 21 and ch_new > 5');
    expect(setOf(w, 'drift_down')).toBe('trusted and in_range and n >= 21 and (not ch_new > 5) and cl_new > 5');
    expect(setOf(w, 'ch_new')).toBe('([0, ch + z - 0.5] | max) if (trusted and in_range and n >= 21) else ch');
    expect(setOf(w, 'cl_new')).toBe('([0, cl - z - 0.5] | max) if (trusted and in_range and n >= 21) else cl');
    const alert = allPayloads(canonicalInput())['climate_mzcs_runtime_alert'] as Node;
    const cond = walk(alert).find((n) => String(n.alias).startsWith('Only tonight'))!;
    expect(cond.value_template).toBe("{{ learned == today and verdict != '' }}");
  });

  it('neither one touches a thermostat', () => {
    for (const uid of ['climate_mzcs_runtime_learning', 'climate_mzcs_runtime_alert']) {
      const actions = walk(allPayloads(canonicalInput())[uid] as Node)
        .map(actionOf)
        .filter((a): a is string => !!a);
      expect(actions.filter((a) => a.startsWith('climate.')), uid).toEqual([]);
    }
  });
});

describe('provisioned helper seeds and ranges (QA H3)', () => {
  /**
   * These are the values a helper is CREATED with, and they live in
   * `DesiredObject.meta`, which the differ deliberately never compares. So
   * nothing outside a regenerable golden pinned them: a reviewer changed the
   * CDD base from 75 to 60 and narrowed the per-zone k range to
   * `{min:0,max:1,step:0.5}` - which clamps every learned value and silently
   * kills runtime learning - and the suite stayed green.
   *
   * Literals, because the README documents these numbers to users.
   */
  const inv = inventoryFor(canonicalInput());
  const byId = new Map(inv.map((o) => [o.id, o]));
  const seedOf = (id: string) => (byId.get(id)!.meta as { seed?: number } | undefined)?.seed;
  const specOf = (id: string) => byId.get(id)!.spec as Record<string, unknown>;

  it('global tunables keep their documented seed values', () => {
    expect({
      dev_green: seedOf('input_number.climate_dev_green_max'),
      dev_amber: seedOf('input_number.climate_dev_amber_max'),
      alert_margin: seedOf('input_number.climate_runtime_alert_margin'),
      alert_days: seedOf('input_number.climate_runtime_alert_days'),
      learn_days: seedOf('input_number.climate_runtime_learn_days'),
    }).toEqual({
      dev_green: 2,
      dev_amber: 4,
      // Engine v2: 20, a relative floor under the z rule (was 35, the rule itself).
      alert_margin: 20,
      alert_days: 3,
      learn_days: 30,
    });
  });

  it('the per-zone runtime model is an input_text with the 255 cap the blob needs (engine v2)', () => {
    // The nightly write is a ~190-character JSON blob; HA's default cap of
    // 100 would truncate it and the next night would read garbage.
    for (const z of ['zone_one', 'zone_two', 'zone_three']) {
      expect(specOf(`input_text.climate_${z}_runtime_model`), z).toMatchObject({ max: 255 });
      expect(byId.has(`input_number.climate_${z}_k`), `${z} k helper retired`).toBe(false);
    }
    expect(byId.has('input_number.climate_cdd_base')).toBe(false);
  });

  it('never seeds a value into the zone kill switch', () => {
    // CONTRACT 7c: zones are born OFF and no code path may set their state.
    for (const z of ['zone_one', 'zone_two', 'zone_three']) {
      const o = byId.get(`input_boolean.climate_${z}_enabled`)!;
      expect(o.meta, z).toBeUndefined();
      expect(Object.keys(o.spec as object), z).toEqual(['name']);
    }
  });

  it('seeds a schedule week only through meta, never through the compared spec', () => {
    // A seeded week in `spec` would be compared against the live registry and
    // produce a permanent phantom Update.
    const sched = inv.filter((o) => o.kind === 'schedule');
    expect(sched.length).toBeGreaterThan(0);
    for (const o of sched) {
      expect(Object.keys(o.spec as object), o.id).toEqual(['name']);
      expect((o.meta as { week?: unknown }).week, o.id).toBeDefined();
    }
  });
});

describe('the safety-critical invariants hold across EVERY variant (QA NEW-4)', () => {
  /**
   * Until now every assertion in this file ran on `canonicalInput()` alone -
   * 3 zones, 2 seasons, prefix `climate`. A reviewer made the engine emit `true`
   * instead of the enable clause when `zones.length >= 4`, and a four-zone
   * install silently lost its kill switch behind one re-pinned literal, with the
   * suite green.
   *
   * These re-run the properties that would hurt somebody, over the full matrix.
   */
  const CONFIGS: Array<[string, Record<string, unknown>]> = [
    ['default', {}],
    ...VARIANTS.map((v) => [v.name, v.overrides] as [string, Record<string, unknown>]),
  ];

  for (const [name, overrides] of CONFIGS) {
    const input = canonicalInput(overrides);
    const payloads = allPayloads(input);
    const prefix = input.prefix;
    const eng = payloads[`${prefix}_mzcs_engine`] as Node;

    it(`${name}: the engine still gates on the kill switch and the marker`, () => {
      const gate = zoneStep(eng, 'Skip when zone disabled');
      const t = String(gate!.value_template);
      expect(t).toContain("is_state(repeat.item.enabled, 'on')");
      // Every config compares the composed `mark` variable (0.7.7: season,
      // block, mode and setpoints; off-peak appends the applied adjustment).
      expect(t).toContain('mark != states(repeat.item.marker)');
      expect(t).toContain("states(repeat.item.climate) not in ['unavailable', 'unknown']");
      expect(t).not.toMatch(/\bor\b/);
    });

    it(`${name}: no automation writes a zone kill switch`, () => {
      for (const [uid, p] of Object.entries(payloads)) {
        for (const node of walk(p as Node)) {
          if (!actionOf(node)) continue;
          for (const t of targetsOf(node)) {
            expect(/_enabled|repeat\.item\.enabled/.test(t), `${name}/${uid}: ${t}`).toBe(false);
          }
        }
      }
    });

    it(`${name}: the marker write still comes after the apply step`, () => {
      const seq = zoneSequence(eng);
      const applyAt = seq.findIndex((x) => String(x.alias).startsWith("Apply the block's temperatures"));
      const markAt = seq.findIndex((x) => actionOf(x) === 'input_text.set_value');
      expect(markAt).toBeGreaterThan(applyAt);
      expect(applyAt).toBeGreaterThanOrEqual(0);
    });

    it(`${name}: nothing generated ever sets the thermostat's mode (M1)`, () => {
      for (const [uid, p] of Object.entries(payloads)) {
        for (const node of walk(p as Node)) {
          expect(actionOf(node), `${name}/${uid}`).not.toBe('climate.set_hvac_mode');
          expect(Object.keys((node.data as Node) ?? {}), `${name}/${uid}`).not.toContain('hvac_mode');
        }
      }
    });

    it(`${name}: the engine watches every mode schedule of every zone, and nothing else`, () => {
      const scheds = ((eng.triggers as Node[])[0]!.entity_id as string[]).filter((e) => !e.endsWith('_holiday'));
      expect(scheds).toEqual(
        zoneRefs(input).flatMap((z) => ['heat', 'cool', 'heat_cool'].map((m) => `schedule.${input.prefix}_${z.slug}_${m}`)),
      );
    });

    it(`${name}: every climate call targets a configured zone`, () => {
      const climates = new Set(zoneRefs(input).map((z) => z.climate));
      for (const [uid, p] of Object.entries(payloads)) {
        for (const node of walk(p as Node)) {
          if (!actionOf(node)?.startsWith('climate.')) continue;
          for (const t of targetsOf(node)) {
            expect(t.includes('repeat.item.') || climates.has(t), `${name}/${uid}: ${t}`).toBe(true);
          }
        }
      }
    });
  }
});

describe('staleness detection cannot be silently removed (QA NEW-6)', () => {
  it('every desired automation carries a sig in its COMPARED spec', () => {
    // Dropping `sig` from `DesiredObject.spec` means the differ can never detect
    // a stale automation, so no install ever regenerates after a generator
    // change. Only the regenerable inventory goldens moved when a reviewer did
    // exactly that; nothing else objected.
    for (const [name, overrides] of [['default', {}], ...VARIANTS.map((v) => [v.name, v.overrides] as const)] as Array<
      [string, Record<string, unknown>]
    >) {
      const autos = inventoryFor(canonicalInput(overrides)).filter((o) => o.kind === 'automation');
      expect(autos.length, name).toBeGreaterThan(0);
      for (const a of autos) {
        const sig = (a.spec as Record<string, unknown>).sig;
        expect(typeof sig, `${name}/${a.id} has no sig in spec`).toBe('string');
        expect(String(sig), `${name}/${a.id}`).toMatch(/^[0-9a-f]{8}$/);
      }
    }
  });
});

/**
 * Item 38 structural fixes (round-3 repair list). Two whole-class closures:
 *
 * 1. The safety-critical skip gate is pinned as an EXACT string across EVERY
 *    variant, not just the default fixture - QA H4/NEW-4 proved the kill
 *    switch could be bypassed at >=4 zones behind one re-pinned literal when
 *    only the default shape was checked.
 * 2. Every automation in every variant has a full ORDERED call list - QA
 *    NEW-5's find()-hides-the-second-call hole, closed for the engine only
 *    until now. Expectations below were DUMPED from the generators and
 *    hand-reviewed, not written from memory; per family they are derived from
 *    the variant's config so a new variant is covered automatically.
 */
describe('item 38: exact gate + ordered calls across the WHOLE matrix', () => {
  const gateFor = (eco: string | false | undefined, offPeak: boolean, steering: boolean, guard = false): string => {
    // Off-peak (item 7) compares the composed `mark` variable so a flip or an
    // offset tune re-applies; everything else in the gate is unchanged.
    // 0.7.7: every config compares the composed `mark` variable, and the
    // gate refuses an unavailable/unknown thermostat (a skipped service call
    // must not be recorded as applied).
    const base = `{{ is_state(repeat.item.enabled, 'on') and blk is not none and states(repeat.item.climate) not in ['unavailable', 'unknown'] and mark != states(repeat.item.marker)`;
    // Room control adds no gate term: sensor zones leave the engine's loop.
    void steering;
    // Item 44: the guard term, only when a zone has one. (Item 65's hold term
    // left with the marker's |op part in 0.7.12: off-peak installs no longer
    // add a gate term of their own.)
    void offPeak;
    const guardTerm = guard ? " and not (repeat.item.guard is defined and is_state(repeat.item.guard, 'on'))" : '';
    if (eco === false) return `${base}${guardTerm} }}`;
    const preset = (typeof eco === 'string' ? eco : 'eco').replace(/['\\]/g, '');
    return `${base} and state_attr(repeat.item.climate, 'preset_mode') != '${preset}'${guardTerm} }}`;
  };

  const rows = [{ name: 'default', overrides: {} as Record<string, unknown> }, ...VARIANTS];
  for (const v of rows) {
    const input = canonicalInput(v.overrides as Parameters<typeof canonicalInput>[0]);
    const payloads = allPayloads(input) as Record<string, Node>;
    const eco = (v.overrides as { features?: { eco_preset?: string | false } }).features?.eco_preset;
    const offPeak = Boolean(
      (v.overrides as { features?: { off_peak_entity?: string } }).features?.off_peak_entity,
    );

    const pfx = input.prefix;
    const guard = input.zones.some((z) => z.guard && !(input.features.steering && z.rooms?.length));

    it(`${v.name}: the skip gate is EXACTLY its expected string`, () => {
      const gate = zoneStep(payloads[`${pfx}_mzcs_engine`] as Node, 'Skip when zone disabled');
      expect(gate, 'engine payload must exist').toBeDefined();
      expect(gate!.value_template).toBe(gateFor(eco, offPeak, input.features.steering, guard));
    });

    it(`${v.name}: only a schedule that is exactly off clears the applied marker, and only on an enabled zone`, () => {
      const sched = offPeak ? 'sched' : `'schedule.${pfx}_' ~ repeat.item.zone ~ '_' ~ sm`;
      expect(zoneStep(payloads[`${pfx}_mzcs_engine`] as Node, 'An Off period ends the block')).toEqual({
        alias: 'An Off period ends the block, so an equal one after it applies again',
        if: [
          {
            condition: 'template',
            value_template: `{{ is_state(repeat.item.enabled, 'on') and sm != '' and (blk_mode == 'off' or is_state(${sched}, 'off')) and (state_attr(${sched}, 'next_event') is none or as_timestamp(state_attr(${sched}, 'next_event')) - as_timestamp(now()) > 300) and states(repeat.item.marker) not in ['', 'unknown', 'unavailable'] }}`,
          },
        ],
        then: [{ action: 'input_text.set_value', target: { entity_id: '{{ repeat.item.marker }}' }, data: { value: '' } }],
      });
    });

    it(`${v.name}: every automation performs EXACTLY its expected calls, in order`, () => {
      const expected: Record<string, string[]> = {
        // Contract v2: one temperature-only write per live mode, never the mode.
        [`${pfx}_mzcs_engine`]: [
          'input_text.set_value -> {{ repeat.item.marker }}', // cleared in an Off period
          'climate.set_temperature -> {{ repeat.item.climate }}',
          'climate.set_temperature -> {{ repeat.item.climate }}',
          'climate.set_temperature -> {{ repeat.item.climate }}',
          'input_text.set_value -> {{ repeat.item.marker }}',
        ],
        [`${pfx}_mzcs_watchdog`]: ['persistent_notification.create -> (none)'],
        [`${pfx}_mzcs_runtime_learning`]: ['input_text.set_value -> {{ repeat.item.model }}'],
      };
      if (input.features.anomaly_alerts) {
        expected[`${pfx}_mzcs_runtime_alert`] = ['persistent_notification.create -> (none)'];
      }
      if (input.features.steering) {
        // Document order: forget on switch-off; an Off period ends the hold and the block; remember a stand-down;
        // a block change (hold, marker); the sensor period's room; a hand change (hold, thermostat);
        // the state; then the write (range or single) and its confirmation.
        for (const z of input.zones.filter((z) => z.rooms?.length)) {
          expected[`${pfx}_mzcs_room_${z.slug}`] = [
            'input_text.set_value -> {{ repeat.item.state }}',
            'input_text.set_value -> {{ repeat.item.hold }}',
            'input_text.set_value -> {{ repeat.item.marker }}',
            'input_text.set_value -> {{ repeat.item.state }}',
            'input_text.set_value -> {{ repeat.item.hold }}',
            'input_text.set_value -> {{ repeat.item.marker }}',
            'input_select.select_option -> {{ repeat.item.select }}',
            'input_text.set_value -> {{ repeat.item.hold }}',
            'input_select.select_option -> {{ repeat.item.select }}',
            'input_text.set_value -> {{ repeat.item.state }}',
            'climate.set_temperature -> {{ repeat.item.climate }}',
            'climate.set_temperature -> {{ repeat.item.climate }}',
            'input_text.set_value -> {{ repeat.item.state }}',
          ];
        }
      }
      if (input.features.fan_timer) {
        for (const z of input.zones) {
          // Zone climate ENTITIES are prefix-independent - only the uid carries the prefix.
          // Item 51: 'off' when listed, else 'auto' - two branches, one runs.
          expected[`${pfx}_mzcs_fan_timer_${z.slug}`] = [
            `climate.set_fan_mode -> ${z.climate}`,
            `climate.set_fan_mode -> ${z.climate}`,
          ];
        }
      }
      const actual = Object.fromEntries(Object.entries(payloads).map(([uid, p]) => [uid, callsOf(p as Node)]));
      expect(actual).toEqual(expected);
    });
  }
});

/**
 * 0.7.7 review, THE headline finding (found independently by three lenses):
 * the applied-block marker used to be the block NAME alone, so any block whose
 * content changed without its name changing was never applied - a season
 * switch whose current block shared a name with the old season's (every seeded
 * install: both seeds are 'Day'), a weekday/weekend clone edited on one side
 * only, consecutive same-named blocks. The marker is now COMPOSED of the live
 * mode (contract v2; the season until then), block, block mode and both
 * setpoints, so a content change or a mode change re-applies at the next
 * trigger while a manual thermostat change (touching none of these) still
 * holds until the next block. Pinned across the whole matrix, exactly.
 */
/** Engine v2: the nightly model write, pinned exactly (mirrors src/lib/runtime-model.ts nightlyStep). */
const MODEL_WRITE_VALUE_UNUSED =
  "{{ dict(v=1, w=((w if off else lam * w + 1) | round(4)), st=((st if off else lam * st + t) | round(4)), sy=((sy if off else lam * sy + y_used) | round(4)), stt=((stt if off else lam * stt + t * t) | round(4)), sty=((sty if off else lam * sty + t * y_used) | round(4)), n=(n if off else n + 1), sc=((sc if off else sc_new) | round(4)), ch=((ch if off else (0 if drift_up else ch_new)) | round(4)), cl=((cl if off else (0 if drift_down else cl_new)) | round(4)), d=today, y=(y | round(4)), e=(exp | round(4)), z=((0 if off else z) | round(4)), a=(\"\" if off else alert), s=season) | to_json }}";

describe('0.7.7 review: the applied-block marker is composed of the block CONTENT', () => {
  const rows = [{ name: 'default', overrides: {} as Record<string, unknown> }, ...VARIANTS];
  const BASE = "sm ~ '|' ~ blk ~ '|' ~ blk_mode ~ '|' ~ blk_cool ~ '|' ~ blk_heat";
  for (const v of rows) {
    const input = canonicalInput(v.overrides as Parameters<typeof canonicalInput>[0]);
    const eng = (allPayloads(input) as Record<string, Node>)[`${input.prefix}_mzcs_engine`]!;
    const offPeak = Boolean(input.features.off_peak_entity);

    it(`${v.name}: the mark variable is EXACTLY the composed expression`, () => {
      const step = zoneSequence(eng).find((s) => (s.variables as Node | undefined)?.mark) as Node;
      expect(step, 'a step defining `mark` must exist').toBeDefined();
      // 0.7.12: the same expression on every install (the off-peak |op
      // suffix went with the offset).
      void offPeak;
      expect((step.variables as Node).mark).toBe(`{{ ${BASE} }}`);
      // It is computed AFTER the block read and BEFORE the gate that reads it.
      const seq = zoneSequence(eng);
      const read = seq.findIndex((s) => String(s.alias).startsWith("Read this zone's active block"));
      const mark = seq.indexOf(step);
      const gate = seq.findIndex((s) => String(s.alias).startsWith('Skip when zone disabled'));
      expect(read).toBeGreaterThanOrEqual(0);
      expect(mark).toBeGreaterThan(read);
      expect(gate).toBeGreaterThan(mark);
    });

    it(`${v.name}: the record step writes the composed marker, never the bare name`, () => {
      const record = zoneSequence(eng).find((s) => actionOf(s) === 'input_text.set_value') as Node;
      expect((record.data as Node).value).toBe('{{ mark }}');
    });

    it(`${v.name}: the gate refuses an unavailable or unknown thermostat`, () => {
      // HA silently skips a service call to an unavailable entity; recording
      // the marker anyway lost the transition until the NEXT block.
      const t = String(zoneStep(eng, 'Skip when zone disabled')!.value_template);
      expect(t).toContain("states(repeat.item.climate) not in ['unavailable', 'unknown'] and mark != states(repeat.item.marker)");
    });

    it(`${v.name}: the learning write is the WHOLE model in ONE template, continues on error, and stamps an off day without learning it`, () => {
      const learn = (allPayloads(input) as Record<string, Node>)[`${input.prefix}_mzcs_runtime_learning`]!;
      const write = walk(learn).find((n) => String(n.alias).startsWith("Score today against last night's fit")) as Node;
      expect(write.continue_on_error).toBe(true);
      expect(actionOf(write)).toBe('input_text.set_value');
      expect((write.target as Node).entity_id).toBe('{{ repeat.item.model }}');
      // Exactly the default template with the prefix and unit scale substituted:
      // no other variation across the matrix.
      const expected = NIGHTLY_WRITE.replace(
        '((t_raw | float) - 75) / 10',
        input.units === 'C' ? '((t_raw | float) - 24) / 5' : '((t_raw | float) - 75) / 10',
      );
      expect((write.data as Node).value).toBe(expected);
      // No numeric intermediate leaves a variables: step (blocker B1, 2026-09-26).
      const varBlocks = walk(learn).filter((n) => n.variables).map((n) => Object.keys(n.variables as Node));
      expect(varBlocks).toEqual([['t_raw', 'lam', 'margin', 'today']]);
    });

    it(`${v.name}: the apply step's choose branches are in EXACTLY this order`, () => {
      // 0.7.7 review (adversary MED-1): reversing the branches shadows the
      // heat_cool branch behind the single-target one (a heat_cool block then
      // applies `temperature: blk_cool, hvac_mode: heat_cool`), and only the
      // hash pins objected. `choose` is first-match, so order IS behaviour.
      const apply = zoneStep(eng, "Apply the block's temperatures") as Node;
      const conds = (apply.choose as Node[]).map((c) => String(((c.conditions as Node[])[0] as Node).value_template));
      expect(conds).toEqual([
        "{{ sm == 'heat_cool' and blk_cool is not none and blk_heat is not none }}",
        "{{ sm == 'heat' and blk_heat is not none }}",
        "{{ sm == 'cool' and blk_cool is not none }}",
      ]);
      expect(apply.default).toEqual([]);
    });
  }
});

/**
 * Engine v2: the nightly close is ONE template per zone (review 2026-09-26, B1:
 * Home Assistant re-types rendered variables, and a value in scientific
 * notation becomes a string that the next multiplication cannot use). Pinned
 * EXACTLY, and its numeric constants are asserted against the TS constants,
 * because the solve and score arithmetic had no failing test before (M3).
 */
const NIGHTLY_SKIP = "{% set raw = states(repeat.item.model) %}{% set m = (raw | from_json(default={})) if raw[:1] == '{' else {} %}{{ m.get('d', '') != today and (states(repeat.item.runtime) | float(-1)) >= 0 }}";
const NIGHTLY_WRITE =
  "{% set raw = states(repeat.item.model) %}{% set m = (raw | from_json(default={})) if raw[:1] == '{' else {} %}{% set live = states(repeat.item.climate) %}{% set season = live if live in ['heat', 'cool', 'heat_cool'] else m.get('s', '') %}{% set reset = m.get('s', '') in ['heat', 'cool', 'heat_cool'] and m.get('s', '') != season %}{% set y = states(repeat.item.runtime) | float(-1) %}{% set t = ((t_raw | float) - 75) / 10 %}{% set w = 0 if reset else (m.get('w', 0) | float(0)) %}{% set st = 0 if reset else (m.get('st', 0) | float(0)) %}{% set sy = 0 if reset else (m.get('sy', 0) | float(0)) %}{% set stt = 0 if reset else (m.get('stt', 0) | float(0)) %}{% set sty = 0 if reset else (m.get('sty', 0) | float(0)) %}{% set n = 0 if reset else (m.get('n', 0) | int(0)) %}{% set sc = 0 if reset else (m.get('sc', 0) | float(0)) %}{% set ch = 0 if reset else (m.get('ch', 0) | float(0)) %}{% set cl = 0 if reset else (m.get('cl', 0) | float(0)) %}{% set has_exp = w > 0 %}{% set m1 = (st / w) if w > 0 else 0 %}{% set my = (sy / w) if w > 0 else 0 %}{% set c11 = stt - w * m1 * m1 + 0.25 %}{% set kt = (sty - w * m1 * my) / c11 %}{% set a = my - kt * m1 %}{% set exp = (a + kt * t) if has_exp else 0 %}{% set off = y < 0.25 %}{% set trusted = has_exp and n >= 10 and sc > 0 %}{% set resid = (y - exp) if has_exp else 0 %}{% set h = (1 / w + ((t - m1) ** 2) / c11) if has_exp else 0 %}{% set z = (resid / (sc * ((1 + h) ** 0.5))) if trusted else 0 %}{% set ec = ([ [resid, 3 * sc] | min, -3 * sc ] | max) if trusted else resid %}{% set y_used = (exp + ec) if trusted else y %}{% set sc_new = ([0.25, 0.9 * sc + 0.1 * 1.2533 * (ec | abs)] | max) if trusted else (([0.25, 1.2533 * (resid | abs)] | max) if (has_exp and n <= 1) else (([0.25, 0.9 * sc + 0.1 * 1.2533 * (resid | abs)] | max) if has_exp else sc)) %}{% set in_range = (n < 5) or (not has_exp) or (((t - m1) | abs) <= 2 * ((c11 / w) ** 0.5)) %}{% set ch_new = ([0, ch + z - 0.5] | max) if (trusted and in_range and n >= 21) else ch %}{% set cl_new = ([0, cl - z - 0.5] | max) if (trusted and in_range and n >= 21) else cl %}{% set spike = trusted and in_range and z > 3.5 and y > exp * (1 + margin / 100) %}{% set drift_up = trusted and in_range and n >= 21 and ch_new > 5 %}{% set drift_down = trusted and in_range and n >= 21 and (not ch_new > 5) and cl_new > 5 %}{% set alert = 'spike' if spike else ('drift_up' if drift_up else ('drift_down' if drift_down else '')) %}{{ dict(v=1, w=((w if off else lam * w + 1) | round(4)), st=((st if off else lam * st + t) | round(4)), sy=((sy if off else lam * sy + y_used) | round(4)), stt=((stt if off else lam * stt + t * t) | round(4)), sty=((sty if off else lam * sty + t * y_used) | round(4)), n=(n if off else n + 1), sc=((sc if off else sc_new) | round(4)), ch=((ch if off else (0 if drift_up else ch_new)) | round(4)), cl=((cl if off else (0 if drift_down else cl_new)) | round(4)), d=today, y=(y | round(4)), e=(exp | round(4)), z=((0 if off else z) | round(4)), a=(\"\" if off else alert), s=season) | to_json }}";
const NIGHTLY_ALERT_READ = {"verdict": "{% set raw = states(repeat.item.model) %}{% set m = (raw | from_json(default={})) if raw[:1] == '{' else {} %}{{ m.get('a', '') }}", "learned": "{% set raw = states(repeat.item.model) %}{% set m = (raw | from_json(default={})) if raw[:1] == '{' else {} %}{{ m.get('d', '') }}"};

function nightlyWrite(input: ReturnType<typeof canonicalInput>): string {
  const learn = (allPayloads(input) as Record<string, Node>)[`${input.prefix}_mzcs_runtime_learning`]!;
  const write = walk(learn).find((n) => n.action === 'input_text.set_value') as Node;
  return String((write.data as Node).value);
}
/** The right-hand side of `{% set NAME = ... %}` inside a template. */
function setOf(tpl: string, name: string): string {
  const m = tpl.match(new RegExp(`\\{% set ${name} = (.*?) %\\}`));
  return m ? m[1]! : '';
}

describe('engine v2: the nightly close template is pinned exactly and agrees with the TS constants', () => {
  it('the default write template is byte-exact, and the alert reads only strings from its variables step', () => {
    expect(nightlyWrite(canonicalInput())).toBe(NIGHTLY_WRITE);
    const alert = allPayloads(canonicalInput())['climate_mzcs_runtime_alert'] as Node;
    expect(walk(alert).find((n) => n.variables && (n.variables as Node).verdict)!.variables).toEqual(NIGHTLY_ALERT_READ);
  });
  it('the numeric constants in the Jinja are the TS constants', () => {
    const w = NIGHTLY_WRITE;
    expect(setOf(w, 'c11')).toBe(`stt - w * m1 * m1 + ${RIDGE}`);
    expect(setOf(w, 'off')).toBe(`y < ${OFF_DAY_HOURS}`);
    expect(setOf(w, 'trusted')).toContain(`n >= ${WARMUP_SPIKE}`);
    expect(setOf(w, 'drift_up')).toContain(`n >= ${WARMUP_DRIFT}`);
    expect(setOf(w, 'drift_up')).toContain(`ch_new > ${CUSUM_H}`);
    expect(setOf(w, 'ch_new')).toContain(`z - ${CUSUM_K}`);
    expect(setOf(w, 'spike')).toContain(`z > ${Z_SPIKE}`);
    expect(setOf(w, 'in_range')).toContain(`<= ${RANGE_SD} *`);
    expect(setOf(w, 'sc_new')).toContain(`[${SCALE_FLOOR}, ${1 - SCALE_ALPHA} * sc + ${SCALE_ALPHA} * ${MAD_TO_SIGMA} *`);
    expect(w).toContain('from_json(default={})');
  });
});

/** beta.5 items 1, 4, 5: the room automation follows the thermostat's mode, reads the sensor period
 * without a named attribute, and wakes on every last_seen companion. Exact strings, every steering variant. */
describe('room control automation (beta.5)', () => {
  const find = (n: unknown, key: string): unknown => {
    if (!n || typeof n !== 'object') return undefined;
    if (key in (n as Record<string, unknown>)) return (n as Record<string, unknown>)[key];
    for (const v of Object.values(n as Record<string, unknown>)) {
      const hit = find(v, key);
      if (hit !== undefined) return hit;
    }
    return undefined;
  };
  for (const v of VARIANTS.filter((v) => (v.overrides as { features?: { steering?: boolean } }).features?.steering)) {
    const input = canonicalInput(v.overrides);
    const payloads = allPayloads(input) as Record<string, Record<string, unknown>>;
    for (const z of input.zones.filter((z) => z.rooms?.length)) {
      const room = payloads[`${input.prefix}_mzcs_room_${z.slug}`]!;
      it(`${v.name} ${z.slug}: the decision follows the live mode and an off block`, () => {
        const decide = find(room, 'out') as string;
        expect(decide).toContain('{% set m = inp.live_mode %}');
        expect(decide).toContain(
          "{% set t = [] if inp.blk_mode == 'off' else ([heat] if m == 'heat' else ([cool] if m == 'cool' else ([heat, cool] if m == 'heat_cool' else []))) %}",
        );
        expect(decide).not.toContain("'mode'");
      });
      it(`${v.name} ${z.slug}: block temperatures are passed as they are, never borrowed`, () => {
        const inp = find(room, 'inp') as string;
        expect(inp).toContain('blk_mode=blk_mode, blk_h=blk_heat, blk_c=blk_cool, new=new_block, ');
        expect(inp).not.toContain('else blk_heat');
      });
      it(`${v.name} ${z.slug}: the sensor period is read without state_attr`, () => {
        expect(find(room, 'dp_entity')).toBe(
          "{{ states[repeat.item.periods].attributes.get('sensor') if states[repeat.item.periods] is not none else none }}",
        );
        expect(JSON.stringify(room)).not.toContain("state_attr(repeat.item.periods, 'sensor')");
      });
      it(`${v.name} ${z.slug}: every last_seen companion is a trigger`, () => {
        const ids = ((room.triggers as Array<{ entity_id?: string[] }>)[0]!.entity_id ?? []) as string[];
        const seens = (z.rooms ?? []).map((r) => r.seen).filter(Boolean) as string[];
        for (const s of seens) expect(ids).toContain(s);
        expect(new Set(ids).size).toBe(ids.length);
      });
      it(`${v.name} ${z.slug}: it watches the zone's mode schedules, and reads the one the live mode names (contract v2)`, () => {
        const ids = ((room.triggers as Array<{ entity_id?: string[] }>)[0]!.entity_id ?? []) as string[];
        const mode = ['heat', 'cool', 'heat_cool'].map((m) => `schedule.${input.prefix}_${z.slug}_${m}`);
        const twins = input.features.off_peak_entity ? mode.map((id) => `${id}_holiday`) : [];
        expect(ids.filter((id) => id.startsWith('schedule.') && !id.endsWith('_sensor_schedule'))).toEqual([...mode, ...twins]);
        expect(JSON.stringify(room)).not.toContain('season');
        // Off, dry or fan_only is its own stand-down, not "no block" (review L3).
        expect(String(find(room, 'stand_down'))).toContain("'nomode' if sm == '' else ('noblock' if blk is none else '')");
        const seq = ((room.actions as Array<{ repeat: { sequence: Array<Record<string, unknown>> } }>)[0]!).repeat.sequence;
        expect(seq[0]).toEqual({
          alias: "Which schedule the thermostat's mode follows",
          variables: { sm: "{{ states(repeat.item.climate) if states(repeat.item.climate) in repeat.item.modes else '' }}" },
        });
      });
    }
  }
  it('the canonical fixture really has a last_seen companion to test', () => {
    const v = VARIANTS.find((v) => v.name === 'steering')!;
    const room = allPayloads(canonicalInput(v.overrides))['climate_mzcs_room_zone_one'] as { triggers: Array<{ entity_id: string[] }> };
    expect(room.triggers[0]!.entity_id).toContain('sensor.room_a_last_seen');
  });
});
