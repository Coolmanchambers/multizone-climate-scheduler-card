import { describe, it, expect } from 'vitest';
import { FakeHa, COLLECTIONS, type HaDump } from './fixtures/fake-ha';
import install from './fixtures/install-0717.json';
import { buildApplySnapshot, type ApplySnapshot } from '../src/apply-snapshot';
import { applyFailureText, executePlan, execContextFor } from '../src/provision-exec';
import { fetchExisting } from '../src/registry-read';
import { withModeSeeds, zonesLeftOff } from '../src/lib/mode-migration';
import { buildDesired, provisionInputFromConfig, plan, actionable, type Plan } from '../src/lib/provisioning';
import { defaultSchedules } from '../src/lib/default-schedules';
import { slugify } from '../src/lib/naming';
import { normalizeCardConfig, resolveUnits, type MzcsCardConfig } from '../src/types';

/**
 * v0.7.17 (stable, seasons) straight to 0.8.0. The starting install was written
 * by v0.7.17's own executor (scripts/capture-install.ts), not by today's code.
 */
const cfg = normalizeCardConfig(install.card_config as unknown as MzcsCardConfig);
const start = install.ha as unknown as HaDump;
const input = provisionInputFromConfig(
  { ...cfg, prefix: 'climate', units: resolveUnits(cfg) },
  defaultSchedules(cfg.zones.map((z) => slugify(z.name)), resolveUnits(cfg)),
  slugify,
);
const read = (ha: FakeHa) => fetchExisting(ha.hass(), input.prefix, input.zones.map((z) => z.slug), input.seasons.map((s) => String(s.key)));

async function preview(ha: FakeHa) {
  const existing = await read(ha);
  const seeded = withModeSeeds(input, existing);
  return { existing, notes: seeded.seedNotes, plan: plan(buildDesired(seeded), existing) };
}

async function upgrade(ha: FakeHa) {
  const p = await preview(ha);
  const snapshot = await buildApplySnapshot(ha.hass(), p.existing, { prefix: 'climate', cardVersion: 'test', cardConfig: cfg });
  const log: string[] = [];
  const result = await executePlan(ha.hass(), p.plan, execContextFor(input, (l) => log.push(l)));
  return { ...p, snapshot, log, result };
}

const ids = (p: Plan, op: 'create' | 'update' | 'delete' | 'adopt') => p[op].map((a) => a.id).sort();
const item = (d: HaDump, id: string) => d.collections.schedule!.find((i) => i.id === id)!;
const brief = (rows: unknown) =>
  (rows as Array<{ from: string; to: string; data: Record<string, unknown> }>).map((r) =>
    [r.from.slice(0, 5), r.to.slice(0, 5), r.data.block, r.data.cool_temp ?? null, r.data.heat_temp ?? null].join(' '),
  );

const SEASON_OBJECTS = [
  'input_number.climate_season_confirm_days',
  'input_number.climate_season_dwell_days',
  'input_select.climate_season',
  'input_select.climate_season_mode',
  'sensor.climate_next_block',
  ...['upstairs', 'downstairs', 'studio'].flatMap((z) => ['summer', 'winter'].flatMap((s) => [`schedule.climate_${z}_${s}`, `schedule.climate_${z}_${s}_holiday`])),
].sort();

