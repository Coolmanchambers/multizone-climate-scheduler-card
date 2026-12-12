import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { canonicalInput, inventoryFor, STEERING_ZONES } from './fixtures/canonical-config';
import { engineAutomation, roomAutomation, roomDecisionTemplate, type ZoneRef } from '../src/lib/automation-payloads';
import { ROOM_OFFLINE } from '../src/lib/room-control';
import { steeringRooms, type ProvisionSeason } from '../src/lib/provisioning';

// Read at module scope like every other source scan in this suite - an
// in-test read raced other workers' cold-cache transforms on this synced
// filesystem and flaked.
const CARD_SRC = readFileSync(new URL('../src/multizone-climate-scheduler-card.ts', import.meta.url), 'utf8');
const PROVISIONING_SRC = readFileSync(new URL('../src/lib/provisioning.ts', import.meta.url), 'utf8');

/**
 * Room control (features.steering): zones with room sensors get one automation
 * each, the only writer for that zone. The decision itself is covered by
 * room-control.test.ts; these pin the wiring and the gates around it.
 *
 * Safety-critical strings pinned EXACTLY (substring checks on boolean
 * templates are banned - QA NEW-1).
 */

type Node = Record<string, unknown>;
const STEER = { zones: STEERING_ZONES, features: { steering: true as const } };

const ZONES: ZoneRef[] = [
  {
    slug: 'zone_one',
    name: 'Zone One',
    climate: 'climate.zone_one',
    rooms: [{ label: 'Room A', entity: 'sensor.room_a_temperature', seen: 'sensor.room_a_last_seen' }],
  },
  { slug: 'zone_two', name: 'Zone Two', climate: 'climate.zone_two' },
];
const SEASONS: ProvisionSeason[] = [
  { key: 'summer', name: 'Summer', default_mode: 'cool' },
  { key: 'winter', name: 'Winter', default_mode: 'heat_cool' },
];

function walk(node: unknown, out: Node[] = []): Node[] {
  if (Array.isArray(node)) for (const n of node) walk(n, out);
  else if (node !== null && typeof node === 'object') {
    out.push(node as Node);
    for (const v of Object.values(node as Node)) walk(v, out);
  }
  return out;
}
const byAlias = (p: Node, prefix: string): Node | undefined =>
  walk(p).find((n) => typeof n.alias === 'string' && (n.alias as string).startsWith(prefix));
const forEach = (p: Node): Node[] => (walk(p).find((n) => n.repeat)!.repeat as Node).for_each as Node[];
const gate = (step: Node): string => String((step.if as Node[])[0]!.value_template);
const room = (zone = ZONES[0]!, eco: string | null = 'eco'): Node => roomAutomation('climate', zone, SEASONS, eco);

describe('the engine changes ONLY under the flag', () => {
  it('steering off (or omitted) produces the byte-identical default engine', () => {
    expect(engineAutomation('climate', ZONES, SEASONS, 'eco', null, false)).toEqual(
      engineAutomation('climate', ZONES, SEASONS),
    );
  });

  it('steering on takes the sensor zones out of the loop - one writer per zone', () => {
    const on = engineAutomation('climate', ZONES, SEASONS, 'eco', null, true);
    expect(forEach(on).map((r) => r.zone)).toEqual(['zone_two']);
    // The remaining gate is exactly the default one.
    expect(byAlias(on, 'Skip when zone disabled')).toEqual(
      byAlias(engineAutomation('climate', ZONES, SEASONS), 'Skip when zone disabled'),
    );
  });

  it('with no room sensors anywhere the flag leaves the engine untouched', () => {
    const bare = [ZONES[1]!];
    expect(engineAutomation('climate', bare, SEASONS, 'eco', null, true)).toEqual(
      engineAutomation('climate', bare, SEASONS),
    );
  });
});

