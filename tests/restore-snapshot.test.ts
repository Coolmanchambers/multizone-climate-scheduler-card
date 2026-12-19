import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { buildApplySnapshot, SNAPSHOT_FORMAT, type ApplySnapshot } from '../src/apply-snapshot';
import { previewRestore, executeRestore } from '../src/restore-snapshot';
import { fetchExisting } from '../src/registry-read';
import type { HassLike } from '../src/ha-types';

// A small stateful Home Assistant: storage collections, states, registry
// labels, and the services the restore calls. Every call is recorded.
type Item = Record<string, unknown>;
function miniHa() {
  const lists: Record<string, Item[]> = { schedule: [], input_select: [], input_number: [], input_boolean: [], input_text: [], timer: [] };
  const labels = new Map<string, string[]>();
  // Registry rows with no live state (a disabled entity), or that claim another storage id.
  const regOverride = new Map<string, { unique_id: string }>();
  const calls: string[] = [];
  let failCreate: string | null = null;
  const hass: HassLike = {
    states: {},
    callService: async (domain, service, data) => {
      calls.push(`svc ${domain}.${service}`);
      const id = String(data?.entity_id);
      const st = hass.states[id];
      if (!st) throw new Error(`no entity ${id}`);
      if (service === 'select_option') st.state = String(data!.option);
      if (service === 'set_value') st.state = String(Number(data!.value).toFixed(1));
      return undefined;
    },
    callWS: async (msg) => {
      const t = String(msg.type);
      calls.push(t);
      const m = /^(\w+)\/(list|create|update|delete)$/.exec(t);
      if (m && lists[m[1]!]) {
        const [, domain, op] = m as unknown as [string, string, string];
        const list = lists[domain]!;
        if (op === 'list') return list.map((i) => structuredClone(i));
        if (op === 'create') {
          const { type: _t, ...rest } = msg;
          if (failCreate && String(rest.name) === failCreate) throw new Error('storage write failed');
          const id = String(rest.name);
          list.push({ id, ...rest });
          hass.states[`${domain}.${id}`] = {
            state: domain === 'input_select' ? String((rest.options as string[])[0]) : domain === 'input_number' ? String(Number(rest.min).toFixed(1)) : 'off',
            attributes: { friendly_name: rest.name },
          };
          return { id };
        }
        if (op === 'update') {
          const { type: _t, [`${domain}_id`]: itemId, ...rest } = msg;
          const it = list.find((i) => i.id === itemId)!;
          Object.assign(it, rest);
          return it;
        }
        const itemId = msg[`${domain}_id`];
        lists[domain] = list.filter((i) => i.id !== itemId);
        delete hass.states[`${domain}.${String(itemId)}`];
        labels.delete(`${domain}.${String(itemId)}`);
        return null;
      }
      if (t === 'config/entity_registry/get_entries') {
        const ids = (msg.entity_ids as string[]) ?? [];
        return Object.fromEntries(
          ids.map((id) => [
            id,
            regOverride.has(id)
              ? { labels: labels.get(id) ?? [], ...regOverride.get(id) }
              : hass.states[id]
                ? { labels: labels.get(id) ?? [], unique_id: id.slice(id.indexOf('.') + 1) }
                : null,
          ]),
        );
      }
      if (t === 'config/entity_registry/update') {
        labels.set(String(msg.entity_id), msg.labels as string[]);
        return {};
      }
      if (t === 'config/label_registry/create') return { label_id: 'mzcs' };
      if (t === 'config_entries/get') return [];
      return {};
    },
    callApi: async (method, path) => {
      calls.push(`${method} ${path}`);
      throw Object.assign(new Error('not found'), { status_code: 404 });
    },
  };
  const seed = (entityId: string, item: Item, state: string) => {
    const domain = entityId.slice(0, entityId.indexOf('.'));
    lists[domain]!.push(item);
    hass.states[entityId] = { state, attributes: { friendly_name: item.name } };
    labels.set(entityId, ['mzcs']);
  };
  return { hass, lists, labels, calls, seed, regOverride, failNextCreate: (name: string) => (failCreate = name) };
}

const DAYS = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
const week = (rows: Item[]) => Object.fromEntries(DAYS.map((d) => [d, rows]));
const ZONES = ['Upstairs', 'Downstairs', 'Office'];
const SEASON_IDS: string[] = [];

