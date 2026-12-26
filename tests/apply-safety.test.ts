import { describe, it, expect } from 'vitest';
import { FakeHa, type HaDump } from './fixtures/fake-ha';
import install from './fixtures/install-0717.json';
import { applyFailureText, executePlan, execContextFor } from '../src/provision-exec';
import { fetchExisting } from '../src/registry-read';
import { withModeSeeds, zonesLeftOff } from '../src/lib/mode-migration';
import { actionable, buildDesired, plan, provisionInputFromConfig, sharedThermostats } from '../src/lib/provisioning';
import { defaultSchedules } from '../src/lib/default-schedules';
import { slugify } from '../src/lib/naming';
import { normalizeCardConfig, resolveUnits, type MzcsCardConfig } from '../src/types';
import type { HassLike } from '../src/ha-types';

/** Whole Applies against the stateful fake: what is left standing afterwards. */
type Cfg = Record<string, any>;
const old = { cfg: install.card_config as unknown as Cfg, ha: install.ha as unknown as HaDump };
const NOW = new Date(2026, 6, 15, 10, 0);
const ENGINE = 'climate_mzcs_engine';
const same = (h: HassLike) => h;

function inputOf(raw: Cfg) {
  const cfg = normalizeCardConfig(raw as unknown as MzcsCardConfig);
  return provisionInputFromConfig(
    { ...cfg, prefix: cfg.prefix ?? 'climate', units: resolveUnits(cfg) },
    defaultSchedules(cfg.zones.map((z) => slugify(z.name)), resolveUnits(cfg)),
    slugify,
  );
}
async function preview(ha: FakeHa, raw: Cfg) {
  const input = inputOf(raw);
  const existing = await fetchExisting(ha.hass(), input.prefix, input.zones.map((z) => z.slug), input.seasons.map((s) => String(s.key)));
  const seeded = withModeSeeds(input, existing);
  return { input, existing, notes: seeded.seedNotes, plan: plan(buildDesired(seeded), existing) };
}
async function apply(ha: FakeHa, raw: Cfg, wrap: (h: HassLike) => HassLike = same) {
  const p = await preview(ha, raw);
  const log: string[] = [];
  const result = await executePlan(wrap(ha.hass()), p.plan, execContextFor(p.input, (l) => log.push(l)));
  return { ...p, log, result };
}
async function teardown(ha: FakeHa, raw: Cfg) {
  const { input, existing } = await preview(ha, raw);
  const rank: Record<string, number> = { automation: 0, template_sensor: 1, stats_sensor: 1, schedule: 2, helper: 3 };
  const p = plan([], existing);
  p.delete.sort((a, b) => rank[a.kind]! - rank[b.kind]!);
  return executePlan(ha.hass(), p, execContextFor(input, () => {}));
}
const rooms = (steering: boolean, over: Cfg = {}): Cfg => ({
  type: 'x',
  prefix: 'climate',
  zones: [
    { entity: 'climate.a', name: 'Upstairs', room_sensors: ['sensor.bed'] },
    { entity: 'climate.c', name: 'Studio' },
  ],
  features: { steering },
  ...over,
});
async function installed(cfg: Cfg): Promise<FakeHa> {
  const ha = new FakeHa(undefined, NOW);
  for (const id of ['climate.a', 'climate.c']) ha.set(id, 'cool', { temperature: 75 });
  ha.set('sensor.bed', '75');
  expect((await apply(ha, cfg)).result.ok).toBe(true);
  return ha;
}
const engineText = (ha: FakeHa) => JSON.stringify(ha.dump().automations[ENGINE]);
const left = (ha: FakeHa, part: string) => Object.keys(ha.dump().states).filter((id) => id.includes(part));
const edit = (ha: FakeHa) => {
  const d = ha.dump();
  d.automations[ENGINE]!.actions = [{ action: 'notify.notify' }];
  return new FakeHa(d, NOW);
};

describe('an old automation without the label', () => {
  it('is brought up to date in the Apply that deletes what it reads', async () => {
    const dump = structuredClone(old.ha);
    for (const [id, st] of Object.entries(dump.states)) if (st.attributes.id === ENGINE) dump.registry[id]!.labels = [];
    const ha = new FakeHa(dump, NOW);
    const r = await apply(ha, old.cfg);
    expect(r.plan.adopt.map((a) => a.id)).toContain(`automation:${ENGINE}`);
    expect(r.result.ok, r.log.join('\n')).toBe(true);
    expect(engineText(ha)).not.toContain('input_select.climate_season');
    expect(actionable((await preview(ha, old.cfg)).plan)).toEqual([]);
  });

  it('keeps everything it reads when it was edited by hand', async () => {
    const dump = structuredClone(old.ha);
    for (const [id, st] of Object.entries(dump.states)) if (st.attributes.id === ENGINE) dump.registry[id]!.labels = [];
    dump.automations[ENGINE]!.alias = 'mine';
    const ha = new FakeHa(dump, NOW);
    const r = await apply(ha, old.cfg);
    expect(r.result.ok).toBe(false);
    expect(ha.dump().automations[ENGINE]!.alias).toBe('mine');
    expect(left(ha, 'schedule.climate_upstairs_summer')).toHaveLength(2);
    expect(left(ha, 'input_select.climate_season').length).toBeGreaterThan(0);
  });
});