describe('upgrade from a real v0.7.17 install with seasons', () => {
  it('deletes the season objects and nothing else', async () => {
    const ha = new FakeHa(start, new Date(2026, 6, 15, 10, 0));
    const before = ha.dump();
    const r = await upgrade(ha);
    expect(r.result.ok, r.log.join('\n')).toBe(true);
    expect(ids(r.plan, 'delete')).toEqual(SEASON_OBJECTS);
    const after = ha.dump();
    expect(Object.keys(before.states).filter((id) => !(id in after.states)).sort()).toEqual(SEASON_OBJECTS);
    expect(Object.keys(before.automations).filter((id) => !(id in after.automations))).toEqual([]);
    // Zone switches and thermostats are left as they were.
    for (const id of Object.keys(before.states).filter((i) => /^(climate|input_boolean|weather|binary_sensor)\./.test(i)))
      expect(after.states[id], id).toEqual(before.states[id]);
  });

  it('carries hand-edited rows into the right mode schedules', async () => {
    const ha = new FakeHa(start, new Date(2026, 6, 15, 10, 0));
    const r = await upgrade(ha);
    const d = ha.dump();
    const up = item(d, 'climate_upstairs_cool');
    expect(brief(up.monday)).toEqual(['00:00 06:30 Sleep 75 ', '06:30 09:00 Wake 77 ', '09:00 16:15 Away 82 ', '16:15 24:00 Evening 76 ']);
    expect(brief(up.sunday)).toEqual(['00:00 08:00 Sleep 75 ', '08:00 24:00 Home 77 ']);
    expect(brief(item(d, 'climate_upstairs_heat').friday)).toEqual(['00:00 06:00 Sleep  63', '06:00 24:00 Day  69']);
    // The custom holiday rows stay the zone's own.
    expect(brief(item(d, 'climate_upstairs_cool_holiday').monday)).toEqual(['00:00 10:00 Lie in 74 ', '10:00 24:00 Holiday 79 ']);
    // An off row leaves a gap; a heat_cool row gives each schedule its own temperature.
    expect(brief(item(d, 'climate_downstairs_cool').monday)).toEqual(['00:00 09:00 Morning 76 ', '15:00 24:00 Evening 77 ']);
    expect(brief(item(d, 'climate_downstairs_cool').saturday)).toEqual(['00:00 24:00 Weekend 78 ']);
    expect(brief(item(d, 'climate_downstairs_heat_cool').saturday)).toEqual(['00:00 24:00 Weekend 78 68']);
    expect(r.notes).toContain('Downstairs Cool: 5 row(s) dropped (no cool temperature, or off)');
  });

  it('the second preview is all Unchanged', async () => {
    const ha = new FakeHa(start, new Date(2026, 6, 15, 10, 0));
    await upgrade(ha);
    const again = await preview(ha);
    expect(actionable(again.plan)).toEqual([]);
    expect(again.plan.noop.length).toBe(buildDesired(input).length);
  });

  it('the snapshot puts every deleted or rewritten object back as it was', async () => {
    const ha = new FakeHa(start, new Date(2026, 6, 15, 10, 0));
    const r = await upgrade(ha);
    await restore(ha, r.snapshot);
    const now = ha.dump();
    for (const c of COLLECTIONS)
      for (const was of start.collections[c]!) expect(now.collections[c]!.find((i) => i.id === was.id), `${c}.${String(was.id)}`).toEqual(was);
    for (const [uid, was] of Object.entries(start.automations)) expect(now.automations[uid], uid).toEqual(was);
    // The one object the file cannot hold: a flow-created sensor. The old card recreates it.
    const missing = Object.keys(start.states).filter((id) => !(id in now.states));
    expect(missing).toEqual(['sensor.climate_next_block']);
    for (const id of SEASON_OBJECTS.filter((i) => i !== 'sensor.climate_next_block')) {
      expect(now.states[id]!.state, id).toBe(start.states[id]!.state);
      expect(now.registry[id]!.labels, id).toEqual(['mzcs']);
    }
  });
});