describe('the room-control automation, pinned', () => {
  it('stands down for disabled, offline, Eco and no block - exactly', () => {
    expect((byAlias(room(), 'Read the stored state')!.variables as Node).stand_down).toBe(
      "{{ 'disabled' if not is_state(repeat.item.enabled, 'on') else ('offline' if states(repeat.item.climate) in ['unavailable', 'unknown'] else ('eco' if state_attr(repeat.item.climate, 'preset_mode') == 'eco' else ('noblock' if blk is none else ''))) }}",
    );
  });

  it('adds the guard term for a guarded zone and drops the Eco term when disabled', () => {
    const guarded = { ...ZONES[0]!, guard: 'input_boolean.zone_one_guard' };
    expect((byAlias(room(guarded, null), 'Read the stored state')!.variables as Node).stand_down).toBe(
      "{{ 'disabled' if not is_state(repeat.item.enabled, 'on') else ('guard' if is_state(repeat.item.guard, 'on') else ('offline' if states(repeat.item.climate) in ['unavailable', 'unknown'] else ('noblock' if blk is none else ''))) }}",
    );
  });

  it('every climate write sits in the control branch, behind the stand-down gate', () => {
    const step = byAlias(room(), 'Stand down or control')!;
    expect(gate(step)).toBe("{{ stand_down != '' }}");
    expect(walk(step.then).filter((n) => String(n.action).startsWith('climate.'))).toEqual([]);
    expect(walk(step.else).filter((n) => String(n.action).startsWith('climate.')).length).toBe(2);
  });

  it('writes only when the decision says so, and never a mode with a setpoint', () => {
    expect(gate(byAlias(room(), 'Write and confirm')!)).toBe('{{ out.write }}');
    for (const n of walk(room()).filter((n) => n.action === 'climate.set_temperature')) {
      expect(Object.keys(n.data as Node)).not.toContain('hvac_mode');
    }
  });

  // Review H2: a Heat-Cool thermostat entering a cool block was switched to cool.
  it('never writes the mode: the only climate action is set_temperature', () => {
    const actions = walk(room()).map((n) => String(n.action)).filter((x) => x.startsWith('climate.'));
    expect([...new Set(actions)]).toEqual(['climate.set_temperature']);
  });

  // Review H3: the zone switched off (or guarded) while a run was in flight
  // still got a temperature, because the gate was read at the top of the run.
  it('re-reads enable, guard and Eco in the write condition itself - exactly', () => {
    const guarded = { ...ZONES[0]!, guard: 'input_boolean.zone_one_guard' };
    const conditions = byAlias(room(guarded), 'Write and confirm')!.if as Node[];
    expect(conditions.map((c) => c.value_template)).toEqual([
      '{{ out.write }}',
      "{{ is_state(repeat.item.enabled, 'on') and not is_state(repeat.item.guard, 'on') and state_attr(repeat.item.climate, 'preset_mode') != 'eco' and is_state(repeat.item.climate, inp.live_mode) }}",
    ]);
    expect((byAlias(room(ZONES[0]!, null), 'Write and confirm')!.if as Node[])[1]!.value_template).toBe(
      "{{ is_state(repeat.item.enabled, 'on') and is_state(repeat.item.climate, inp.live_mode) }}",
    );
  });

  // Switching the zone off is the way out of a given-up command.
  it('forgets the pending command when the zone is switched off', () => {
    const t = JSON.stringify(room());
    expect(t).toContain("dict(st, k='', c=[], l=[], n=0, x=stand_down) if stand_down == 'disabled' else dict(st, k=");
  });

  // Review 6: a quick off and on was missed, because the queued run read the zone as on.
  it('clears on the off trigger itself, before the state is read', () => {
    const t = JSON.stringify(room());
    const at = t.indexOf("trigger.entity_id == repeat.item.enabled and trigger.to_state is not none and trigger.to_state.state == 'off'");
    expect(at).toBeGreaterThan(-1);
    expect(t).toContain("dict(was, k='', c=[], l=[], n=0)");
    expect(at).toBeLessThan(t.indexOf('Read the stored state and whether to stand down'));
  });

  // Review 4: recovery after an outage resent a command already given up on.
  it('keeps an unreported command across an outage, and confirms without the old value', () => {
    const text = JSON.stringify(room());
    expect(text).toContain("k=(st.get('k', '') if stand_down == 'offline' and not st.get('ok') else '')");
    expect(text).toContain('dict(out.st, ok=1, l=[]) if wait.completed else out.st');
  });

  it('is the only automation of its zone to run at a time and ticks every minute', () => {
    expect(room().mode).toBe('queued');
    expect((room().triggers as Node[]).map((t) => t.trigger)).toEqual(['state', 'time_pattern', 'homeassistant']);
    expect((room().triggers as Node[])[1]!.minutes).toBe('/1');
  });

  it('interpolates the offline cutoffs from the one place they live', () => {
    const t = roomDecisionTemplate('F');
    expect(t).toContain(
      `inp.now - seen > ${ROOM_OFFLINE.idleMin * 60} or (running and inp.now - ref > ${ROOM_OFFLINE.runningMin * 60})`,
    );
    expect(t).toContain('{% set ref = [seen, run] | max %}');
  });

  it('works in the install units', () => {
    expect(roomDecisionTemplate('C')).toContain('inp.r < 4 or inp.r > 43');
    expect(roomDecisionTemplate('C')).toContain('cool - heat < 1.5');
  });

  it('carries the room maps, and only the configured last_seen companions', () => {
    const row = forEach(room())[0]!;
    expect(row.rooms).toEqual(['sensor.room_a_temperature']);
    expect(row.names).toEqual(['Room A']);
    expect(row.seens).toEqual({ 'sensor.room_a_temperature': 'sensor.room_a_last_seen' });
  });

  it('strips quotes from a hand-edited preset so the gate cannot be broken', () => {
    const t = String((byAlias(room(ZONES[0]!, "aw'ay"), 'Read the stored state')!.variables as Node).stand_down);
    expect(t).toContain("== 'away'");
    expect(t.match(/'/g)!.length % 2).toBe(0);
  });
});

describe('inventory', () => {
  it('steering adds the helpers, the room helpers for sensor zones, and one automation per sensor zone', () => {
    const base = new Set(inventoryFor(canonicalInput({ zones: STEERING_ZONES })).map((o) => o.id));
    const added = inventoryFor(canonicalInput(STEER))
      .filter((o) => !base.has(o.id))
      .map((o) => o.id);
    expect(added.sort()).toEqual(
      [
        ...['zone_one', 'zone_two', 'zone_three'].flatMap((z) => [
          `input_select.climate_${z}_target_room`,
          `schedule.climate_${z}_sensor_schedule`,
        ]),
        ...['zone_one', 'zone_two'].flatMap((z) => [
          `input_text.climate_${z}_room_state`,
          `input_text.climate_${z}_room_hold`,
          `automation:climate_mzcs_room_${z}`,
        ]),
        'input_number.climate_steer_max_offset',
      ].sort(),
    );
  });

  it('target_room options derive from the room sensors; a room-less zone gets only Thermostat', () => {
    const inv = inventoryFor(canonicalInput(STEER));
    const spec = (id: string) => inv.find((o) => o.id === id)!.spec as Record<string, unknown>;
    expect(spec('input_select.climate_zone_one_target_room').options).toEqual(['Thermostat', 'Room A', 'Room B']);
    expect(spec('input_select.climate_zone_three_target_room').options).toEqual(['Thermostat']);
  });

  it('room sensors change NOTHING without steering', () => {
    // The rooms field is built only under the flag, so a config that merely
    // HAS room sensors provisions and signs byte-identically to one without.
    expect(inventoryFor(canonicalInput({ zones: STEERING_ZONES }))).toEqual(inventoryFor(canonicalInput()));
  });
});

describe('QA-E4: room label sanitization (steeringRooms is THE single builder)', () => {
  it('a room named "Thermostat" cannot defeat the not-steering sentinel', () => {
    expect(steeringRooms([{ entity: 'sensor.room_a_temperature', name: 'Thermostat' }])).toEqual([
      { label: 'sensor.room_a_temperature', entity: 'sensor.room_a_temperature' },
    ]);
    expect(steeringRooms([{ entity: 'sensor.room_a_temperature', name: '  thermostat ' }])).toEqual([
      { label: 'sensor.room_a_temperature', entity: 'sensor.room_a_temperature' },
    ]);
  });

  it('duplicate labels fall back to the entity id; duplicate entities are dropped', () => {
    expect(
      steeringRooms([
        { entity: 'sensor.room_a_temperature', name: 'Same' },
        { entity: 'sensor.room_b_temperature', name: 'Same' },
        { entity: 'sensor.room_a_temperature', name: 'Again' },
      ]),
    ).toEqual([
      { label: 'Same', entity: 'sensor.room_a_temperature' },
      { label: 'sensor.room_b_temperature', entity: 'sensor.room_b_temperature' },
    ]);
  });

  it('the label rule has ONE implementation - no hand-copy of `name ?? entity` outside it (QA INFO-6)', () => {
    expect((CARD_SRC.match(/name \?\? r\.entity/g) ?? []).length, 'card').toBe(0);
    expect((PROVISIONING_SRC.match(/name \?\? r\.entity/g) ?? []).length, 'provisioning').toBe(1);
  });
});
