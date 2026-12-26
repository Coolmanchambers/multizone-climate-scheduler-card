import { afterEach, describe, it, expect, vi } from 'vitest';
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
async function teardown(ha: FakeHa, raw: Cfg, wrap: (h: HassLike) => HassLike = same) {
  const { input, existing } = await preview(ha, raw);
  const rank: Record<string, number> = { automation: 0, template_sensor: 1, stats_sensor: 1, schedule: 2, helper: 3 };
  const p = plan([], existing);
  p.delete.sort((a, b) => rank[a.kind]! - rank[b.kind]!);
  return executePlan(wrap(ha.hass()), p, execContextFor(input, () => {}));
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

  it("never claims another card's schedules whose ids merely look like its own", async () => {
    // Prefix `climate` with a zone House, and a second card with prefix `climate_house` and a zone Heat.
    for (const steering of [true, false]) {
      const house = { entity: 'climate.a', name: 'House', modes: ['heat'], room_sensors: ['sensor.bed'] };
      const studio = rooms(true).zones[1];
      const ha = await installed(rooms(steering, { zones: [house, studio] }));
      const theirs = { type: 'x', prefix: 'climate_house', zones: [{ entity: 'climate.c', name: 'Heat', modes: ['cool'] }] };
      expect((await apply(ha, theirs)).result.ok).toBe(true);
      const before = left(ha, 'climate_house_heat_');
      expect(before).toContain('schedule.climate_house_heat_cool');
      expect((await apply(ha, rooms(steering, { zones: [studio] }))).result.ok).toBe(true);
      expect(left(ha, 'climate_house_heat_')).toEqual(before);
      expect(left(ha, 'schedule.climate_house_heat')).not.toContain('schedule.climate_house_heat');
      expect(actionable((await preview(ha, theirs)).plan)).toEqual([]);
    }
  });

  it('refuses, with nothing changed, when its switch cannot be switched off', async () => {
    const ha = await on();
    const before = ha.dump();
    const r = await apply(ha, rooms(true, { zones: [rooms(true).zones[1]] }), (h) => ({
      ...h,
      callService: (d, s, data) => (d === 'input_boolean' ? Promise.reject(new Error('boom')) : h.callService(d, s, data)),
    }));
    expect(r.result).toMatchObject({ ok: false, deleted: 0, updated: 0 });
    expect(r.log.join('\n')).toMatch(/REFUSED: .*climate_upstairs_enabled/);
    expect(ha.dump().states).toEqual(before.states);
  });

  for (const state of ['unavailable', 'unknown'])
    it(`can be removed while its switch is ${state}: the room automation writes only while it reads on`, async () => {
      const ha = await on();
      ha.set('input_boolean.climate_upstairs_enabled', state);
      // Home Assistant ignores a service call for an unavailable entity.
      const r = await apply(ha, rooms(true, { zones: [rooms(true).zones[1]] }), (h) => ({ ...h, callService: (d, s, x) => (d === 'input_boolean' ? Promise.resolve() : h.callService(d, s, x)) }));
      expect(r.result.ok, r.log.join('\n')).toBe(true);
      expect(left(ha, 'climate_upstairs')).toEqual([]);
    });

  it('a failed Apply says that the switch of a removed zone stays off', async () => {
    const ha = await on();
    const zones = [rooms(true).zones[1], { entity: 'climate.d', name: 'Den' }];
    const r = await apply(ha, rooms(true, { zones }), (h) => ({ ...h, callWS: (m) => (m.type === 'timer/create' ? Promise.reject(new Error('boom')) : h.callWS!(m)) }));
    expect(r.result.ok).toBe(false);
    expect(r.log.join('\n')).toMatch(/rolling back this run.*upstairs was switched off for its removal and stays off/);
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

  it('a season keyed like a mode is still an old season when it left the config', async () => {
    const swap = (s: string) => s.replaceAll('_winter', '_heat_cool').replaceAll("'winter'", "'heat_cool'");
    const dump = JSON.parse(swap(JSON.stringify(old.ha))) as HaDump;
    // Its engine was signed by 0.7.17 for that key; here only what it says matters.
    const zones = old.cfg.zones.map((z: Cfg) => ({ ...z, modes: ['heat', 'cool'] }));
    const p = await preview(new FakeHa(dump, NOW), { ...old.cfg, zones, seasons: [season('summer')] });
    const heat = p.plan.create.find((a) => a.id === 'schedule.climate_upstairs_heat') as any;
    expect(temps(heat.meta.week.monday)).toEqual(temps(winter.monday));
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

  it('keeps an automation whose label was removed after the preview', async () => {
    const ha = await installed(rooms(false));
    const less = rooms(false, { zones: [rooms(false).zones[0]] });
    const p = await preview(ha, less);
    const fan = Object.entries(ha.dump().states).find(([, s]) => s.attributes.id === 'climate_mzcs_fan_timer_studio')![0];
    await ha.hass().callWS!({ type: 'config/entity_registry/update', entity_id: fan, labels: [] });
    const log: string[] = [];
    await executePlan(ha.hass(), p.plan, execContextFor(p.input, (l) => log.push(l)));
    expect(ha.dump().automations).toHaveProperty('climate_mzcs_fan_timer_studio');
    expect(log.join('\n')).toContain('KEEP automation:climate_mzcs_fan_timer_studio');
  });

  it('keeps everything when the entity was renamed after the preview, so its id now names nothing or something else', async () => {
    const ha = await installed(rooms(false));
    const less = rooms(false, { zones: [rooms(false).zones[0], { ...rooms(false).zones[1], modes: ['cool'] }] });
    const p = await preview(ha, less);
    // The user's own schedule holds the storage id; the managed one that had the entity id is renamed away.
    const d = ha.dump();
    d.registry['schedule.personal'] = { ...d.registry['schedule.climate_studio_heat']!, labels: [] };
    d.states['schedule.personal'] = d.states['schedule.climate_studio_heat']!;
    delete d.registry['schedule.climate_studio_heat'];
    const moved = new FakeHa(d, NOW);
    const log: string[] = [];
    await executePlan(moved.hass(), p.plan, execContextFor(p.input, (l) => log.push(l)));
    expect(moved.dump().collections.schedule!.map((s) => s.id)).toContain('climate_studio_heat');
    expect(log.join('\n')).toContain('schedule.climate_studio_heat');
  });
});

describe('an Apply that fails at any one call', () => {
  afterEach(() => vi.unstubAllGlobals());
  const z = rooms(true).zones;
  const cases: Array<[string, Cfg, Cfg | null]> = [
    ['a room-controlled zone removed', rooms(true), rooms(true, { zones: [z[1]] })],
    ['a room-controlled zone renamed', rooms(true), rooms(true, { zones: [{ ...z[0], name: 'Upper' }, z[1]] })],
    ['room control switched off', rooms(true), rooms(false)],
    ['one zone removed, another handed back to the engine', rooms(true, { zones: [z[0], { ...z[1], room_sensors: ['sensor.bed'] }] }), rooms(true, { zones: [z[1]] })],
    ['teardown after the zone left the config', rooms(true), null],
  ];
  for (const [what, from, to] of cases)
    it(`${what}: never two writers for a thermostat, and the next Apply finishes the job`, async () => {
      const wait = globalThis.setTimeout;
      vi.stubGlobal('setTimeout', (fn: () => void) => wait(fn, 0));
      const start = (await installed(from)).dump();
      for (const id of Object.keys(start.states)) if (id.endsWith('_enabled')) start.states[id]!.state = 'on';
      const cfg = to ?? rooms(true, { zones: [z[1]] });
      const go = async (ha: FakeHa, wrap: (h: HassLike) => HassLike = same) => (to ? (await apply(ha, cfg, wrap)).result.ok : (await teardown(ha, cfg, wrap)).ok);
      /** Thermostats that two switched-on writers would set. */
      const doubled = (ha: FakeHa): string[] => {
        const d = ha.dump();
        const seen: string[] = [];
        const visit = (n: any): void => {
          if (!n || typeof n !== 'object') return;
          if (Array.isArray(n.for_each)) for (const row of n.for_each) if (row.climate && d.states[row.enabled]?.state === 'on') seen.push(row.climate);
          Object.values(n).forEach(visit);
        };
        for (const [uid, a] of Object.entries(d.automations)) if (/_(engine|room_\w+)$/.test(uid)) visit(a);
        return seen.filter((c, i) => seen.indexOf(c) !== i);
      };
      let calls = 0;
      for (let n = 0; n <= calls; n++) {
        for (const lands of [false, true]) {
          const ha = new FakeHa(start, NOW);
          const bad: string[] = [];
          ha.onWrite = (w) => bad.push(...doubled(ha).map((c) => `${c} after ${w}`));
          let i = 0;
          const gate = async (run: () => Promise<any>) => {
            if (++i !== n) return run();
            if (lands) await run().catch(() => {});
            throw new Error('injected');
          };
          await go(ha, (h) => ({
            ...h,
            callWS: (m) => gate(() => h.callWS!(m)),
            callApi: (m, p, d) => gate(() => h.callApi!(m, p, d)),
            callService: (d, s, data) => gate(() => h.callService(d, s, data)),
          }));
          calls = Math.max(calls, i);
          for (let again = 0; again < 3; again++) await go(ha);
          expect(bad, `call ${n}`).toEqual([]);
          expect(left(ha, 'climate_upstairs').filter((id) => !inputOf(cfg).zones.some((q) => q.slug === 'upstairs')), `call ${n} lands=${lands}`).toEqual([]);
          if (to) expect(actionable((await preview(ha, cfg)).plan), `call ${n}`).toEqual([]);
          else expect(Object.keys(ha.dump().automations)).toEqual([]);
        }
      }
      expect(calls).toBeGreaterThan(20);
    }, 60_000);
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

  it('a new zone switch that cannot be switched off is gone, also when room control was switched off in the same Apply', async () => {
    const ha = await installed(rooms(true));
    const zones = [...rooms(true).zones, { entity: 'climate.d', name: 'Den' }];
    const r = await apply(ha, rooms(false, { zones }), (h) => ({
      ...h,
      callService: (d, s, data) => (d === 'input_boolean' ? Promise.reject(new Error('boom')) : h.callService(d, s, data)),
    }));
    expect(r.result.ok).toBe(false);
    expect(left(ha, 'input_boolean.climate_den')).toEqual([]);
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