describe('room control switched off', () => {
  it('changes nothing while the engine that must take over is edited by hand', async () => {
    const ha = edit(await installed(rooms(true)));
    const before = ha.dump();
    const r = await apply(ha, rooms(false));
    expect(r.result).toMatchObject({ ok: false, deleted: 0, created: 0, updated: 0 });
    expect(ha.dump().automations).toEqual(before.automations);
    expect(ha.dump().states).toEqual(before.states);
    expect(r.log.join('\n')).toMatch(/REFUSED: .*upstairs.*edited by hand/);
  });

  it('applies the schedule again at once instead of keeping the shifted setpoint', async () => {
    const ha = await installed(rooms(true));
    ha.set('input_text.climate_upstairs_applied_block', 'cool|Day|cool|78|None');
    ha.set('input_text.climate_studio_applied_block', 'cool|Day|cool|78|None');
    expect((await apply(ha, rooms(false))).result.ok).toBe(true);
    expect(ha.dump().states['input_text.climate_upstairs_applied_block']!.state).toBe('');
    // A zone that never had room control keeps its marker, and so any hand change.
    expect(ha.dump().states['input_text.climate_studio_applied_block']!.state).toBe('cool|Day|cool|78|None');
  });

  it('does not claim a rollback when the room automations were removed and stay removed', async () => {
    const ha = await installed(rooms(true));
    const r = await apply(ha, rooms(false), (h) => ({
      ...h,
      callApi: (m, p, d) => (m === 'POST' && p.endsWith(ENGINE) ? Promise.reject(new Error('boom')) : h.callApi!(m, p, d)) as never,
    }));
    expect(r.result.ok).toBe(false);
    expect(applyFailureText(r.log)).not.toContain('was rolled back');
  });
});

describe('a room-controlled zone leaves the config', () => {
  const on = async () => {
    const ha = await installed(rooms(true));
    ha.set('input_boolean.climate_upstairs_enabled', 'on');
    return ha;
  };
  const other = (ha: FakeHa) => {
    ha.set('input_boolean.climate_house_upstairs_enabled', 'on');
    ha.set('automation.house', 'on', { id: 'climate_house_mzcs_room_upstairs' });
    return ha;
  };

  it('removing it deletes all its objects, and adding it back starts switched off', async () => {
    const ha = other(await on());
    const less = rooms(true, { zones: [rooms(true).zones[1]] });
    expect((await apply(ha, less)).result.ok).toBe(true);
    expect(left(ha, 'climate_upstairs')).toEqual([]);
    expect(left(ha, 'climate_house')).toHaveLength(1);
    expect((await apply(ha, rooms(true))).result.ok).toBe(true);
    expect(ha.dump().states['input_boolean.climate_upstairs_enabled']!.state).toBe('off');
  });

  it('renaming it replaces its objects', async () => {
    const ha = await on();
    const zones = rooms(true).zones;
    expect((await apply(ha, rooms(true, { zones: [{ ...zones[0], name: 'Upper' }, zones[1]] }))).result.ok).toBe(true);
    expect(left(ha, 'climate_upstairs')).toEqual([]);
    expect(left(ha, 'climate_upper').length).toBeGreaterThan(10);
  });

  it('teardown finds its objects after the zone left the config', async () => {
    const ha = await on();
    await teardown(ha, rooms(true, { zones: [rooms(true).zones[1]] }));
    expect(left(ha, 'climate_')).toEqual([]);
  });

  it('an automation without the label makes no zone claimable', async () => {
    const ha = await installed(rooms(false));
    ha.set('automation.mine', 'on', { id: 'climate_mzcs_room_attic' });
    ha.set('input_boolean.climate_attic_enabled', 'on');
    const p = await preview(ha, rooms(false));
    expect(p.existing.map((e) => e.id)).not.toContain('input_boolean.climate_attic_enabled');
  });
});

