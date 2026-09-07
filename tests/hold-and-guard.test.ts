import { describe, it, expect } from 'vitest';
import { canonicalInput, allPayloads, inventoryFor, VARIANTS, CANONICAL_ZONES } from './fixtures/canonical-config';
import { engineAutomation, type ZoneRef } from '../src/lib/automation-payloads';

/**
 * Items 62, 65 and 44 (release after 0.7.9), all on the engine's per-zone
 * sequence and the ordered skip-gate term list:
 *
 *   62 - the single-target branch sets the mode FIRST (only when the
 *        thermostat is not already in it, then waits for it to report), and
 *        writes the temperature ALONE. Live 2026-09-07: a combined
 *        temperature+hvac_mode call made a SmartThings/Samsung mini-split
 *        restore its remembered setpoint over the one it had just accepted.
 *   65 - off-peak installs: a hand-set OFF held when only the `|op` part of
 *        the marker changed (a pause/resume or an offset tune). 0.7.12
 *        retired the offset and with it the |op part and the hold term: the
 *        marker is pure block content everywhere, so the gate's own marker
 *        term holds a hand OFF until the block itself changes.
 *   44 - an optional per-zone guard entity holds the zone while it is on.
 */

type Node = Record<string, unknown>;
const ZONES: ZoneRef[] = [
  { slug: 'zone_one', name: 'Zone One', climate: 'climate.zone_one' },
  { slug: 'zone_two', name: 'Zone Two', climate: 'climate.zone_two' },
];
const SEASONS = [
  { key: 'summer', name: 'Summer', default_mode: 'cool' as const },
  { key: 'winter', name: 'Winter', default_mode: 'heat_cool' as const },
];
const OFF_PEAK = { features: { off_peak_entity: 'binary_sensor.off_peak_today' } };
const GUARDED = {
  zones: [{ entity: 'climate.zone_one', name: 'Zone One', guard_entity: 'input_boolean.zone_one_guard' }, CANONICAL_ZONES[1]!, CANONICAL_ZONES[2]!],
};

function zoneSeq(payload: Node): Node[] {
  const rep = (payload.actions as Node[]).find((a) => a.repeat) as Node;
  return (rep.repeat as { sequence: Node[] }).sequence;
}
function gateOf(payload: Node): string {
  return String(zoneSeq(payload).find((s) => String(s.alias).startsWith('Skip when zone disabled'))!.value_template);
}
function rowsOf(payload: Node): Node[] {
  const rep = (payload.actions as Node[]).find((a) => a.repeat) as Node;
  return (rep.repeat as Node).for_each as Node[];
}
const singleBranch = (payload: Node): Node[] => {
  const apply = zoneSeq(payload).find((s) => String(s.alias).startsWith('Apply the block')) as Node;
  return ((apply.choose as Node[])[2] as Node).sequence as Node[];
};

describe('item 62: single-target writes are mode-then-temperature', () => {
  it('the branch is exactly [mode if it differs (with a wait), temperature alone] on every config', () => {
    for (const row of [{ name: 'default', overrides: {} }, ...VARIANTS]) {
      const eng = allPayloads(canonicalInput(row.overrides as Parameters<typeof canonicalInput>[0]))[
        `${row.overrides && (row.overrides as { prefix?: string }).prefix ? (row.overrides as { prefix: string }).prefix : 'climate'}_mzcs_engine`
      ] as Node;
      const seq = singleBranch(eng);
      expect(seq.map((s) => s.alias), row.name).toEqual([
        'Set the mode first when the thermostat is not already in it',
        'Apply single target (temperature only)',
      ]);
      expect(seq[0]).toEqual({
        alias: 'Set the mode first when the thermostat is not already in it',
        if: [{ condition: 'template', value_template: '{{ blk_mode is not none and not is_state(repeat.item.climate, blk_mode) }}' }],
        then: [
          {
            alias: 'Switch the mode',
            action: 'climate.set_hvac_mode',
            target: { entity_id: '{{ repeat.item.climate }}' },
            data: { hvac_mode: '{{ blk_mode }}' },
          },
          {
            alias: 'Wait for the thermostat to report the new mode',
            wait_template: '{{ is_state(repeat.item.climate, blk_mode) }}',
            timeout: '00:00:15',
            continue_on_timeout: true,
          },
        ],
      });
      const temp = seq[1]!;
      expect(temp.action).toBe('climate.set_temperature');
      expect(Object.keys(temp.data as Node), row.name).toEqual(['temperature']);
    }
  });

  it('the heat_cool and off branches are untouched by 62', () => {
    const eng = allPayloads(canonicalInput())['climate_mzcs_engine'] as Node;
    const apply = zoneSeq(eng).find((s) => String(s.alias).startsWith('Apply the block')) as Node;
    const [hc, off] = apply.choose as Node[];
    expect(((hc!.sequence as Node[])[0] as Node).data).toEqual({
      target_temp_high: '{{ blk_cool }}',
      target_temp_low: '{{ blk_heat }}',
      hvac_mode: 'heat_cool',
    });
    expect((off!.sequence as Node[]).map((s) => s.action)).toEqual(['climate.set_hvac_mode']);
  });
});

