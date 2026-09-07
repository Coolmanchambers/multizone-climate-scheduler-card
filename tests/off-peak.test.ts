import { describe, it, expect } from 'vitest';
import { canonicalInput, allPayloads, inventoryFor, VARIANTS } from './fixtures/canonical-config';

const BASE = "{{ season ~ '|' ~ blk ~ '|' ~ blk_mode ~ '|' ~ blk_cool ~ '|' ~ blk_heat }}";
import { engineAutomation, type ZoneRef } from '../src/lib/automation-payloads';
import type { ProvisionSeason } from '../src/lib/provisioning';

/**
 * Item 7 - the off-peak day entity, and what is left of "off-peak comfort".
 *
 * 0.7.5 - 0.7.11 the engine shifted every applied setpoint toward comfort by
 * an offset helper on off-peak days. 0.7.12 retired the offset (maintainer,
 * 2026-09-07): the per-zone holiday source (item 63) decides WHICH rows an
 * off-peak day runs, and whatever it picks runs AS WRITTEN. What remains of
 * item 7 on the engine side:
 *   1. default output byte-identical when the entity is absent;
 *   2. an off-peak install applies the resolved block's own values - the
 *      legacy expressions, no adjustment step, no marker suffix;
 *   3. a missing/unavailable entity reads as a normal day (the resolution
 *      step is pinned in holiday.test.ts).
 *
 * Safety-critical strings are pinned EXACTLY (substring checks on boolean
 * templates are banned on this project - QA NEW-1).
 */

const ZONES: ZoneRef[] = [
  { slug: 'zone_one', name: 'Zone One', climate: 'climate.zone_one' },
  { slug: 'zone_two', name: 'Zone Two', climate: 'climate.zone_two' },
];
const SEASONS: ProvisionSeason[] = [
  { key: 'summer', name: 'Summer', default_mode: 'cool' },
  { key: 'winter', name: 'Winter', default_mode: 'heat_cool' },
];

type Node = Record<string, unknown>;
const OFF_PEAK = { features: { off_peak_entity: 'binary_sensor.off_peak_today' } };

function zoneSeq(payload: Node): Node[] {
  const actions = payload.actions as Node[];
  const rep = actions.find((a) => a.repeat) as Node;
  return (rep.repeat as { sequence: Node[] }).sequence;
}
function adjustStep(payload: Node): Node | undefined {
  return zoneSeq(payload).find((s) => String(s.alias).startsWith('Compute the applied setpoints'));
}
function markStep(payload: Node): Node {
  return zoneSeq(payload).find((s) => String(s.alias) === 'Compute the applied-block marker') as Node;
}
function applyChoose(payload: Node): Node[] {
  return (zoneSeq(payload).find((s) => String(s.alias).startsWith('Apply the block')) as Node).choose as Node[];
}

describe('spec §7.1 - the default engine is byte-identical when off-peak is absent', () => {
  it('a null entity and an omitted argument produce the same payload', () => {
    expect(engineAutomation('climate', ZONES, SEASONS, 'eco', null)).toEqual(
      engineAutomation('climate', ZONES, SEASONS, 'eco'),
    );
  });

  it('a blank or quote-only entity falls back to the legacy output entirely', () => {
    // Sanitization strips quotes/backslashes the way the eco preset does; an
    // entity that sanitizes to nothing must not emit a half-configured seam.
    const base = engineAutomation('climate', ZONES, SEASONS, 'eco');
    for (const junk of ['', '   ', "'\"\\"]) {
      expect(engineAutomation('climate', ZONES, SEASONS, 'eco', junk), JSON.stringify(junk)).toEqual(base);
    }
  });

  it('the default fixture emits NO adjustment step; its marker is the composed form without the op suffix', () => {
    const eng = allPayloads(canonicalInput())['climate_mzcs_engine'] as Node;
    expect(adjustStep(eng)).toBeUndefined();
    // 0.7.7: the legacy seam emits its own marker step (season|block|mode|
    // cool|heat); off-peak's step below appends the applied adjustment.
    const markStep = zoneSeq(eng).find((s) => String(s.alias) === 'Compute the applied-block marker') as Node;
    expect((markStep.variables as Node).mark).toBe(
      "{{ season ~ '|' ~ blk ~ '|' ~ blk_mode ~ '|' ~ blk_cool ~ '|' ~ blk_heat }}",
    );
    const record = zoneSeq(eng).find((s) => s.action === 'input_text.set_value') as Node;
    expect((record.data as Node).value).toBe('{{ mark }}');
  });
});