/** A beta.6-shaped install: season schedules + twins, the select, its 3 settings, and one beta.7 mode schedule. */
function beta6Install() {
  const ha = miniHa();
  for (const z of ZONES) {
    const zs = z.toLowerCase();
    for (const [key, name, mode, temp] of [
      ['summer', 'Summer', 'cool', 76],
      ['winter', 'Winter', 'heat_cool', 70],
    ] as const) {
      const rows = [
        { from: '06:00:00', to: '22:00:00', data: { block: 'Day', mode, cool_temp: temp, ...(mode === 'heat_cool' ? { heat_temp: 66 } : {}) } },
        { from: '22:00:00', to: '24:00:00', data: { block: 'Sleep', mode, cool_temp: temp - 2 } },
      ];
      ha.seed(`schedule.climate_${zs}_${key}`, { id: `climate_${zs}_${key}`, name: `Climate ${z} ${name}`, icon: 'mdi:calendar-clock', ...week(rows) }, 'on');
      ha.seed(`schedule.climate_${zs}_${key}_holiday`, { id: `climate_${zs}_${key}_holiday`, name: `Climate ${z} ${name} holiday`, ...week(rows.slice(1)) }, 'off');
    }
  }
  ha.seed('input_select.climate_season', { id: 'climate_season', name: 'Climate season', options: ['Summer', 'Winter'] }, 'Winter');
  ha.seed('input_select.climate_season_mode', { id: 'climate_season_mode', name: 'Climate season mode', options: ['Manual', 'Semi-auto', 'Full-auto'] }, 'Manual');
  ha.seed('input_number.climate_season_confirm_days', { id: 'climate_season_confirm_days', name: 'Climate season confirm days', min: 1, max: 14, step: 1, mode: 'box' }, '3.0');
  ha.seed('input_number.climate_season_dwell_days', { id: 'climate_season_dwell_days', name: 'Climate season dwell days', min: 1, max: 60, step: 1 }, '10.0');
  ha.seed('schedule.climate_upstairs_cool', { id: 'climate_upstairs_cool', name: 'Climate Upstairs cool', ...week([]) }, 'off');
  if (!SEASON_IDS.length) {
    SEASON_IDS.push(...Object.keys(ha.hass.states).filter((id) => id !== 'schedule.climate_upstairs_cool'));
  }
  return ha;
}

const CARD_CONFIG = {
  type: 'custom:multizone-climate-scheduler-card',
  zones: ZONES.map((name) => ({ entity: `climate.${name.toLowerCase()}`, name })),
  seasons: [
    { key: 'summer', name: 'Summer', default_mode: 'cool' },
    { key: 'winter', name: 'Winter', default_mode: 'heat_cool' },
  ],
};
const OPTS = { prefix: 'climate', zoneNames: ZONES };
const zoneSlugs = ZONES.map((z) => z.toLowerCase());

async function snapshotOf(ha: ReturnType<typeof miniHa>): Promise<ApplySnapshot> {
  const existing = await fetchExisting(ha.hass, 'climate', zoneSlugs, ['summer', 'winter']);
  return buildApplySnapshot(ha.hass, existing, { prefix: 'climate', cardVersion: '0.8.0-beta.7', cardConfig: CARD_CONFIG });
}

/** What the beta.7 Apply deletes: every season object. */
async function deleteSeasonObjects(ha: ReturnType<typeof miniHa>) {
  for (const id of SEASON_IDS) {
    const domain = id.slice(0, id.indexOf('.'));
    await ha.hass.callWS!({ type: `${domain}/delete`, [`${domain}_id`]: id.slice(domain.length + 1) });
  }
}

const sortById = (l: Item[]) => [...l].sort((a, b) => String(a.id).localeCompare(String(b.id)));