describe('item 65, retired with the offset (0.7.12): no install carries a hold term or an |op marker', () => {
  it('no variant emits the hold term, an |op marker part, or an adjustment variable', () => {
    for (const v of [{ name: 'default', overrides: {} }, ...VARIANTS]) {
      const payloads = allPayloads(canonicalInput(v.overrides as Parameters<typeof canonicalInput>[0]));
      // the alternate-prefix variant keys its engine differently
      const eng = payloads[Object.keys(payloads).find((k) => k.endsWith('_mzcs_engine'))!] as Node;
      const gate = gateOf(eng);
      expect(gate, v.name).not.toContain('rsplit');
      expect(gate, v.name).not.toContain("is_state(repeat.item.climate, 'off')");
      expect(JSON.stringify(eng), v.name).not.toContain("'|op'");
    }
  });

  it('the gate still holds a hand OFF: its marker term is the only thing that re-applies, and the marker is block content', () => {
    // A manual OFF touches none of season/block/mode/cool/heat, so `mark`
    // equals the stored marker until the block changes - the documented
    // "manual changes hold until the next block" rule, now with nothing that
    // can perturb the marker without a block change.
    const eng = allPayloads(canonicalInput(OFF_PEAK))['climate_mzcs_engine'] as Node;
    expect(gateOf(eng)).toContain('mark != states(repeat.item.marker)');
    const seq = ((eng.actions as Node[]).find((a) => a.repeat) as Node).repeat as { sequence: Node[] };
    const step = seq.sequence.find((s) => String(s.alias) === 'Compute the applied-block marker') as Node;
    expect((step.variables as Node).mark).toBe("{{ season ~ '|' ~ blk ~ '|' ~ blk_mode ~ '|' ~ blk_cool ~ '|' ~ blk_heat }}");
  });

  it('the steering term still precedes the guard term (ordered list) with off-peak configured too', () => {
    const both = allPayloads(
      canonicalInput({
        zones: [
          { entity: 'climate.zone_one', name: 'Zone One', room_sensors: ['sensor.room_a_temperature'], guard_entity: 'input_boolean.zone_one_guard' },
          CANONICAL_ZONES[1]!,
          CANONICAL_ZONES[2]!,
        ],
        features: { steering: true, off_peak_entity: 'binary_sensor.off_peak_today' },
      }),
    )['climate_mzcs_engine'] as Node;
    const t = gateOf(both);
    const steerAt = t.indexOf('override_timer');
    const guardAt = t.indexOf('repeat.item.guard');
    expect(steerAt).toBeGreaterThan(0);
    expect(guardAt).toBeGreaterThan(steerAt);
  });
});

describe('item 44: the per-zone guard entity', () => {
  const GUARD = "not (repeat.item.guard is defined and is_state(repeat.item.guard, 'on'))";

  it('is in the matrix and moves the engine only', () => {
    const v = VARIANTS.find((x) => x.name === 'guard-entity')!;
    expect(v.affects).toEqual(['climate_mzcs_engine']);
  });

  it('only the guarded zone\'s row carries the key; the gate gains exactly one term at the end', () => {
    const eng = allPayloads(canonicalInput(GUARDED))['climate_mzcs_engine'] as Node;
    expect(rowsOf(eng).map((r) => r.guard)).toEqual(['input_boolean.zone_one_guard', undefined, undefined]);
    const t = gateOf(eng);
    expect(t.endsWith(` and ${GUARD} }}`)).toBe(true);
    expect(t.match(/repeat\.item\.guard/g)).toHaveLength(2);
  });

  it('without any guard the engine has no guard key and no guard term', () => {
    const eng = allPayloads(canonicalInput())['climate_mzcs_engine'] as Node;
    for (const r of rowsOf(eng)) expect(r).not.toHaveProperty('guard');
    expect(gateOf(eng)).not.toContain('guard');
    expect(String(eng.description)).not.toContain('guard');
  });

  it('a guarded engine says so in its description', () => {
    expect(String((allPayloads(canonicalInput(GUARDED))['climate_mzcs_engine'] as Node).description)).toContain(
      'A zone stands down while its guard entity is on.',
    );
  });

  it('a blank or quote-only guard is absent; quotes are stripped from a real one', () => {
    const blank = canonicalInput({ zones: [{ ...CANONICAL_ZONES[0]!, guard_entity: "  '\"  " }, CANONICAL_ZONES[1]!, CANONICAL_ZONES[2]!] });
    expect(blank.zones[0]!.guard).toBeUndefined();
    const quoted = canonicalInput({ zones: [{ ...CANONICAL_ZONES[0]!, guard_entity: "input_boolean.zone'guard" }, CANONICAL_ZONES[1]!, CANONICAL_ZONES[2]!] });
    expect(quoted.zones[0]!.guard).toBe('input_boolean.zoneguard');
    const t = gateOf(allPayloads(quoted)['climate_mzcs_engine'] as Node);
    expect(t.match(/'/g)!.length % 2).toBe(0);
  });

  it('the guard never reaches the inventory: no object is created for it', () => {
    const plain = inventoryFor(canonicalInput()).map((o) => o.id);
    const guarded = inventoryFor(canonicalInput(GUARDED)).map((o) => o.id);
    expect(guarded).toEqual(plain);
  });

  it('the generator accepts a guard on a direct ZoneRef too', () => {
    const eng = engineAutomation('climate', [{ ...ZONES[0]!, guard: 'binary_sensor.presence' }, ZONES[1]!], SEASONS);
    expect(rowsOf(eng)[0]!.guard).toBe('binary_sensor.presence');
    expect(gateOf(eng)).toContain(GUARD);
  });
});