describe('0.7.12 - an off-peak install applies the resolved block AS WRITTEN', () => {
  const eng = allPayloads(canonicalInput(OFF_PEAK))['climate_mzcs_engine'] as Node;

  it('emits NO adjustment step, and no adj/app_* variable anywhere in the engine', () => {
    expect(adjustStep(eng)).toBeUndefined();
    const text = JSON.stringify(eng);
    for (const gone of ['adj', 'hc_adj', 'app_cool', 'app_heat', 'app_hi', 'app_lo', 'off_peak_offset', "'|op'"]) {
      expect(text, gone).not.toContain(gone);
    }
  });

  it('the marker is the legacy composed content, with no |op suffix, computed after the block read and before the gate', () => {
    expect((markStep(eng).variables as Node).mark).toBe(BASE);
    const record = zoneSeq(eng).find((s) => s.action === 'input_text.set_value') as Node;
    expect((record.data as Node).value).toBe('{{ mark }}');
    const aliases = zoneSeq(eng).map((s) => String(s.alias ?? s.action ?? ''));
    const resolve = aliases.findIndex((a) => a.startsWith("Resolve today's schedule"));
    const read = aliases.findIndex((a) => a.startsWith("Read this zone's"));
    const mark = aliases.findIndex((a) => a === 'Compute the applied-block marker');
    const gate = aliases.findIndex((a) => a.startsWith('Skip when zone disabled'));
    expect(resolve).toBe(0);
    expect(read).toBe(resolve + 1);
    expect(mark).toBe(read + 1);
    expect(gate).toBe(mark + 1);
  });

  it('the block read uses the resolved schedule (`sched`), not the season id', () => {
    const read = zoneSeq(eng).find((s) => String(s.alias).startsWith("Read this zone's")) as Node;
    expect(read.variables).toEqual({
      blk: "{{ state_attr(sched, 'block') }}",
      blk_mode: "{{ state_attr(sched, 'mode') }}",
      blk_cool: "{{ state_attr(sched, 'cool_temp') }}",
      blk_heat: "{{ state_attr(sched, 'heat_temp') }}",
    });
  });

  it('heat_cool writes the block pair and the single target writes the block value - the legacy expressions', () => {
    const choose = applyChoose(eng);
    const dual = (choose[0]!.sequence as Node[])[0] as Node;
    expect(dual.data).toEqual({
      target_temp_high: '{{ blk_cool }}',
      target_temp_low: '{{ blk_heat }}',
      hvac_mode: 'heat_cool',
    });
    // Item 62: the single-target branch is [mode-if-differs, temperature].
    const single = (choose[2]!.sequence as Node[])[1] as Node;
    expect((single.data as Node).temperature).toBe(
      "{{ blk_heat if blk_mode == 'heat' else (blk_cool if blk_cool is not none else blk_heat) }}",
    );
    expect((single.data as Node).hvac_mode).toBeUndefined();
  });

  it('the per-zone sequence differs from the default engine ONLY by the resolution step and the schedule expression', () => {
    const base = allPayloads(canonicalInput())['climate_mzcs_engine'] as Node;
    const strip = (p: Node) =>
      zoneSeq(p)
        .filter((s) => !String(s.alias).startsWith("Resolve today's schedule"))
        .map((s) => JSON.stringify(s).replace(/state_attr\(sched, /g, "state_attr('schedule.climate_' ~ repeat.item.zone ~ '_' ~ season, "));
    expect(strip(eng)).toEqual(strip(base));
  });

  it("'off' blocks are untouched - off means off (§7.2)", () => {
    const off = (applyChoose(eng)[1]!.sequence as Node[])[0] as Node;
    expect(off.action).toBe('climate.set_hvac_mode');
    expect(off.data).toEqual({ hvac_mode: 'off' });
  });

  it('the description says what the engine does now, and only on off-peak installs', () => {
    expect(String(eng.description)).toContain(
      'each zone follows the rows its holiday-source select names, as written: "Weekday rows" keeps its normal rows, any other choice runs its holiday schedule. Nothing is offset.',
    );
    expect(String(eng.description)).not.toContain('shift toward comfort');
    // The default keeps its 0.7.5 sentence verbatim: it is part of the pinned
    // default signature (engine-golden.test.ts) and moves only by intent.
    const base = allPayloads(canonicalInput())['climate_mzcs_engine'] as Node;
    expect(String(base.description)).toContain(
      'On off-peak days (per the configured entity) applied setpoints shift toward comfort by the off-peak offset helper.',
    );
  });

  it('a quoted entity id cannot break out of the Jinja string', () => {
    const p = engineAutomation('climate', ZONES, SEASONS, 'eco', "binary_sensor.off'peak");
    const resolve = zoneSeq(p).find((s) => String(s.alias).startsWith("Resolve today's schedule")) as Node;
    const opDay = String((resolve.variables as Node).op_day);
    expect(opDay).toContain("is_state('binary_sensor.offpeak', 'on')");
    expect(opDay.match(/'/g)!.length % 2).toBe(0);
  });
});

describe('no clamp against the thermostat bounds, still (maintainer decision 2026-08-30)', () => {
  // A mini-split reports min/max_temp as CELSIUS bounds against Fahrenheit
  // setpoints (measured live), so the engine never consults them. The offset
  // that once made a clamp tempting is gone; the block values are written as
  // the user wrote them.
  it('the engine never reads min_temp/max_temp', () => {
    const text = JSON.stringify(allPayloads(canonicalInput(OFF_PEAK))['climate_mzcs_engine']);
    expect(text).not.toContain('min_temp');
    expect(text).not.toContain('max_temp');
  });

  it('the retired offset helper is not desired on any variant', () => {
    for (const v of [{ name: 'default', overrides: {} }, ...VARIANTS]) {
      const ids = inventoryFor(canonicalInput(v.overrides as Parameters<typeof canonicalInput>[0])).map((o) => o.id);
      expect(ids, v.name).not.toContain('input_number.climate_off_peak_offset');
    }
  });
});

describe('inventory and cross-variant properties', () => {
  it('the pause helper is name + cap (255) in spec and seeds nothing', () => {
    const inv = inventoryFor(canonicalInput(OFF_PEAK));
    const pause = inv.find((o) => o.id === 'input_text.climate_off_peak_paused_on')!;
    expect(pause.spec).toEqual({ name: 'Climate off peak paused on', max: 255 });
    expect(pause.meta).toBeUndefined();
  });

  it('off-peak adds exactly its pause helper plus the item-63 holiday objects to the default inventory', () => {
    const base = new Set(inventoryFor(canonicalInput()).map((o) => o.id));
    const added = inventoryFor(canonicalInput(OFF_PEAK)).filter((o) => !base.has(o.id));
    expect(added.map((o) => o.id).sort()).toEqual([
      'input_select.climate_zone_one_holiday_source',
      'input_select.climate_zone_three_holiday_source',
      'input_select.climate_zone_two_holiday_source',
      'input_text.climate_off_peak_paused_on',
      'schedule.climate_zone_one_summer_holiday',
      'schedule.climate_zone_one_winter_holiday',
      'schedule.climate_zone_three_summer_holiday',
      'schedule.climate_zone_three_winter_holiday',
      'schedule.climate_zone_two_summer_holiday',
      'schedule.climate_zone_two_winter_holiday',
    ]);
  });

  it('a config that still carries the retired off_peak_offset key provisions IDENTICALLY (the key is ignored, 0.7.12)', () => {
    const plain = canonicalInput(OFF_PEAK);
    const legacy = canonicalInput({ features: { ...OFF_PEAK.features, off_peak_offset: 5 } });
    expect(allPayloads(legacy)).toEqual(allPayloads(plain));
    expect(inventoryFor(legacy)).toEqual(inventoryFor(plain));
  });

  it('off-peak composes with a custom eco preset without touching other automations', () => {
    const both = allPayloads(
      canonicalInput({ features: { ...OFF_PEAK.features, eco_preset: 'away' } }),
    );
    const eng = JSON.stringify(both['climate_mzcs_engine']);
    expect(eng).toContain("!= 'away'");
    expect(eng).toContain('mark != states(repeat.item.marker)');
    const base = allPayloads(canonicalInput());
    for (const uid of Object.keys(both)) {
      if (uid === 'climate_mzcs_engine') continue;
      expect(both[uid], uid).toEqual(base[uid]);
    }
  });
});