/** docs/apply-snapshot.md "Restoring by hand", step by step, from the file's JSON. */
async function restore(ha: FakeHa, file: ApplySnapshot): Promise<void> {
  const snap = JSON.parse(JSON.stringify(file)) as ApplySnapshot;
  for (const o of snap.objects) {
    const h = ha.hass();
    if (o.id.startsWith('automation:')) {
      await h.callApi!('POST', `config/automation/config/${o.id.slice('automation:'.length)}`, o.config);
      continue;
    }
    if (!o.config || h.states[o.id]) continue; // a sensor, or an object the Apply left in place
    const [domain, objectId] = o.id.split('.') as [string, string];
    const { id: _id, ...config } = o.config;
    // HA makes the id from the name: create under the id, then set the display name.
    await h.callWS!({ type: `${domain}/create`, ...config, name: objectId });
    await h.callWS!({ type: `${domain}/update`, [`${domain}_id`]: objectId, ...config });
    if (domain === 'input_select') await ha.hass().callService(domain, 'select_option', { entity_id: o.id, option: o.state });
    if (domain === 'input_number') await ha.hass().callService(domain, 'set_value', { entity_id: o.id, value: o.state });
    await h.callWS!({ type: 'config/entity_registry/update', entity_id: o.id, labels: ['mzcs'] });
  }
}

describe('upgrade warning: left off by an old off block', () => {
  it('names a thermostat an old off block turned off, and only then', async () => {
    const ha = new FakeHa(start, new Date(2026, 6, 15, 10, 0));
    const zones = cfg.zones.map((z) => ({ slug: slugify(z.name), name: z.name, entity: z.entity }));
    const p = (await preview(ha)).plan;
    const warned = (deletes = p.delete) => zonesLeftOff(ha.hass().states, 'climate', zones, input.seasons, deletes);
    const marker = 'input_text.climate_downstairs_applied_block';
    expect(warned()).toEqual([]);
    ha.set('climate.zone_b', 'off');
    ha.set('input_boolean.climate_downstairs_enabled', 'on');
    // Off by hand during a normal block, even one named "off": not our doing.
    ha.set(marker, 'Summer|off|cool|78|None');
    expect(warned()).toEqual([]);
    ha.set(marker, 'Summer|Siesta|off|None|None');
    expect(warned()).toEqual(['Downstairs']);
    // A holiday copy's row leaves the same record; a name with "off" in it does not confuse it.
    ha.set(marker, 'Winter|Holiday off|off|None|None');
    expect(warned()).toEqual(['Downstairs']);
    // Card control off: the old engine would not have turned it back on either.
    ha.set('input_boolean.climate_downstairs_enabled', 'off');
    expect(warned()).toEqual([]);
    ha.set('input_boolean.climate_downstairs_enabled', 'on');
    // Already turned back on, or nothing left to upgrade: no warning.
    expect(warned([])).toEqual([]);
    ha.set('climate.zone_b', 'cool');
    expect(warned()).toEqual([]);
  });
});

describe('the summary line of a failed Apply is true', () => {
  /** Apply the upgrade with one websocket command failing from its nth call on. */
  async function failing(type: string) {
    const ha = new FakeHa(start, new Date(2026, 6, 15, 10, 0));
    const { plan: p } = await preview(ha);
    const hass = ha.hass();
    const inner = hass.callWS!;
    let n = 0;
    hass.callWS = async (msg) => {
      if (msg.type === type && ++n > 1) throw new Error('boom');
      return inner(msg);
    };
    const log: string[] = [];
    const result = await executePlan(hass, p, execContextFor(input, (l) => log.push(l)));
    expect(result.ok).toBe(false);
    const made = p.create.filter((a) => a.id in ha.dump().states).length;
    return { made, planned: p.create.length, text: applyFailureText(log) };
  }

  it('delete phase: says the new objects are kept, and they are', async () => {
    const r = await failing('schedule/delete');
    expect(r.made).toBe(r.planned);
    expect(r.text).toContain('is kept');
    expect(r.text).not.toContain('rolled back');
  });

  it('create phase: says it was rolled back, and it was', async () => {
    const r = await failing('schedule/create');
    expect(r.made).toBe(0);
    expect(r.text).toContain('rolled back');
  });

  it('a refusal claims neither', () => {
    const t = applyFailureText(['ERROR during delete: boom', 'REFUSED: the old steering automation could not be removed']);
    expect(t).not.toMatch(/rolled back|is kept/);
  });
});