describe('upgrade when a season is no longer in the config', () => {
  const winter = (old.ha.collections.schedule as Array<Record<string, any>>).find((s) => s.id === 'climate_upstairs_winter')!;
  const temps = (rows: any[]) => rows.map((r) => [r.from, r.data.heat_temp]);
  const season = (key: string) => old.cfg.seasons.find((s: Cfg) => s.key === key);
  const cases: Array<[string, Cfg]> = [
    ['removed', { ...old.cfg, seasons: [season('summer')] }],
    ['re-keyed', { ...old.cfg, seasons: [season('summer'), { ...season('winter'), key: 'cold' }] }],
  ];
  for (const [what, cfg] of cases)
    it(`${what}: its rows still seed the schedule for their mode`, async () => {
      const ha = new FakeHa(old.ha, NOW);
      const r = await apply(ha, cfg);
      expect(r.result.ok, r.log.join('\n')).toBe(true);
      const heat = ha.dump().collections.schedule!.find((s) => s.id === 'climate_upstairs_heat')! as Cfg;
      expect(temps(heat.monday)).toEqual(temps(winter.monday));
      expect(r.notes.join('\n')).not.toContain('Upstairs Heat: starts from the default');
    });

  it('a season still in the config wins over one that left it', async () => {
    const ha = new FakeHa(old.ha, NOW);
    const full = await preview(ha, old.cfg);
    const less = await preview(ha, cases[0]![1]);
    const cool = (p: typeof full) => p.plan.create.find((a) => a.id === 'schedule.climate_upstairs_cool');
    expect(cool(less)).toEqual(cool(full));
  });

  it('the left-off warning also works for a config that never named its seasons', () => {
    const states = {
      'climate.a': { state: 'off' },
      'input_boolean.climate_upstairs_enabled': { state: 'on' },
      'input_text.climate_upstairs_applied_block': { state: 'Summer|Away|off|None|None' },
    };
    const zones = [{ slug: 'upstairs', name: 'Upstairs', entity: 'climate.a' }];
    expect(zonesLeftOff(states, 'climate', zones, undefined, [{ id: 'schedule.climate_upstairs_summer' }])).toEqual(['Upstairs']);
  });
});

describe('deletes only what it can identify', () => {
  /** The registry stops answering once Apply starts deleting. */
  const deaf = (h: HassLike): HassLike => {
    let deleting = false;
    return {
      ...h,
      callWS: async (msg) => {
        if (/get_entries$/.test(String(msg.type)) && (deleting ||= (msg.entity_ids as string[])[0] === 'schedule.climate_studio_heat')) throw new Error('timeout');
        return h.callWS!(msg);
      },
    } as HassLike;
  };

  it('stops when the registry cannot say which schedule an entity is', async () => {
    const d = (await installed(rooms(false))).dump();
    // The user kept the old schedule under a new name, and gave its id to another one.
    d.registry['schedule.personal'] = { ...d.registry['schedule.climate_studio_heat']!, labels: [] };
    d.states['schedule.personal'] = d.states['schedule.climate_studio_heat']!;
    d.collections.schedule!.push({ ...d.collections.schedule!.find((s) => s.id === 'climate_studio_heat')!, id: 'other' });
    d.registry['schedule.climate_studio_heat'] = { unique_id: 'other', labels: ['mzcs'] };
    const ha = new FakeHa(d, NOW);
    const less = rooms(false, { zones: [rooms(false).zones[0], { ...rooms(false).zones[1], modes: ['cool'] }] });
    const r = await apply(ha, less, deaf);
    expect(r.result.ok).toBe(false);
    expect(ha.dump().collections.schedule!.map((s) => s.id)).toContain('climate_studio_heat');
  });

  it('keeps an object whose label was removed after the preview', async () => {
    const ha = await installed(rooms(false));
    const less = rooms(false, { zones: [rooms(false).zones[0], { ...rooms(false).zones[1], modes: ['cool'] }] });
    const p = await preview(ha, less);
    await ha.hass().callWS!({ type: 'config/entity_registry/update', entity_id: 'schedule.climate_studio_heat', labels: [] });
    const log: string[] = [];
    await executePlan(ha.hass(), p.plan, execContextFor(p.input, (l) => log.push(l)));
    expect(left(ha, 'schedule.climate_studio_heat')).toContain('schedule.climate_studio_heat');
    expect(log.join('\n')).toContain('KEEP schedule.climate_studio_heat');
  });
});

describe('first Apply', () => {
  it('fails and undoes itself when a new zone switch cannot be switched off', async () => {
    const ha = new FakeHa(undefined, NOW);
    ha.set('climate.a', 'cool');
    const r = await apply(ha, rooms(false), (h) => ({
      ...h,
      callService: (d, s, data) => (d === 'input_boolean' ? Promise.reject(new Error('boom')) : h.callService(d, s, data)),
    }));
    expect(r.result.ok).toBe(false);
    expect(left(ha, 'input_boolean.')).toEqual([]);
    expect(ha.dump().automations).toEqual({});
  });

  for (const name of ['Küche', 'Étage'])
    it(`works for a zone called ${name}`, async () => {
      const ha = new FakeHa(undefined, NOW);
      ha.set('climate.a', 'cool');
      const cfg = rooms(false, { zones: [{ entity: 'climate.a', name }] });
      const r = await apply(ha, cfg);
      expect(r.result.ok, r.log.join('\n')).toBe(true);
      expect(actionable((await preview(ha, cfg)).plan)).toEqual([]);
    }, 20_000);

  it('refuses a zone name with no usable letter or digit, by name', () => {
    expect(() => buildDesired(inputOf(rooms(false, { zones: [{ entity: 'climate.a', name: '客厅' }] })))).toThrow(/客厅.*letter or digit/);
  });

  it('names a thermostat used by two zones', () => {
    const z = (name: string, entity: string) => ({ name, entity });
    expect(sharedThermostats([z('Day', 'climate.a'), z('Den', 'climate.b'), z('Night', 'climate.a'), z('New', ''), z('New 2', '')])).toEqual([
      { entity: 'climate.a', zones: ['Day', 'Night'] },
    ]);
  });
});