describe('restore v1 objects from a pre-Apply snapshot', () => {
  it('round trip: snapshot, the beta.7 deletes, restore = the same storage, states and labels, and beta.6 sees them unchanged', async () => {
    const ha = beta6Install();
    const before = structuredClone(ha.lists);
    const beforeStates = Object.fromEntries(Object.entries(ha.hass.states).map(([k, v]) => [k, v?.state]));
    const existingBefore = await fetchExisting(ha.hass, 'climate', zoneSlugs, ['summer', 'winter']);
    const snap = JSON.parse(JSON.stringify(await snapshotOf(ha)));
    await deleteSeasonObjects(ha);
    expect(Object.keys(ha.hass.states)).toEqual(['schedule.climate_upstairs_cool']);

    const preview = await previewRestore(ha.hass, snap, OPTS);
    expect(preview.items.filter((i) => i.status === 'ready')).toHaveLength(16);
    expect(preview.items.filter((i) => i.status !== 'ready')).toEqual([]);
    const log: string[] = [];
    const res = await executeRestore(ha.hass, preview, (l) => log.push(l));
    expect(res.failed).toEqual([]);
    expect(res.restored.sort()).toEqual([...SEASON_IDS].sort());

    for (const d of ['schedule', 'input_select', 'input_number']) expect(sortById(ha.lists[d]!), d).toEqual(sortById(before[d]!));
    for (const id of SEASON_IDS) {
      // A schedule's on/off state is HA's own (time of day); helpers carry the saved value.
      if (!id.startsWith('schedule.')) expect(Number.isNaN(Number(beforeStates[id])) ? ha.hass.states[id]?.state : Number(ha.hass.states[id]?.state), id).toEqual(Number.isNaN(Number(beforeStates[id])) ? beforeStates[id] : Number(beforeStates[id]));
      expect(ha.labels.get(id), id).toEqual(['mzcs']);
    }
    // The registry read (season keys as beta.6 passes them) sees the same managed objects with the same spec.
    const existingAfter = await fetchExisting(ha.hass, 'climate', zoneSlugs, ['summer', 'winter']);
    const pick = (l: typeof existingAfter) => sortById(l.filter((e) => SEASON_IDS.includes(e.id)) as unknown as Item[]);
    expect(pick(existingAfter)).toEqual(pick(existingBefore));
    expect(log.filter((l) => !l.startsWith('Restored '))).toEqual([]);
  });

  it('a second restore creates nothing: every object already exists and is kept', async () => {
    const ha = beta6Install();
    const snap = await snapshotOf(ha);
    const preview = await previewRestore(ha.hass, snap, OPTS);
    expect(preview.items.every((i) => i.status === 'exists')).toBe(true);
    ha.calls.length = 0;
    const res = await executeRestore(ha.hass, preview, () => {});
    expect(res.kept).toHaveLength(16);
    expect(res.restored).toEqual([]);
    expect(ha.calls.filter((c) => /^(schedule|input_\w+)\/(create|update|delete)$|^svc |^config\/entity_registry\/update$/.test(c))).toEqual([]);
  });

  it('only the season objects are in scope: automations, sensors, mode schedules and zone switches are ignored', async () => {
    const ha = beta6Install();
    const snap = await snapshotOf(ha);
    snap.objects.push(
      { id: 'automation:climate_mzcs_engine', kind: 'automation', config: { alias: 'x' } },
      { id: 'input_boolean.climate_upstairs_enabled', kind: 'helper', config: { id: 'climate_upstairs_enabled', name: 'x' }, state: 'on' },
      { id: 'sensor.climate_next_block', kind: 'template_sensor', state: 'x' },
    );
    const preview = await previewRestore(ha.hass, snap, OPTS);
    expect(preview.items.map((i) => i.id).sort()).toEqual([...SEASON_IDS].sort());
    expect(preview.ignored).toBe(4); // the cool mode schedule + the three above
  });

  it('a foreign, unknown or newer file is refused whole', async () => {
    const ha = beta6Install();
    const snap = await snapshotOf(ha);
    await expect(previewRestore(ha.hass, { ...snap, prefix: 'other' }, OPTS)).rejects.toThrow('belongs to the install with prefix "other"');
    await expect(previewRestore(ha.hass, { ...snap, format: 'x' }, OPTS)).rejects.toThrow('not an MZCS Apply snapshot');
    await expect(previewRestore(ha.hass, { ...snap, version: 2 }, OPTS)).rejects.toThrow('version 2 is not supported');
    await expect(previewRestore(ha.hass, [snap], OPTS)).rejects.toThrow('not an MZCS Apply snapshot');
    await expect(previewRestore(ha.hass, { ...snap, objects: 'x' }, OPTS)).rejects.toThrow('no object list');
  });

  it('tampered objects are refused one by one and never written; ids outside the namespace are ignored', async () => {
    const ha = beta6Install();
    const snap = JSON.parse(JSON.stringify(await snapshotOf(ha))) as ApplySnapshot;
    await deleteSeasonObjects(ha);
    const obj = (id: string) => snap.objects.find((o) => o.id === id)!;
    (obj('schedule.climate_upstairs_summer').config!.monday as Item[])[0]!.from = '6am';
    (obj('schedule.climate_upstairs_winter').config!.tuesday as Item[])[0]!.data = { 'bad key': 1 };
    (obj('schedule.climate_office_summer').config!.friday as Item[])[0]!.data = { block: { nested: true } };
    obj('input_select.climate_season').config!.options = ['Summer', 7];
    obj('input_number.climate_season_dwell_days').config!.min = 99;
    obj('schedule.climate_downstairs_summer').config!.icon = 'javascript:alert(1)';
    snap.objects.push(
      { ...obj('schedule.climate_office_winter') },
      { id: 'schedule.climate_upstairs_summer.x', kind: 'schedule', config: {} },
      { id: 'schedule.other_upstairs_summer', kind: 'schedule', config: { id: 'other_upstairs_summer', name: 'x' } },
      { id: 'script.climate_season', kind: 'helper', config: {} },
    );
    const preview = await previewRestore(ha.hass, snap, OPTS);
    const refused = Object.fromEntries(preview.items.filter((i) => i.status === 'refused').map((i) => [i.id, i.reason]));
    expect(refused).toEqual({
      'schedule.climate_upstairs_summer': 'monday has a row without a valid from/to time',
      'schedule.climate_upstairs_winter': 'tuesday has a row data key "bad key" outside a-z and _',
      'schedule.climate_office_summer': 'friday row data "block" is not a plain value',
      'schedule.climate_downstairs_summer': 'icon is not an mdi icon',
      'input_select.climate_season': 'options are not 1 to 50 names',
      'input_number.climate_season_dwell_days': 'min, max and step are not valid numbers',
      'schedule.climate_office_winter': 'listed twice in the file',
    });
    expect(preview.ignored).toBe(4);
    const res = await executeRestore(ha.hass, preview, () => {});
    expect(res.failed.map((f) => f.id).sort()).toEqual(Object.keys(refused).sort());
    expect(res.restored).toHaveLength(10);
    for (const id of Object.keys(refused).filter((i) => i !== 'schedule.climate_office_winter')) expect(ha.hass.states[id], id).toBeUndefined();
    expect(ha.calls.filter((c) => c.endsWith('/delete'))).toHaveLength(16); // only the simulated Apply deletes
  });

  it('a create that fails mid-run is reported, the rest still restore, nothing is removed', async () => {
    const ha = beta6Install();
    const snap = await snapshotOf(ha);
    await deleteSeasonObjects(ha);
    const preview = await previewRestore(ha.hass, snap, OPTS);
    ha.failNextCreate('climate_downstairs_winter');
    const deletesBefore = ha.calls.filter((c) => c.endsWith('/delete')).length;
    const log: string[] = [];
    const res = await executeRestore(ha.hass, preview, (l) => log.push(l));
    expect(res.failed).toEqual([{ id: 'schedule.climate_downstairs_winter', reason: 'not created: storage write failed' }]);
    expect(res.restored).toHaveLength(15);
    expect(log).toContain('FAILED schedule.climate_downstairs_winter - not created: storage write failed');
    expect(ha.calls.filter((c) => c.endsWith('/delete')).length).toBe(deletesBefore);
  });

  it('a select state that is not one of its options is not set; the object still restores on its first option', async () => {
    const ha = beta6Install();
    const snap = JSON.parse(JSON.stringify(await snapshotOf(ha))) as ApplySnapshot;
    await deleteSeasonObjects(ha);
    snap.objects.find((o) => o.id === 'input_select.climate_season')!.state = 'Spring';
    const preview = await previewRestore(ha.hass, snap, OPTS);
    expect(preview.items.find((i) => i.id === 'input_select.climate_season')!.state).toBeUndefined();
    await executeRestore(ha.hass, preview, () => {});
    expect(ha.hass.states['input_select.climate_season']!.state).toBe('Summer');
  });

  it('a disabled entity holding the id (registry row, no state) is kept and never written', async () => {
    const ha = beta6Install();
    const snap = await snapshotOf(ha);
    await deleteSeasonObjects(ha);
    ha.regOverride.set('schedule.climate_office_winter', { unique_id: 'some_other_item' });
    const preview = await previewRestore(ha.hass, snap, OPTS);
    const log: string[] = [];
    const res = await executeRestore(ha.hass, preview, (l) => log.push(l));
    expect(res.kept).toEqual(['schedule.climate_office_winter']);
    expect(res.restored).toHaveLength(15);
    expect(log).toContain('KEEP schedule.climate_office_winter - an entity with this id is in the registry (it may be disabled); not touched');
    expect(ha.lists.schedule!.some((i) => i.id === 'climate_office_winter')).toBe(false);
  });

  it('when the registry says the entity id belongs to another item after the create, nothing is labelled or set', async () => {
    const ha = beta6Install();
    const snap = await snapshotOf(ha);
    await deleteSeasonObjects(ha);
    const preview = await previewRestore(ha.hass, snap, OPTS);
    // HA put our new item under a suffixed entity id; the contract id is someone else's.
    const inner = ha.hass.callWS!;
    ha.hass.callWS = async (msg) => {
      const r = await inner(msg);
      if (msg.type === 'input_select/create' && msg.name === 'climate_season') ha.regOverride.set('input_select.climate_season', { unique_id: 'foreign' });
      return r;
    };
    const res = await executeRestore(ha.hass, preview, () => {});
    expect(res.failed.map((f) => f.id)).toEqual(['input_select.climate_season']);
    expect(res.failed[0]!.reason).toContain('belongs to another entity; nothing was labelled or set');
    expect(ha.labels.get('input_select.climate_season')).toBeUndefined();
    // created on its first option and left there: the saved "Winter" was not set
    expect(ha.hass.states['input_select.climate_season']!.state).toBe('Summer');
  });

  it('turning Card control on during a restore stops it before the next object', async () => {
    const ha = beta6Install();
    const snap = await snapshotOf(ha);
    await deleteSeasonObjects(ha);
    const preview = await previewRestore(ha.hass, snap, OPTS);
    let n = 0;
    const res = await executeRestore(ha.hass, preview, () => {}, undefined, () => (++n > 3 ? 'Card control was turned on for Upstairs' : null));
    expect(res.restored).toHaveLength(3);
    expect(res.failed).toHaveLength(13);
    expect(res.failed.every((f) => f.reason === 'not attempted: Card control was turned on for Upstairs')).toBe(true);
  });

  it('an object whose entity never appears is reported, not counted as restored', async () => {
    const ha = beta6Install();
    const snap = await snapshotOf(ha);
    await deleteSeasonObjects(ha);
    const preview = await previewRestore(ha.hass, snap, OPTS);
    preview.items = preview.items.filter((i) => i.id === 'schedule.climate_upstairs_summer');
    const res = await executeRestore(ha.hass, preview, () => {}, () => undefined);
    expect(res.restored).toEqual([]);
    expect(res.failed[0]!.reason).toBe('created, but its entity did not appear');
  }, 10_000);

  it('a legacy keyless season (id ends in _undefined) is in scope like the id template made it', async () => {
    const ha = miniHa();
    ha.seed('schedule.climate_upstairs_undefined', { id: 'climate_upstairs_undefined', name: 'Climate Upstairs', ...week([]) }, 'off');
    const snap = await buildApplySnapshot(ha.hass, await fetchExisting(ha.hass, 'climate', ['upstairs'], ['undefined']), {
      prefix: 'climate',
      cardVersion: 'x',
      cardConfig: { zones: [{ name: 'Upstairs' }], seasons: [{ name: 'Summer' }] },
    });
    await ha.hass.callWS!({ type: 'schedule/delete', schedule_id: 'climate_upstairs_undefined' });
    const preview = await previewRestore(ha.hass, snap, OPTS);
    expect(preview.items.map((i) => `${i.id} ${i.status}`)).toEqual(['schedule.climate_upstairs_undefined ready']);
  });

  it('the snapshot format constant is the one the Apply writes', () => {
    expect(SNAPSHOT_FORMAT).toBe('mzcs-apply-snapshot');
  });
});

describe('the card keeps restore and Apply apart', () => {
  const CARD = readFileSync(new URL('../src/multizone-climate-scheduler-card.ts', import.meta.url), 'utf8');
  const bodyOf = (sig: string) => {
    const i = CARD.indexOf(sig);
    expect(i, sig).toBeGreaterThan(-1);
    return CARD.slice(i, CARD.indexOf('\n  }\n', i));
  };
  it('dry-run, Apply and teardown refuse while a restore runs; a restore refuses while any of them runs', () => {
    expect(bodyOf('private async _runDryRun')).toContain('|| this._restoreRunning) return;');
    expect(bodyOf('private async _runApply')).toContain('|| this._execRunning || this._restoreRunning) return;');
    expect(bodyOf('private async _runTeardown')).toContain('|| this._tdRunning || this._restoreRunning) return;');
    expect(bodyOf('private async _runRestore')).toContain('this._restoreRunning || this._execRunning || this._tdRunning || this._dryRunning) return;');
  });
  it('a config change drops the restore preview, and a restore re-checks prefix and Card control itself', () => {
    expect(bodyOf('public setConfig')).toContain('this._restorePreview = undefined;');
    const run = bodyOf('private async _runRestore');
    expect(run).toContain('if (preview.prefix !== this._prefix) {');
    expect(run).toContain('if (this._zonesUnderControl().length) return;');
    expect(run).toContain("if (this._config !== cfg) return 'the card config changed';");
  });
});
