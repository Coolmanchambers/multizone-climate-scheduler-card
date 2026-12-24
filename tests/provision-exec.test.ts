import { withScheduleStore } from './fixtures/schedule-store';
import { describe, it, expect } from 'vitest';
import { executePlan, type ExecContext } from '../src/provision-exec';
import {
  engineAutomation,
  fanAutomation,
  learningAutomation,
  watchdogAutomation,
  runtimeAlertAutomation,
  automationSignatures,
  parseSignature,
  contentHash,
  type ZoneRef,
  roomAutomation,
} from '../src/lib/automation-payloads';
import { buildDesired, plan } from '../src/lib/provisioning';
import { resolveEcoPreset } from '../src/types';
import { fetchExisting } from '../src/registry-read';
import type { Plan, PlanAction, ExistingObject } from '../src/lib/provisioning';
import type { HassLike } from '../src/ha-types';

const ZONES: ZoneRef[] = [
  { slug: 'upstairs', name: 'Upstairs', climate: 'climate.upstairs' },
  { slug: 'downstairs', name: 'Downstairs', climate: 'climate.downstairs' },
];
const SEASONS = [
  { key: 'summer', name: 'Summer', default_mode: 'cool' as const },
  { key: 'winter', name: 'Winter', default_mode: 'heat_cool' as const },
];

describe('automation payload generators', () => {
  it('engine covers every zone x mode schedule and gates on enable + marker + eco', () => {
    const a = engineAutomation('climate', ZONES);
    expect(a.id).toBe('climate_mzcs_engine');
    expect(a.alias).toBe('Climate: schedule engine');
    const triggers = a.triggers as Array<Record<string, unknown>>;
    expect(triggers[0]!.entity_id).toEqual([
      'schedule.climate_upstairs_heat',
      'schedule.climate_upstairs_cool',
      'schedule.climate_upstairs_heat_cool',
      'schedule.climate_downstairs_heat',
      'schedule.climate_downstairs_cool',
      'schedule.climate_downstairs_heat_cool',
    ]);
    const json = JSON.stringify(a);
    expect(json).toContain("is_state(repeat.item.enabled, 'on')");
    expect(json).toContain('mark != states(repeat.item.marker)');
    expect(json).toContain("!= 'eco'");
    expect(json).toContain('heat_cool');
    expect(json).toContain('target_temp_high');
  });

  it('fan automation targets the zone climate and its own timer', () => {
    const a = fanAutomation('climate', ZONES[0]!);
    expect(a.id).toBe('climate_mzcs_fan_timer_upstairs');
    const json = JSON.stringify(a);
    expect(json).toContain('timer.climate_upstairs_fan');
    expect(json).toContain('climate.upstairs');
    expect(json).toContain('set_fan_mode');
  });

  it('learning reads each zone model blob and writes it back (engine v2); no k helper anywhere', () => {
    const a = learningAutomation('climate', ZONES);
    const json = JSON.stringify(a);
    expect(json).toContain('input_text.climate_upstairs_runtime_model');
    expect(json).toContain('input_text.climate_downstairs_runtime_model');
    expect(json).toContain('sensor.climate_outdoor_daily_mean');
    expect(json).toContain('input_text.set_value');
    expect(json).not.toContain('input_number.climate_upstairs_k');
    expect(json).not.toContain('cdd_base');
  });

  it('watchdog watches the engine entity; alert reads margin helper', () => {
    const w = watchdogAutomation('climate');
    expect(JSON.stringify(w)).toContain('automation.climate_schedule_engine');
    // Engine v2: the alert reads the verdict the nightly close wrote into the
    // zone model; the margin is applied there, not here.
    const r = runtimeAlertAutomation('climate', ZONES);
    expect(JSON.stringify(r)).toContain('input_text.climate_upstairs_runtime_model');
    expect(JSON.stringify(r)).toContain('persistent_notification.create');
  });
});

interface Call {
  via: 'ws' | 'api';
  key: string;
  data?: Record<string, unknown>;
}

function fakeHass(failOn?: (c: Call) => boolean): {
  hass: HassLike;
  calls: Call[];
  autos: Map<string, Record<string, unknown>>;
  reg: Map<string, string>;
  autoEnt: Map<string, string>;
  entryDomains: Map<string, string>;
  helperUniq: Map<string, string>;
} {
  const calls: Call[] = [];
  let flowN = 0;
  const flowSteps = new Map<string, number>();
  const flowData = new Map<string, Record<string, unknown>>();
  const autos = new Map<string, Record<string, unknown>>();
  // entity_id -> owning config_entry_id (flow-created entities)
  const reg = new Map<string, string>();
  // automation entity_id -> automation uid, registered like HA does on POST
  // (alias slug, `_2` when a different automation already owns the base id)
  const autoEnt = new Map<string, string>();
  // config_entry_id -> domain (flow-created entries default to 'template';
  // tests set a foreign domain to model an adopted integration entity)
  const entryDomains = new Map<string, string>();
  // helper entity_id -> registry unique_id (storage id), for renamed helpers
  const helperUniq = new Map<string, string>();
  const slug = (n: string) => n.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
  const hass: HassLike = {
    states: {},
    callService: async (domain, service, data) => {
      calls.push({ via: 'svc' as 'ws', key: `svc ${domain}.${service}`, data });
      return undefined;
    },
    callWS: withScheduleStore(async (msg) => {
      const c: Call = { via: 'ws', key: String(msg.type), data: msg };
      calls.push(c);
      if (failOn?.(c)) throw new Error(`forced failure at ${c.key}`);
      if (c.key === 'config/entity_registry/get_entries') {
        const ids = (msg.entity_ids as string[]) ?? [];
        return Object.fromEntries(
          ids.map((id) => [
            id,
            reg.has(id)
              ? { config_entry_id: reg.get(id), labels: [] }
              : autoEnt.has(id)
                ? { unique_id: autoEnt.get(id), labels: [] }
                : helperUniq.has(id)
                  ? { unique_id: helperUniq.get(id), labels: [] }
                  : null,
          ]),
        );
      }
      if (c.key === 'config_entries/get_single') {
        const id = String(msg.entry_id);
        return { config_entry: { entry_id: id, domain: entryDomains.get(id) ?? 'template' } };
      }
      if (c.key === 'config/entity_registry/update' && msg.new_entity_id) {
        const from = String(msg.entity_id);
        if (reg.has(from)) {
          reg.set(String(msg.new_entity_id), reg.get(from)!);
          reg.delete(from);
        }
        return {};
      }
      if (c.key === 'schedule/list') {
        return [
          {
            id: 'climate_upstairs_summer',
            name: 'Climate Upstairs Summer',
            monday: [{ from: '08:00:00', to: '22:00:00', data: { mode: 'cool' } }],
          },
        ];
      }
      if (c.key.endsWith('/create')) return { id: String(msg.name ?? 'x').toLowerCase().replace(/[^a-z0-9]+/g, '_') };
      return {};
    }),
    callApi: async (method, path, data) => {
      const c: Call = { via: 'api', key: `${method} ${path}`, data };
      calls.push(c);
      if (failOn?.(c)) throw new Error(`forced failure at ${c.key}`);
      if (method === 'POST' && path === 'config/config_entries/flow') {
        const id = `f${++flowN}`;
        flowSteps.set(id, 0);
        return data?.handler === 'template'
          ? { flow_id: id, type: 'menu', step_id: 'user' }
          : {
              flow_id: id,
              type: 'form',
              step_id: 'user',
              data_schema: [{ name: 'name' }, { name: 'entity_id' }, { name: 'type' }],
            };
      }
      const m = path.match(/^config\/config_entries\/flow\/(f\d+)$/);
      if (m) {
        const id = m[1]!;
        const step = (flowSteps.get(id) ?? 0) + 1;
        flowSteps.set(id, step);
        const merged = { ...(flowData.get(id) ?? {}), ...(data ?? {}) };
        flowData.set(id, merged);
        if (data && 'next_step_id' in data) {
          return {
            flow_id: id,
            type: 'form',
            step_id: String(data.next_step_id),
            data_schema: [
              { name: 'name' },
              { name: 'state' },
              { name: 'device_class' },
              { name: 'unit_of_measurement' },
              { name: 'state_class' },
            ],
          };
        }
        if (step >= 2) {
          // Register the created entity like HA would: slug of the name,
          // suffixed when the base id is already taken.
          const name = String(merged.name ?? id);
          const domain = String(merged.device_class ?? '') === 'running' ? 'binary_sensor' : 'sensor';
          let entity = `${domain}.${slug(name)}`;
          while (reg.has(entity)) entity = `${entity}_2`;
          reg.set(entity, `e_${id}`);
          return { flow_id: id, type: 'create_entry', result: { entry_id: `e_${id}` } };
        }
        return {
          flow_id: id,
          type: 'form',
          step_id: 'options',
          data_schema: [{ name: 'state' }, { name: 'start' }, { name: 'end' }],
        };
      }
      const am = path.match(/^config\/automation\/config\/(.+)$/);
      if (am) {
        const uid = am[1]!;
        if (method === 'POST') {
          autos.set(uid, { ...(data ?? {}) });
          let ent = `automation.${slug(String(data?.alias ?? uid))}`;
          while (autoEnt.has(ent) && autoEnt.get(ent) !== uid) ent = `${ent}_2`;
          autoEnt.set(ent, uid);
          return { result: 'ok' };
        }
        if (method === 'GET') {
          const cfg = autos.get(uid);
          if (!cfg) throw new Error('not found');
          return cfg;
        }
        if (method === 'DELETE') { autos.delete(uid); return { result: 'ok' }; }
      }
      const em = path.match(/^config\/config_entries\/entry\/(.+)$/);
      if (method === 'DELETE' && em) {
        for (const [ent, entry] of [...reg]) if (entry === em[1]) reg.delete(ent);
        return { result: 'ok' };
      }
      return { result: 'ok' };
    },
  };
  return { hass, calls, autos, reg, autoEnt, entryDomains, helperUniq };
}

function ctx(log: string[] = []): ExecContext {
  return { prefix: 'climate', zones: ZONES, seasons: SEASONS, log: (l) => log.push(l) };
}

const emptyPlan = (): Plan => ({ create: [], adopt: [], update: [], delete: [], noop: [] });
const create = (id: string, kind: PlanAction['kind'], spec: Record<string, unknown> = {}) =>
  ({ op: 'create', id, kind, spec }) as Extract<PlanAction, { op: 'create' }>;

describe('configurable eco/standby preset (initial release)', () => {
  const cond = (a: Record<string, unknown>): string =>
    (JSON.stringify(a).match(/is_state.repeat.item.enabled[^"]*/) ?? [''])[0]!;

  it('default output is BYTE-IDENTICAL to the original generator (no drift on upgrade)', () => {
    const def = engineAutomation('climate', ZONES);
    const explicit = engineAutomation('climate', ZONES, 'eco');
    expect(contentHash(def)).toBe(contentHash(explicit));
    // The exact legacy strings: any change here re-plans an engine Update on
    // EVERY existing install - that is a deliberate act, never an accident.
    expect(cond(def)).toContain("state_attr(repeat.item.climate, 'preset_mode') != 'eco'");
    expect(String(def.description)).toContain('Zones stand down while their Eco preset is active.');
    expect(JSON.stringify(def)).toContain('Skip when zone disabled, already applied, Eco active, or no block data');
  });

  it('a custom preset name lands in the condition and changes the signature', () => {
    const away = engineAutomation('climate', ZONES, 'away');
    expect(cond(away)).toContain("preset_mode') != 'away'");
    expect(String(away.description)).toContain("their 'away' preset");
    expect(parseSignature(away.description)).not.toBe(
      parseSignature(engineAutomation('climate', ZONES).description),
    );
  });

  it('null disables the stand-down gate entirely', () => {
    const off = engineAutomation('climate', ZONES, null);
    expect(JSON.stringify(off)).not.toContain('preset_mode');
    expect(String(off.description)).not.toContain('stand down');
    expect(JSON.stringify(off)).toContain('Skip when zone disabled, already applied, or no block data');
  });

  it('preset names are sanitized against template injection (quotes/backslashes stripped)', () => {
    const evil = engineAutomation('climate', ZONES, "a'way\\");
    expect(cond(evil)).toContain("preset_mode') != 'away'");
  });

  it('signatures and executor payload agree for a custom preset (parity)', () => {
    const sigs = automationSignatures('climate', ZONES, undefined, 'away');
    const payload = engineAutomation('climate', ZONES, 'away');
    expect(sigs['climate_mzcs_engine']).toBe(parseSignature(payload.description));
    expect(sigs['climate_mzcs_engine']).toBe(contentHash(payload));
  });

  it('resolveEcoPreset: default eco, custom name trimmed, false disables', () => {
    expect(resolveEcoPreset(undefined)).toBe('eco');
    expect(resolveEcoPreset({})).toBe('eco');
    expect(resolveEcoPreset({ eco_preset: ' away ' })).toBe('away');
    expect(resolveEcoPreset({ eco_preset: '' })).toBe('eco');
    expect(resolveEcoPreset({ eco_preset: false })).toBe(null);
  });
});

describe('executePlan', () => {
  it('maps each object kind to the right API', async () => {
    const { hass, calls } = fakeHass();
    const p = emptyPlan();
    p.create.push(
      create('input_boolean.climate_upstairs_enabled', 'helper', { name: 'Climate Upstairs enabled' }),
      create('timer.climate_upstairs_fan', 'helper', { name: 'Climate Upstairs fan', restore: true }),
      create('input_number.climate_upstairs_k', 'helper', { name: 'Climate Upstairs K', min: 0, max: 10, step: 0.01 }),
      create('schedule.climate_upstairs_summer', 'schedule', {
        name: 'Climate Upstairs Summer',
        week: { monday: [{ from: '06:00:00', to: '24:00:00', data: { block: 'Wake' } }] },
      }),
      create('binary_sensor.climate_upstairs_running', 'template_sensor', {
        name: 'Climate Upstairs running',
        source: 'hvac_action',
      }),
      create('sensor.climate_upstairs_runtime_today', 'stats_sensor', {
        name: 'Climate Upstairs runtime today',
      }),
      create('automation:climate_mzcs_engine', 'automation', {}),
    );
    const log: string[] = [];
    const res = await executePlan(hass, p, ctx(log));
    expect(res.ok).toBe(true);
    expect(res.created).toBe(7);
    const keys = calls.map((c) => c.key);
    expect(keys).toContain('input_boolean/create');
    expect(keys).toContain('timer/create');
    expect(keys).toContain('input_number/create');
    expect(keys).toContain('schedule/create');
    expect(keys).toContain('POST config/config_entries/flow');
    expect(keys).toContain('POST config/automation/config/climate_mzcs_engine');
    // schedule create carries all 7 day keys
    const sched = calls.find((c) => c.key === 'schedule/create')!;
    expect(sched.data!.sunday).toEqual([]);
    expect(Array.isArray(sched.data!.monday)).toBe(true);
    // input_boolean create has NO initial/state key (CONTRACT 7c: born disabled)
    const ib = calls.find((c) => c.key === 'input_boolean/create')!;
    expect('initial' in ib.data!).toBe(false);
  });

  it('schedule updates rename but preserve live blocks; automation content is never overwritten; helper updates go through', async () => {
    const { hass, calls } = fakeHass();
    const p = emptyPlan();
    p.update.push(
      { op: 'update', id: 'schedule.climate_upstairs_summer', kind: 'schedule', spec: { name: 'Climate Upstairs Summertime' }, from: { name: 'Climate Upstairs Summer' } },
      { op: 'update', id: 'automation:climate_mzcs_engine', kind: 'automation', spec: {}, from: {} },
      { op: 'update', id: 'input_select.climate_season', kind: 'helper', spec: { name: 'Climate season', options: ['Summer'] }, from: {} },
    );
    const log: string[] = [];
    const res = await executePlan(hass, p, ctx(log));
    expect(res.updated).toBe(2);
    expect(res.skipped).toBe(1);
    // The rename carries the LIVE days through unchanged - spec has no week,
    // so the executor reads them back from schedule/list first.
    const schedUpd = calls.find((c) => c.key === 'schedule/update');
    expect(schedUpd?.data?.name).toBe('Climate Upstairs Summertime');
    expect(schedUpd?.data?.monday).toEqual([{ from: '08:00:00', to: '22:00:00', data: { mode: 'cool' } }]);
    expect(calls.some((c) => c.key === 'input_select/update')).toBe(true);
    expect(log.filter((l) => l.startsWith('KEEP'))).toHaveLength(1);
  });

  it('adopt only labels; delete removes helpers and PRISTINE automations only', async () => {
    const { hass, calls, autos } = fakeHass();
    // Seed a pristine, signed automation via the create path.
    const seed = emptyPlan();
    seed.create.push(create('automation:climate_mzcs_fan_timer_upstairs', 'automation', {}));
    await executePlan(hass, seed, ctx());
    const p = emptyPlan();
    p.adopt.push({ op: 'adopt', id: 'binary_sensor.climate_upstairs_running', kind: 'template_sensor', spec: {} });
    p.delete.push(
      { op: 'delete', id: 'timer.climate_office_fan', kind: 'helper' },
      { op: 'delete', id: 'automation:climate_mzcs_fan_timer_upstairs', kind: 'automation' },
    );
    const res = await executePlan(hass, p, ctx());
    expect(res.adopted).toBe(1);
    expect(res.deleted).toBe(2);
    expect(calls.some((c) => c.key === 'timer/delete')).toBe(true);
    expect(autos.has('climate_mzcs_fan_timer_upstairs')).toBe(false);
    // A customized (unsigned) automation is KEPT even when planned for delete (QA-R B2-2).
    autos.set('climate_mzcs_engine', { id: 'climate_mzcs_engine', alias: 'mine', description: 'hand-built' });
    const p2 = emptyPlan();
    p2.delete.push({ op: 'delete', id: 'automation:climate_mzcs_engine', kind: 'automation' });
    const log: string[] = [];
    const r2 = await executePlan(hass, p2, ctx(log));
    expect(r2.deleted).toBe(0);
    expect(r2.skipped).toBe(1);
    expect(autos.has('climate_mzcs_engine')).toBe(true);
    expect(log.some((l) => l.includes('customized'))).toBe(true);
  });

  it('create never blind-overwrites an existing automation config (upsert guard, QA-R B1-1/B2-1)', async () => {
    const { hass, autos } = fakeHass();
    autos.set('climate_mzcs_engine', { id: 'climate_mzcs_engine', alias: 'custom', description: 'no sig here' });
    const p = emptyPlan();
    p.create.push(create('automation:climate_mzcs_engine', 'automation', {}));
    const log: string[] = [];
    const res = await executePlan(hass, p, ctx(log));
    expect(res.ok).toBe(true);
    expect(autos.get('climate_mzcs_engine')!.alias).toBe('custom');
    expect(log.some((l) => l.includes('not overwritten'))).toBe(true);
    // A pristine pre-existing one IS regenerated, but never rollback-deleted:
    const seed = emptyPlan();
    seed.create.push(create('automation:climate_mzcs_watchdog', 'automation', {}));
    await executePlan(hass, seed, ctx());
    const p2 = emptyPlan();
    p2.create.push(
      create('automation:climate_mzcs_watchdog', 'automation', {}),
      create('schedule.climate_upstairs_summer', 'schedule', { name: 'S', week: {} }),
    );
    const { hass: h2 } = { hass };
    const failing = fakeHass((c) => c.key === 'schedule/create');
    failing.autos.set('climate_mzcs_watchdog', autos.get('climate_mzcs_watchdog')!);
    const r2 = await executePlan(failing.hass, p2, ctx());
    expect(r2.ok).toBe(false);
    // rollback must NOT have deleted the pre-existing watchdog
    expect(failing.autos.has('climate_mzcs_watchdog')).toBe(true);
    void h2;
  });

  it('description-only hand edits count as customized (QA-R B2-7)', async () => {
    const cfg = engineAutomation('climate', ZONES);
    const sig = parseSignature(cfg.description)!;
    expect(contentHash(cfg)).toBe(sig);
    const edited = { ...cfg, description: `${cfg.description} my private note` };
    expect(contentHash(edited)).not.toBe(sig);
  });

  it('input_number creation seeds the default via set_value, never HA initial (QA-R B1-5)', async () => {
    const { hass, calls } = fakeHass();
    const p = emptyPlan();
    p.create.push(
      create('input_number.climate_runtime_learn_days', 'helper', { name: 'Climate runtime learn days', min: 7, max: 60, step: 1, seed: 30 }),
    );
    const res = await executePlan(hass, p, ctx());
    expect(res.ok).toBe(true);
    const c = calls.find((x) => x.key === 'input_number/create')!;
    expect('initial' in c.data!).toBe(false);
    const sv = calls.find((x) => x.key === 'svc input_number.set_value');
    expect(sv?.data).toMatchObject({ entity_id: 'input_number.climate_runtime_learn_days', value: 30 });
  });

  it('creates with slug-exact names so HA-generated ids match the contract (apostrophe zones)', async () => {
    const { hass, calls } = fakeHass();
    const p = emptyPlan();
    p.create.push(
      create('timer.climate_owners_office_fan', 'helper', { name: "Climate Owner's Office fan", restore: true }),
    );
    const res = await executePlan(hass, p, ctx());
    expect(res.ok).toBe(true);
    // HA slugifies the create name into the object_id ("Owner's" -> "owner_s"), so the
    // create must use the contract object_id as the name...
    const c = calls.find((x) => x.key === 'timer/create')!;
    expect(c.data!.name).toBe('climate_owners_office_fan');
    // ...and a follow-up update sets the display name without changing the id.
    const u = calls.find((x) => x.key === 'timer/update')!;
    expect(u.data!.timer_id).toBe('climate_owners_office_fan');
    expect(u.data!.name).toBe("Climate Owner's Office fan");
  });

  it('renames flow-created sensors to the contract id when HA slugification diverges', async () => {
    const { hass, calls } = fakeHass();
    const officeCtx: ExecContext = {
      prefix: 'climate',
      zones: [{ slug: 'owners_office', name: "Owner's Office", climate: 'climate.owners_office' }],
      seasons: SEASONS,
      log: () => undefined,
    };
    const p = emptyPlan();
    p.create.push(
      create('binary_sensor.climate_owners_office_running', 'template_sensor', {
        name: "Climate Owner's Office running",
        source: 'hvac_action',
      }),
    );
    const res = await executePlan(hass, p, officeCtx);
    expect(res.ok).toBe(true);
    const rename = calls.find(
      (x) => x.key === 'config/entity_registry/update' && x.data!.new_entity_id !== undefined,
    )!;
    expect(rename.data!.entity_id).toBe('binary_sensor.climate_owner_s_office_running');
    expect(rename.data!.new_entity_id).toBe('binary_sensor.climate_owners_office_running');
  });

  it('rolls back this run\'s creates in reverse order on failure', async () => {
    const { hass, calls } = fakeHass((c) => c.key === 'schedule/create');
    const p = emptyPlan();
    p.create.push(
      create('input_boolean.climate_upstairs_enabled', 'helper', { name: 'Climate Upstairs enabled' }),
      create('timer.climate_upstairs_fan', 'helper', { name: 'Climate Upstairs fan' }),
      create('schedule.climate_upstairs_summer', 'schedule', { name: 'Climate Upstairs Summer', week: {} }),
    );
    const log: string[] = [];
    const res = await executePlan(hass, p, ctx(log));
    expect(res.ok).toBe(false);
    const deletes = calls.filter((c) => c.key.endsWith('/delete')).map((c) => c.key);
    expect(deletes).toEqual(['timer/delete', 'input_boolean/delete']);
    expect(log.some((l) => l.startsWith('ERROR'))).toBe(true);
  });
});

describe('automation signatures + safe regeneration', () => {
  it('signatures change only for automations whose inputs changed', () => {
    const base = automationSignatures('climate', ZONES);
    const moreZones = automationSignatures(
      'climate',
      [...ZONES, { slug: 'office', name: 'Office', climate: 'climate.office' }],
    );
    expect(moreZones['climate_mzcs_engine']).not.toBe(base['climate_mzcs_engine']);
    expect(moreZones['climate_mzcs_runtime_learning']).not.toBe(base['climate_mzcs_runtime_learning']);
    expect(moreZones['climate_mzcs_watchdog']).toBe(base['climate_mzcs_watchdog']);
    // A zone scheduled in fewer modes watches fewer schedules: the engine
    // regenerates, nothing else does.
    const fewer = automationSignatures('climate', [{ ...ZONES[0]!, modes: ['heat', 'cool'] }, ...ZONES.slice(1)]);
    expect(fewer['climate_mzcs_engine']).not.toBe(base['climate_mzcs_engine']);
    expect(fewer['climate_mzcs_runtime_alert']).toBe(base['climate_mzcs_runtime_alert']);
    expect(fewer['climate_mzcs_runtime_learning']).toBe(base['climate_mzcs_runtime_learning']);
  });

  it('fan guard is part of the fan automation signature and payload', () => {
    const un = automationSignatures('climate', ZONES);
    const gu = automationSignatures('climate', ZONES, 'input_boolean.hvac_fan_guard');
    expect(gu['climate_mzcs_fan_timer_upstairs']).not.toBe(un['climate_mzcs_fan_timer_upstairs']);
    const payload = fanAutomation('climate', ZONES[0]!, 'input_boolean.hvac_fan_guard');
    expect(JSON.stringify(payload)).toContain('input_boolean.hvac_fan_guard');
  });

  it('generated payloads verify against their own embedded signature', () => {
    const cfg = engineAutomation('climate', ZONES);
    expect(parseSignature(cfg.description)).toBe(contentHash(cfg));
  });

  it('regenerates a stale automation only while it is pristine', async () => {
    const { hass, autos } = fakeHass();
    // Create with the base ctx...
    const p1 = emptyPlan();
    p1.create.push(create('automation:climate_mzcs_engine', 'automation', {}));
    await executePlan(hass, p1, ctx());
    const created = autos.get('climate_mzcs_engine')!;
    // ...then apply an update with an extra zone: pristine -> regenerated.
    const grown: ExecContext = {
      prefix: 'climate',
      zones: [...ZONES, { slug: 'office', name: 'Office', climate: 'climate.office' }],
      seasons: SEASONS,
      log: () => undefined,
    };
    const p2 = emptyPlan();
    p2.update.push({ op: 'update', id: 'automation:climate_mzcs_engine', kind: 'automation', spec: {}, from: {} });
    const r2 = await executePlan(hass, p2, grown);
    expect(r2.updated).toBe(1);
    const regen = autos.get('climate_mzcs_engine')!;
    expect(regen).not.toEqual(created);
    expect(JSON.stringify(regen)).toContain('schedule.climate_office_heat_cool');
    // Hand-edit the stored config: next update must KEEP it.
    autos.set('climate_mzcs_engine', { ...regen, mode: 'single' });
    const log: string[] = [];
    const p3 = emptyPlan();
    p3.update.push({ op: 'update', id: 'automation:climate_mzcs_engine', kind: 'automation', spec: {}, from: {} });
    const r3 = await executePlan(hass, p3, { ...grown, log: (l) => log.push(l) });
    expect(r3.updated).toBe(0);
    expect(r3.skipped).toBe(1);
    expect(log.some((l) => l.includes('customized'))).toBe(true);
    expect(autos.get('climate_mzcs_engine')!.mode).toBe('single');
  });
});

describe('flow-entity resolution (S12c incident regression)', () => {
  it('renames the NEW entity, never a same-name bystander', async () => {
    const { hass, calls, reg } = fakeHass();
    // A pre-existing entity already owns the base slug (e.g. the production
    // sensor when a second-prefix card uses the same display name).
    reg.set('binary_sensor.climate_owner_s_office_running', 'someone_elses_entry');
    const officeCtx: ExecContext = {
      prefix: 'climate',
      zones: [{ slug: 'owners_office', name: "Owner's Office", climate: 'climate.x' }],
      seasons: SEASONS,
      log: () => undefined,
    };
    const p = emptyPlan();
    p.create.push(
      create('binary_sensor.climate_owners_office_running', 'template_sensor', {
        name: "Climate Owner's Office running",
        source: 'hvac_action',
      }),
    );
    const res = await executePlan(hass, p, officeCtx);
    expect(res.ok).toBe(true);
    const rename = calls.find(
      (x) => x.key === 'config/entity_registry/update' && x.data!.new_entity_id !== undefined,
    )!;
    // The suffixed NEW entity moves; the bystander keeps its id and entry.
    expect(rename.data!.entity_id).toBe('binary_sensor.climate_owner_s_office_running_2');
    expect(rename.data!.new_entity_id).toBe('binary_sensor.climate_owners_office_running');
    expect(reg.get('binary_sensor.climate_owner_s_office_running')).toBe('someone_elses_entry');
    expect(reg.get('binary_sensor.climate_owners_office_running')).toBe('e_f1');
  });

  it('display names are prefix-derived so two instances cannot collide', () => {
    const mk = (prefix: string) => buildDesired({
      prefix,
      zones: [{ slug: 'office', name: 'Office', climate: 'climate.office' }],
      seasons: SEASONS,
      schedules: { office: { summer: { granularity: 'all', sets: { all: [{ time: '06:00', name: 'Day', mode: 'cool', cool_temp: 78, heat_temp: null }] } }, winter: { granularity: 'all', sets: { all: [{ time: '06:00', name: 'Day', mode: 'heat_cool', cool_temp: 84, heat_temp: 66 }] } } } },
      features: { fan_timer: true, anomaly_alerts: true, steering: false },
    });
    const a = mk('climate');
    const b = mk('mzcsqa');
    const nameOf = (d: ReturnType<typeof mk>, id: string) => d.find((x) => x.id.endsWith(id))!.spec.name;
    expect(nameOf(a, '_outdoor_daily_mean')).toBe('Climate outdoor daily mean');
    expect(nameOf(b, '_outdoor_daily_mean')).toBe('Mzcsqa outdoor daily mean');
    expect(nameOf(b, '_office_heat_cool')).toBe('Mzcsqa Office Heat Cool');
    const aNames = new Set(a.map((x) => x.spec.name).filter((n) => typeof n === 'string'));
    for (const x of b) {
      if (typeof x.spec.name === 'string') expect(aNames.has(x.spec.name)).toBe(false);
    }
  });
});

describe('config-entry sensor deletion (teardown / zone removal)', () => {
  it('deletes flow-created sensors via their config entry, not a bogus WS collection call', async () => {
    const { hass, calls, reg } = fakeHass();
    // create a running sensor via the flow (registers reg entry e_f1)
    const seed = emptyPlan();
    seed.create.push(
      create('binary_sensor.climate_upstairs_running', 'template_sensor', {
        name: 'Climate Upstairs running',
        source: 'hvac_action',
      }),
    );
    await executePlan(hass, seed, ctx());
    expect(reg.get('binary_sensor.climate_upstairs_running')).toBe('e_f1');
    const p = emptyPlan();
    p.delete.push({ op: 'delete', id: 'binary_sensor.climate_upstairs_running', kind: 'template_sensor' });
    const res = await executePlan(hass, p, ctx());
    expect(res.deleted).toBe(1);
    expect(calls.some((c) => c.key === 'DELETE config/config_entries/entry/e_f1')).toBe(true);
    expect(reg.has('binary_sensor.climate_upstairs_running')).toBe(false);
    // a sensor that EXISTS but has no resolvable owning entry (e.g. YAML) is
    // skipped with a note, never a bogus delete
    hass.states['sensor.climate_ghost'] = { state: '0', attributes: {} };
    const p2 = emptyPlan();
    p2.delete.push({ op: 'delete', id: 'sensor.climate_ghost', kind: 'stats_sensor' });
    const log: string[] = [];
    const r2 = await executePlan(hass, p2, ctx(log));
    expect(r2.deleted).toBe(0);
    expect(r2.skipped).toBe(1);
    expect(log.some((l) => l.includes('no owning config entry'))).toBe(true);
  });

  // Backlog 58 (found live 2026-09-04): Home Assistant removes a helper whose
  // source entity leaves the registry, so deleting a zone's running sensor
  // takes its history_stats runtime sensor with it before that sensor's own
  // delete row runs. Two shapes: the registry already reflects the cascade,
  // or the registry still lists the entry and the DELETE itself answers
  // "Invalid entry specified". The fake NEVER mutates hass.states in place -
  // the real frontend hands the executor an immutable snapshot (QA
  // 2026-09-05, three reviewers): absence is proven by GET states/<id> -> 404.
  describe('58: a dependent helper HA removed with its source is "already removed", not a manual job', () => {
    const NOT_FOUND = { status_code: 404, body: { message: 'Entity not found.' } };
    const PROXY_404 = { status_code: 404, body: '<html>Not Found</html>' };
    const SERVER_500 = { status_code: 500, body: { message: 'Integration not found' } };
    const ENTRY_GONE = { status_code: 404, body: { message: 'Invalid entry specified' } };
    async function seeded() {
      const { hass, calls, reg } = fakeHass();
      const seed = emptyPlan();
      seed.create.push(
        create('binary_sensor.climate_upstairs_running', 'template_sensor', {
          name: 'Climate Upstairs running',
          source: 'hvac_action',
        }),
        create('sensor.climate_upstairs_runtime_today', 'stats_sensor', {
          name: 'Climate Upstairs runtime today',
          model: 'history_stats',
        }),
        create('sensor.climate_upstairs_runtime_expected', 'template_sensor', {
          name: 'Climate Upstairs expected runtime',
          model: 'runtime_expected',
        }),
      );
      await executePlan(hass, seed, ctx());
      const runningEntry = reg.get('binary_sensor.climate_upstairs_running')!;
      const runtimeEntry = reg.get('sensor.climate_upstairs_runtime_today')!;
      const expectedEntry = reg.get('sensor.climate_upstairs_runtime_expected')!;
      expect(runningEntry && runtimeEntry && expectedEntry).toBeTruthy();
      expect(new Set([runningEntry, runtimeEntry, expectedEntry]).size).toBe(3);
      // The Apply-time snapshot: every delete row's entity is present in it and
      // STAYS present for the whole run, exactly like the real frontend.
      hass.states['binary_sensor.climate_upstairs_running'] = { state: 'off', attributes: {} };
      hass.states['sensor.climate_upstairs_runtime_today'] = { state: '0', attributes: {} };
      hass.states['sensor.climate_upstairs_runtime_expected'] = { state: '1', attributes: {} };
      const p = emptyPlan();
      p.delete.push(
        { op: 'delete', id: 'binary_sensor.climate_upstairs_running', kind: 'template_sensor' },
        { op: 'delete', id: 'sensor.climate_upstairs_runtime_today', kind: 'stats_sensor' },
      );
      return { hass, calls, reg, runningEntry, runtimeEntry, expectedEntry, p };
    }

    it('registry already reflects the cascade: absence proven LIVE, counted as deleted, run ok', async () => {
      const { hass, calls, reg, runningEntry, runtimeEntry, p } = await seeded();
      const inner = hass.callApi!;
      const gone = new Set<string>();
      const stateReads: string[] = [];
      hass.callApi = async (method, path, data) => {
        if (method === 'GET' && path.startsWith('states/')) {
          stateReads.push(path);
          if (gone.has(path.slice('states/'.length))) throw NOT_FOUND;
          return { state: '0' };
        }
        const r = await inner(method, path, data);
        if (method === 'DELETE' && path.endsWith(`/${runningEntry}`)) {
          // HA: source entity removed -> dependent history_stats entry AND its
          // entity removed. The executor's states snapshot is NOT touched.
          reg.delete('sensor.climate_upstairs_runtime_today');
          gone.add('sensor.climate_upstairs_runtime_today');
        }
        return r;
      };
      const log: string[] = [];
      const res = await executePlan(hass, p, ctx(log));
      expect(res.ok).toBe(true);
      expect(res.deleted).toBe(2);
      expect(res.skipped).toBe(0);
      expect(hass.states['sensor.climate_upstairs_runtime_today']).toBeDefined(); // snapshot untouched
      expect(calls.filter((c) => c.key === `DELETE config/config_entries/entry/${runningEntry}`)).toHaveLength(1);
      expect(calls.some((c) => c.key === `DELETE config/config_entries/entry/${runtimeEntry}`)).toBe(false);
      expect(stateReads).toContain('states/sensor.climate_upstairs_runtime_today');
      expect(log.some((l) => l.startsWith('Already removed sensor.climate_upstairs_runtime_today'))).toBe(true);
      expect(log.some((l) => l.includes('remove it manually'))).toBe(false);
    });

    it('a sensor with no entry that STILL EXISTS live is the manual case, unchanged (YAML helper)', async () => {
      const { hass, reg, p } = await seeded();
      reg.delete('sensor.climate_upstairs_runtime_today'); // no owning entry...
      const inner = hass.callApi!;
      hass.callApi = async (method, path, data) =>
        method === 'GET' && path.startsWith('states/') ? { state: '0' } : inner(method, path, data); // ...but alive
      const log: string[] = [];
      const res = await executePlan(hass, p, ctx(log));
      expect(res.ok).toBe(true);
      expect(res.deleted).toBe(1);
      expect(res.skipped).toBe(1);
      expect(log.some((l) => l.includes('SKIP delete sensor.climate_upstairs_runtime_today - no owning config entry'))).toBe(true);
    });

    it('a live state read answered by a proxy 404 or a 500 that merely says "not found" is NOT gone: manual path (round-2 LOW)', async () => {
      for (const answer of [PROXY_404, SERVER_500]) {
        const { hass, reg, p } = await seeded();
        reg.delete('sensor.climate_upstairs_runtime_today');
        const inner = hass.callApi!;
        hass.callApi = async (method, path, data) => {
          if (method === 'GET' && path.startsWith('states/')) throw answer;
          return inner(method, path, data);
        };
        const log: string[] = [];
        const res = await executePlan(hass, p, ctx(log));
        expect(res.deleted).toBe(1);
        expect(res.skipped).toBe(1);
        expect(log.some((l) => l.startsWith('Already removed'))).toBe(false);
        expect(log.some((l) => l.includes('remove it manually'))).toBe(true);
      }
    });

    it('a FAILED registry read is never "already removed", even when the live state read says gone (mutation M2/M4)', async () => {
      const { hass, p } = await seeded();
      const innerWS = hass.callWS!;
      hass.callWS = async (msg) => {
        if (msg.type === 'config/entity_registry/get_entries' && (msg.entity_ids as string[])[0] === 'sensor.climate_upstairs_runtime_today') {
          throw new Error('registry unavailable');
        }
        return innerWS(msg);
      };
      const inner = hass.callApi!;
      hass.callApi = async (method, path, data) => {
        if (method === 'GET' && path.startsWith('states/')) throw NOT_FOUND;
        return inner(method, path, data);
      };
      const log: string[] = [];
      const res = await executePlan(hass, p, ctx(log));
      expect(res.deleted).toBe(1);
      expect(res.skipped).toBe(1);
      expect(log.some((l) => l.startsWith('Already removed'))).toBe(false);
      expect(log.some((l) => l.includes('remove it manually'))).toBe(true);
    });

    it('racing shape: registry still lists the entry but HA answers "Invalid entry specified": already removed, run ok', async () => {
      const { hass, runningEntry, runtimeEntry, p } = await seeded();
      const inner = hass.callApi!;
      hass.callApi = async (method, path, data) => {
        if (method === 'DELETE' && path.endsWith(`/${runtimeEntry}`)) throw ENTRY_GONE;
        return inner(method, path, data);
      };
      const log: string[] = [];
      const res = await executePlan(hass, p, ctx(log));
      expect(res.ok).toBe(true);
      expect(res.deleted).toBe(2);
      expect(res.skipped).toBe(0);
      expect(log.some((l) => l.includes(`config entry ${runtimeEntry} was gone before the delete`))).toBe(true);
      expect(log.some((l) => l.includes(`config entry ${runningEntry}`) && l.startsWith('snapshot'))).toBe(true);
    });

    it('a bare 404 without HA\'s unknown-entry message (a proxy answering for the endpoint) is a real failure that rolls back (QA LOW-2)', async () => {
      const { hass, runtimeEntry, p } = await seeded();
      const inner = hass.callApi!;
      hass.callApi = async (method, path, data) => {
        if (method === 'DELETE' && path.endsWith(`/${runtimeEntry}`)) throw { status_code: 404, body: '<html>Not Found</html>' };
        return inner(method, path, data);
      };
      const log: string[] = [];
      const res = await executePlan(hass, p, ctx(log));
      expect(res.ok).toBe(false);
      expect(log.some((l) => l.includes('ERROR during delete'))).toBe(true);
      expect(log.some((l) => l.startsWith('Already removed'))).toBe(false);
    });

    it('a non-404 failure on row 2 of 3 stops the run: row 3 is never processed (mutation M7)', async () => {
      const { hass, calls, runtimeEntry, expectedEntry, p } = await seeded();
      p.delete.push({ op: 'delete', id: 'sensor.climate_upstairs_runtime_expected', kind: 'template_sensor' });
      const inner = hass.callApi!;
      hass.callApi = async (method, path, data) => {
        if (method === 'DELETE' && path.endsWith(`/${runtimeEntry}`)) throw new Error('boom');
        return inner(method, path, data);
      };
      const log: string[] = [];
      const res = await executePlan(hass, p, ctx(log));
      expect(res.ok).toBe(false);
      expect(log.some((l) => l.includes('ERROR during delete: boom'))).toBe(true);
      expect(calls.some((c) => c.key === `DELETE config/config_entries/entry/${expectedEntry}`)).toBe(false);
      expect(log.some((l) => l.startsWith('Deleted sensor.climate_upstairs_runtime_expected'))).toBe(false);
      // Contract v2: the stop names what was not deleted, and nothing is rolled back.
      expect(log.some((l) => l.includes('Not deleted:') && l.includes('sensor.climate_upstairs_runtime_expected'))).toBe(true);
    });
  });
});

describe('pristine reporting for the Objects tab (initial release)', () => {
  it('reports pristine=false for a hand-edited automation and true for a generated one', async () => {
    const generated = engineAutomation('climate', ZONES);
    const edited = { ...generated, description: String(generated.description) + ' my own note' };
    const hass: HassLike = {
      states: {
        'automation.climate_schedule_engine': {
          state: 'on',
          attributes: { id: 'climate_mzcs_engine', friendly_name: 'Climate: schedule engine' },
        },
        'automation.climate_engine_watchdog': {
          state: 'on',
          attributes: { id: 'climate_mzcs_watchdog', friendly_name: 'Climate: engine watchdog' },
        },
      },
      callService: async () => undefined,
      callWS: async (msg) => {
        const t = String(msg.type);
        if (t === 'config/entity_registry/get_entries') {
          const ids = (msg.entity_ids as string[]) ?? [];
          return Object.fromEntries(ids.map((id) => [id, { labels: ['mzcs'] }]));
        }
        if (t.endsWith('/list')) return [];
        return {};
      },
      callApi: async (_m, path) =>
        path.endsWith('climate_mzcs_engine') ? generated : watchdogAutomation('climate'),
    };
    const existing = await fetchExisting(hass, 'climate', ['upstairs', 'downstairs'], ['summer', 'winter']);
    const eng = existing.find((e) => e.id === 'automation:climate_mzcs_engine');
    const wd = existing.find((e) => e.id === 'automation:climate_mzcs_watchdog');
    expect(eng?.pristine).toBe(true);
    expect(wd?.pristine).toBe(true);

    // Same registry, but the engine has been hand-edited in HA.
    const hass2: HassLike = {
      ...hass,
      callApi: async (_m, path) =>
        path.endsWith('climate_mzcs_engine') ? edited : watchdogAutomation('climate'),
    };
    const existing2 = await fetchExisting(hass2, 'climate', ['upstairs', 'downstairs'], ['summer', 'winter']);
    expect(existing2.find((e) => e.id === 'automation:climate_mzcs_engine')?.pristine).toBe(false);
  });

  it('pristine is reporting-only: it never reaches spec, so the differ is unaffected', async () => {
    const generated = engineAutomation('climate', ZONES);
    const hass: HassLike = {
      states: {
        'automation.climate_schedule_engine': {
          state: 'on',
          attributes: { id: 'climate_mzcs_engine', friendly_name: 'Climate: schedule engine' },
        },
      },
      callService: async () => undefined,
      callWS: async (msg) => {
        const t = String(msg.type);
        if (t === 'config/entity_registry/get_entries') {
          const ids = (msg.entity_ids as string[]) ?? [];
          return Object.fromEntries(ids.map((id) => [id, { labels: ['mzcs'] }]));
        }
        if (t.endsWith('/list')) return [];
        return {};
      },
      callApi: async () => ({ ...generated, description: String(generated.description) + ' edited' }),
    };
    const existing = await fetchExisting(hass, 'climate', ['upstairs', 'downstairs'], ['summer', 'winter']);
    const eng = existing.find((e) => e.id === 'automation:climate_mzcs_engine')!;
    expect(eng.pristine).toBe(false);
    expect('pristine' in eng.spec).toBe(false);
    expect(Object.keys(eng.spec).sort()).toEqual(['alias', 'sig']);
  });
});

describe('orphan season schedule discovery (QA-2 live finding, B1-6 season variant)', () => {
  // The live engine automation is the instance-scoped memory of which
  // schedules were provisioned (0.7.7): its state trigger lists every zone x
  // season schedule, its season map carries the keys, its for_each the zones.
  const engineConfig = (zones: string[], seasons: string[], extraWatched: string[] = []) => ({
    id: 'climate_mzcs_engine',
    triggers: [
      {
        trigger: 'state',
        entity_id: [...zones.flatMap((z) => seasons.map((s) => `schedule.climate_${z}_${s}`)), ...extraWatched],
      },
    ],
    actions: [
      {
        variables: {
          season: `{{ {${seasons.map((s) => `'${s[0]!.toUpperCase()}${s.slice(1)}': '${s}'`).join(', ')}}.get(states('input_select.climate_season'), states('input_select.climate_season') | lower) }}`,
        },
      },
      { repeat: { for_each: zones.map((z) => ({ zone: z })), sequence: [] } },
    ],
  });
  const engineFor =
    (zones: string[], seasons: string[], extraWatched: string[] = []): HassLike['callApi'] =>
    async (method, path) => {
      if (method === 'GET' && path === 'config/automation/config/climate_mzcs_engine') {
        return engineConfig(zones, seasons, extraWatched);
      }
      throw new Error('not found');
    };

  it('a schedule for a season no longer in the config is still seen and planned for delete', async () => {
    const hass: HassLike = {
      states: {
        'schedule.climate_upstairs_spring': { state: 'on', attributes: {} },
        'schedule.climate_upstairs_summer': { state: 'on', attributes: {} },
      },
      callService: async () => undefined,
      callWS: async (msg) => {
        const t = String(msg.type);
        if (t === 'config/entity_registry/get_entries') {
          const ids = (msg.entity_ids as string[]) ?? [];
          return Object.fromEntries(ids.map((id) => [id, { labels: ['mzcs'] }]));
        }
        if (t.endsWith('/list')) return [];
        return {};
      },
      callApi: engineFor(['upstairs'], ['spring', 'summer']),
    };
    // config only knows summer/winter - spring was removed
    const existing = await fetchExisting(hass, 'climate', ['upstairs'], ['summer', 'winter']);
    expect(existing.some((e) => e.id === 'schedule.climate_upstairs_spring' && e.managed)).toBe(true);
    const p = plan(buildDesired({
      prefix: 'climate',
      zones: [{ slug: 'upstairs', name: 'Upstairs', climate: 'climate.up' }],
      seasons: SEASONS,
      schedules: { upstairs: { summer: { granularity: 'all', sets: { all: [{ time: '06:00', name: 'Day', mode: 'cool', cool_temp: 78, heat_temp: null }] } }, winter: { granularity: 'all', sets: { all: [{ time: '06:00', name: 'Day', mode: 'heat_cool', cool_temp: 84, heat_temp: 66 }] } } } },
      features: { fan_timer: true, anomaly_alerts: true, steering: false },
    }), existing);
    expect(p.delete.map((a) => a.id)).toContain('schedule.climate_upstairs_spring');
    // a foreign (unlabeled) lookalike schedule is NOT deleted
    const hass2: HassLike = {
      ...hass,
      callWS: async (msg) => {
        const t = String(msg.type);
        if (t === 'config/entity_registry/get_entries') {
          const ids = (msg.entity_ids as string[]) ?? [];
          return Object.fromEntries(ids.map((id) => [id, { labels: [] }]));
        }
        if (t.endsWith('/list')) return [];
        return {};
      },
    };
    const existing2 = await fetchExisting(hass2, 'climate', ['upstairs'], ['summer', 'winter']);
    expect(existing2.some((e) => e.id === 'schedule.climate_upstairs_spring' && !e.managed)).toBe(true);
  });

  it('0.7.7 refutation M1: schedules are claimed from the live engine only, never by id shape', async () => {
    // Instance A (prefix `climate`, a zone called "House") beside instance B
    // (prefix `climate_house`). B's schedule ids read as `climate` + `house_...`
    // and the old tail rule claimed them for A - labelled, so delete-eligible.
    const mk = (engine: string[] | null): HassLike => ({
      states: {
        'schedule.climate_house_summer': { state: 'on', attributes: {} },
        'schedule.climate_house_upstairs_summer': { state: 'on', attributes: {} }, // B's
        'schedule.climate_house_upstairs_winter': { state: 'on', attributes: {} }, // B's
        'schedule.climate_house_spring': { state: 'on', attributes: {} }, // A's removed season
      },
      callService: async () => undefined,
      callWS: async (msg) => {
        const t = String(msg.type);
        if (t === 'config/entity_registry/get_entries') {
          const ids = (msg.entity_ids as string[]) ?? [];
          return Object.fromEntries(ids.map((id) => [id, { labels: ['mzcs'] }]));
        }
        if (t.endsWith('/list')) return [];
        return {};
      },
      ...(engine ? { callApi: engineFor(['house'], engine) } : {}),
    });
    const withEngine = await fetchExisting(mk(['summer', 'spring']), 'climate', ['house'], ['summer']);
    expect(withEngine.map((e) => e.id).sort()).toEqual(['schedule.climate_house_spring', 'schedule.climate_house_summer']);
    // No engine (never applied): nothing beyond the current parse is claimed -
    // B's schedules are safe, and A's stray spring schedule is left alone.
    const noEngine = await fetchExisting(mk(null), 'climate', ['house'], ['summer']);
    expect(noEngine.map((e) => e.id)).toEqual(['schedule.climate_house_summer']);
  });

  it('0.7.7 refutation MED-1: a removed zone whose slug extends a current slug is claimed ONCE', async () => {
    // zones `up` and `up_late`; `up_late` removed. The season pass used to
    // push `schedule.climate_up_late_*` (as zone `up`, season `late_*`) and
    // the zone pass pushed them again: two deletes, the second aborting Apply.
    const ids = [
      'schedule.climate_up_summer',
      'schedule.climate_up_late_summer',
      'schedule.climate_up_late_spring',
      'input_boolean.climate_up_late_enabled',
    ];
    const hass: HassLike = {
      states: Object.fromEntries(ids.map((id) => [id, { state: 'on', attributes: {} }])),
      callService: async () => undefined,
      callWS: async (msg) => {
        const t = String(msg.type);
        if (t === 'config/entity_registry/get_entries') {
          const e = (msg.entity_ids as string[]) ?? [];
          return Object.fromEntries(e.map((id) => [id, { labels: ['mzcs'] }]));
        }
        if (t.endsWith('/list')) return [];
        return {};
      },
      callApi: engineFor(['up', 'up_late'], ['summer', 'spring']),
    };
    const existing = await fetchExisting(hass, 'climate', ['up'], ['summer']);
    const seen = existing.map((e) => e.id);
    expect(new Set(seen).size).toBe(seen.length);
    // (up_spring is watched by the engine but has no state here, so it is not listed)
    expect(seen.sort()).toEqual([...ids].sort());
    const p = plan(
      buildDesired({
        prefix: 'climate',
        zones: [{ slug: 'up', name: 'Up', climate: 'climate.up' }],
        seasons: [{ key: 'summer', name: 'Summer', default_mode: 'cool' }],
        schedules: { up: { summer: { granularity: 'all', sets: { all: [{ time: '06:00', name: 'Day', mode: 'cool', cool_temp: 78, heat_temp: null }] } } } },
        features: { fan_timer: true, anomaly_alerts: true, steering: false },
      }),
      existing,
    );
    const del = p.delete.map((a) => a.id);
    expect(new Set(del).size).toBe(del.length);
    expect(del).toEqual(expect.arrayContaining(ids.filter((i) => i.includes('up_late'))));
  });

  it('0.7.7 refutation LOW-2: a hand-edited engine trigger cannot pull a foreign schedule into the claim', async () => {
    // The user added another instance's schedule to A's engine trigger. Only
    // schedules under A's OWN for_each zones are memory; the foreign one is
    // not claimed, so it can never become delete-eligible here.
    const hass: HassLike = {
      states: {
        'schedule.climate_house_summer': { state: 'on', attributes: {} },
        'schedule.climate_house_upstairs_summer': { state: 'on', attributes: {} }, // instance B's
      },
      callService: async () => undefined,
      callWS: async (msg) => {
        const t = String(msg.type);
        if (t === 'config/entity_registry/get_entries') {
          const e = (msg.entity_ids as string[]) ?? [];
          return Object.fromEntries(e.map((id) => [id, { labels: ['mzcs'] }]));
        }
        if (t.endsWith('/list')) return [];
        return {};
      },
      callApi: engineFor(['house'], ['summer'], ['schedule.climate_house_upstairs_summer']),
    };
    const existing = await fetchExisting(hass, 'climate', ['house'], ['summer']);
    expect(existing.map((e) => e.id)).toEqual(['schedule.climate_house_summer']);
  });
});

describe('runtime mirror sensor (item 42)', () => {
  /**
   * The mirror exists for ONE reason: history_stats sensors expose no
   * state_class, so HA accrues no long-term statistics for them (the live
   * 0.7.2 bug). Every assertion here is the load-bearing property - a mirror
   * created WITHOUT state_class: measurement is the original defect rebuilt.
   */
  it('creates a template sensor mirroring runtime_today WITH state_class: measurement', async () => {
    const { hass, calls } = fakeHass();
    const p = emptyPlan();
    p.create.push(
      create('sensor.climate_upstairs_runtime_mirror', 'template_sensor', {
        name: 'Climate Upstairs runtime mirror',
        model: 'runtime_mirror',
      }),
    );
    const log: string[] = [];
    const res = await executePlan(hass, p, ctx(log));
    expect(res.ok).toBe(true);
    expect(res.created).toBe(1);
    // The finishing flow step carries the sensor's fields.
    const flowSteps = calls.filter((c) => /^POST config\/config_entries\/flow\/f\d+$/.test(c.key));
    const fields = Object.assign({}, ...flowSteps.map((c) => c.data ?? {}));
    expect(fields.state).toBe("{{ states('sensor.climate_upstairs_runtime_today') | float(0) }}");
    expect(fields.state_class).toBe('measurement');
    expect(fields.unit_of_measurement).toBe('h');
  });

  it('skips with a log line, never throws, when the id matches no zone', async () => {
    const { hass } = fakeHass();
    const p = emptyPlan();
    p.create.push(
      create('sensor.climate_nowhere_runtime_mirror', 'template_sensor', {
        name: 'X',
        model: 'runtime_mirror',
      }),
    );
    const log: string[] = [];
    const res = await executePlan(hass, p, ctx(log));
    expect(res.ok).toBe(true);
    expect(log.some((l) => l.includes('SKIP'))).toBe(true);
  });
});

describe('power-heuristic running sensor (item 29)', () => {
  /**
   * SmartThings-class mini-splits expose NO hvac_action, so the hvac_action
   * template is permanently False for them (measured live 2026-08-30). With a
   * configured zone power sensor, the CREATION template becomes an OR of the
   * two measured heuristics: power above standby (catches setpoint-hold duty
   * cycling the delta misses) or hvac active with the room >= 1° past
   * setpoint (catches multi-hour power-feed stalls). Both failing together
   * undercounts - the fail-safe direction. Meta-only: absent power must emit
   * the ORIGINAL template byte-for-byte, and the differ never compares
   * template bodies either way.
   */
  const flowFields = (calls: Array<{ key: string; data?: Record<string, unknown> }>) => {
    const steps = calls.filter((c) => /^POST config\/config_entries\/flow\/f\d+$/.test(c.key));
    return Object.assign({}, ...steps.map((c) => c.data ?? {}));
  };

  it('with meta.power: the OR template, pinned exactly (QA 0.7.7 MED-1: asymmetric sentinels)', async () => {
    const { hass, calls } = fakeHass();
    const p = emptyPlan();
    p.create.push(
      create('binary_sensor.climate_upstairs_running', 'template_sensor', {
        name: 'Climate Upstairs running',
        source: 'hvac_action',
        power: 'sensor.upstairs_power',
      }),
    );
    const res = await executePlan(hass, p, ctx());
    expect(res.ok).toBe(true);
    const fields = flowFields(calls);
    // The delta branch's defaults are asymmetric ON PURPOSE: reading side low
    // (-9999), setpoint side high (9999), so a missing attribute can only make
    // the comparison FALSE. float(0) on both sides fabricated a huge delta
    // when current_temperature dropped out mid-heat and pinned running ON.
    expect(fields.state).toBe(
      // Item 66: thresholds are helper reads, the delta branches AND the room
      // trend (gradient in °/h). The full matrix of shapes is pinned in
      // running-trend.test.ts; this is the executor's own copy.
      "{{ (states('sensor.upstairs_power') | float(0)) > (states('input_number.climate_run_power_w') | float(100)) or (is_state('climate.upstairs', 'cool') and (state_attr('climate.upstairs', 'current_temperature') | float(-9999)) - (state_attr('climate.upstairs', 'temperature') | float(9999)) >= (states('input_number.climate_run_delta_deg') | float(1)) and (states('sensor.climate_upstairs_room_trend') | float(0)) * 4 <= -(states('input_number.climate_run_trend_rate') | float(0.5))) or (is_state('climate.upstairs', 'heat') and (state_attr('climate.upstairs', 'temperature') | float(-9999)) - (state_attr('climate.upstairs', 'current_temperature') | float(9999)) >= (states('input_number.climate_run_delta_deg') | float(1)) and (states('sensor.climate_upstairs_room_trend') | float(0)) * 4 >= (states('input_number.climate_run_trend_rate') | float(0.5))) }}",
    );
    expect(fields.device_class).toBe('running');
  });

  it('without meta.power: the ORIGINAL hvac_action template, byte-for-byte', async () => {
    const { hass, calls } = fakeHass();
    const p = emptyPlan();
    p.create.push(
      create('binary_sensor.climate_upstairs_running', 'template_sensor', {
        name: 'Climate Upstairs running',
        source: 'hvac_action',
      }),
    );
    const res = await executePlan(hass, p, ctx());
    expect(res.ok).toBe(true);
    expect(flowFields(calls).state).toBe(
      "{{ state_attr('climate.upstairs', 'hvac_action') in ['cooling', 'heating'] }}",
    );
  });
});

/**
 * 0.7.7 fresh review (2026-09-01): executor hardening. Each test names the
 * finding it pins; every one was reproduced by execution before the fix.
 */
describe('0.7.7 review: executor hardening', () => {
  it('E2: deleting an adopted sensor KEEPS a config entry that belongs to another integration', async () => {
    const { hass, calls, reg, entryDomains } = fakeHass();
    // An adopted running sensor whose registry entry points at a thermostat
    // integration's own config entry - deleting that entry would remove the
    // whole integration.
    reg.set('binary_sensor.climate_upstairs_running', 'entry_of_users_thermostat_integration');
    entryDomains.set('entry_of_users_thermostat_integration', 'nest');
    const p = emptyPlan();
    p.delete.push({ op: 'delete', id: 'binary_sensor.climate_upstairs_running', kind: 'template_sensor' });
    const log: string[] = [];
    const res = await executePlan(hass, p, ctx(log));
    expect(res.deleted).toBe(0);
    expect(res.skipped).toBe(1);
    expect(calls.some((c) => c.key.startsWith('DELETE config/config_entries/entry/'))).toBe(false);
    expect(log.some((l) => l.startsWith('KEEP') && l.includes('"nest"'))).toBe(true);
  });

  it('E2: an unreadable entry domain is also KEEP, never a delete', async () => {
    const { hass, calls, reg } = fakeHass((c) => c.key === 'config_entries/get_single' || c.key === 'config_entries/get');
    reg.set('sensor.climate_upstairs_runtime_today', 'e_unknown');
    const p = emptyPlan();
    p.delete.push({ op: 'delete', id: 'sensor.climate_upstairs_runtime_today', kind: 'stats_sensor' });
    const res = await executePlan(hass, p, ctx());
    expect(res.deleted).toBe(0);
    expect(calls.some((c) => c.key.startsWith('DELETE config/config_entries/entry/'))).toBe(false);
  });

  it('E3: helper update and delete address STORAGE by the registry unique_id, not the entity object_id', async () => {
    const { hass, calls, helperUniq } = fakeHass();
    // The managed helper's entity was renamed to the contract id by the user;
    // its storage item is still `hvac_cdd_base`. A foreign item happens to own
    // the storage id `climate_cdd_base` - addressing by object_id would rewrite
    // and then delete THAT one.
    helperUniq.set('input_number.climate_cdd_base', 'hvac_cdd_base');
    (hass.states as Record<string, unknown>)['input_number.climate_cdd_base'] = {
      state: '72',
      attributes: { min: 60, max: 80 },
    };
    const p = emptyPlan();
    p.update.push({
      op: 'update',
      id: 'input_number.climate_cdd_base',
      kind: 'helper',
      spec: { name: 'Climate CDD base', min: 60, max: 80, step: 1 },
      from: { name: 'old', min: 60, max: 80, step: 1 },
    });
    await executePlan(hass, p, ctx());
    const upd = calls.find((c) => c.key === 'input_number/update')!;
    expect(upd.data!.input_number_id).toBe('hvac_cdd_base');
    const d = emptyPlan();
    d.delete.push({ op: 'delete', id: 'input_number.climate_cdd_base', kind: 'helper' });
    const log: string[] = [];
    await executePlan(hass, d, ctx(log));
    const del = calls.find((c) => c.key === 'input_number/delete')!;
    expect(del.data!.input_number_id).toBe('hvac_cdd_base');
    // invariant 4: helper deletes are snapshot-logged (a learned/tuned value is worth a line)
    expect(log.some((l) => l.startsWith('snapshot input_number.climate_cdd_base') && l.includes('"72"'))).toBe(true);
  });

  it('E4: renaming the ACTIVE season re-selects it after the options update (core would fall back to options[0])', async () => {
    const { hass, calls } = fakeHass();
    (hass.states as Record<string, unknown>)['input_select.climate_season'] = { state: 'Winter', attributes: {} };
    const p = emptyPlan();
    p.update.push({
      op: 'update',
      id: 'input_select.climate_season',
      kind: 'helper',
      spec: { name: 'Climate season', options: ['Summer', 'Cold Season'] },
      from: { name: 'Climate season', options: ['Summer', 'Winter'] },
    });
    const log: string[] = [];
    await executePlan(hass, p, ctx(log));
    const sel = calls.find((c) => c.key === 'svc input_select.select_option')!;
    expect(sel.data).toEqual({ entity_id: 'input_select.climate_season', option: 'Cold Season' });
    expect(log.some((l) => l.includes('Re-selected "Cold Season"'))).toBe(true);
  });

  it('E4: no re-select when the current option survives; a note (no guess) when the mapping is ambiguous', async () => {
    const { hass, calls } = fakeHass();
    (hass.states as Record<string, unknown>)['input_select.climate_season'] = { state: 'Summer', attributes: {} };
    const p = emptyPlan();
    p.update.push({
      op: 'update',
      id: 'input_select.climate_season',
      kind: 'helper',
      spec: { name: 'Climate season', options: ['Summer', 'Cold Season'] },
      from: { name: 'Climate season', options: ['Summer', 'Winter'] },
    });
    await executePlan(hass, p, ctx());
    expect(calls.some((c) => c.key === 'svc input_select.select_option')).toBe(false);
    // A season ADDED at the same time as the rename: lengths differ, so the
    // index mapping is not trustworthy - log, do not guess.
    (hass.states as Record<string, unknown>)['input_select.climate_season'] = { state: 'Winter', attributes: {} };
    const q = emptyPlan();
    q.update.push({
      op: 'update',
      id: 'input_select.climate_season',
      kind: 'helper',
      spec: { name: 'Climate season', options: ['Summer', 'Cold Season', 'Shoulder'] },
      from: { name: 'Climate season', options: ['Summer', 'Winter'] },
    });
    const log: string[] = [];
    await executePlan(hass, q, ctx(log));
    expect(calls.some((c) => c.key === 'svc input_select.select_option')).toBe(false);
    expect(log.some((l) => l.startsWith('NOTE') && l.includes('no longer an option'))).toBe(true);
  });

  it('E4 (refutation LOW-3): a season removed and another added in its slot is NOT treated as a rename', async () => {
    // Winter deleted, Spring added: by names alone this looks like a rename by
    // position. The same Apply creates Spring's schedule and deletes Winter's,
    // so the executor logs instead of selecting a season the user never chose.
    const { hass, calls } = fakeHass();
    (hass.states as Record<string, unknown>)['input_select.climate_season'] = { state: 'Winter', attributes: {} };
    const p = emptyPlan();
    p.update.push({
      op: 'update',
      id: 'input_select.climate_season',
      kind: 'helper',
      spec: { name: 'Climate season', options: ['Summer', 'Spring'] },
      from: { name: 'Climate season', options: ['Summer', 'Winter'] },
    });
    p.create.push(create('schedule.climate_upstairs_spring', 'schedule', { name: 'Climate Upstairs Spring', week: {} }));
    p.delete.push({ op: 'delete', id: 'schedule.climate_upstairs_winter', kind: 'schedule' });
    const log: string[] = [];
    await executePlan(hass, p, ctx(log));
    expect(calls.some((c) => c.key === 'svc input_select.select_option')).toBe(false);
    expect(log.some((l) => l.startsWith('NOTE') && l.includes('no longer an option'))).toBe(true);
  });

  it('E5: a created automation is labelled by its unique id - a foreign automation owning the alias slug is never labelled', async () => {
    const { hass, calls, autoEnt } = fakeHass();
    // A user automation already owns automation.climate_schedule_engine.
    autoEnt.set('automation.climate_schedule_engine', 'users_own_automation');
    const p = emptyPlan();
    p.create.push(create('automation:climate_mzcs_engine', 'automation'));
    await executePlan(hass, p, ctx());
    const labels = calls.filter((c) => c.key === 'config/entity_registry/update' && Array.isArray(c.data?.labels));
    expect(labels.map((c) => c.data!.entity_id)).toEqual(['automation.climate_schedule_engine_2']);
  });

  it('E5: an automation whose entity cannot be resolved is left unlabelled with a note (the next Apply adopts it)', async () => {
    const { hass, calls, autoEnt } = fakeHass();
    const p = emptyPlan();
    p.create.push(create('automation:climate_mzcs_watchdog', 'automation'));
    // Simulate registry lag that never resolves: forget the entity after POST.
    const origWS = hass.callWS!;
    hass.callWS = async (msg) => {
      if (msg.type === 'config/entity_registry/get_entries') autoEnt.clear();
      return origWS(msg);
    };
    const log: string[] = [];
    await executePlan(hass, p, ctx(log));
    expect(calls.some((c) => c.key === 'config/entity_registry/update')).toBe(false);
    expect(log.some((l) => l.startsWith('NOTE') && l.includes('label'))).toBe(true);
  }, 15_000);

  it('rollback removes a config entry whose flow completed but whose locate/rename failed (no orphan entry)', async () => {
    // An apostrophe zone: HA slugs the flow name to owner_s_office, so the
    // contract id needs a rename; make that rename fail permanently.
    const { hass, calls } = fakeHass((c) => c.key === 'config/entity_registry/update' && Boolean(c.data?.new_entity_id));
    const owner: ZoneRef = { slug: 'owners_office', name: "Owner's Office", climate: 'climate.office' };
    const p = emptyPlan();
    p.create.push(
      create("binary_sensor.climate_owners_office_running", 'template_sensor', {
        name: "Climate Owner's Office running",
        source: 'hvac_action',
      }),
    );
    const log: string[] = [];
    const res = await executePlan(hass, p, { ...ctx(log), zones: [owner] });
    expect(res.ok).toBe(false);
    expect(calls.some((c) => c.key === 'DELETE config/config_entries/entry/e_f1')).toBe(true);
    expect(log.some((l) => l.startsWith('Rolled back e_f1'))).toBe(true);
  }, 15_000);
});

/**
 * 0.7.7 review E1: a zone removed from the config no longer parsed, so every
 * one of its objects was invisible to fetchExisting - never deleted, missed by
 * teardown, its kill switch keeping its state. The live engine automation's
 * for_each rows are the instance-scoped memory of which zones were provisioned.
 */
describe('0.7.7 review E1: objects of a zone REMOVED from the config are still seen', () => {
  const ZONE_TWO = [
    'input_boolean.climate_zone_two_enabled',
    'input_text.climate_zone_two_applied_block',
    'timer.climate_zone_two_fan',
    'binary_sensor.climate_zone_two_running',
    'sensor.climate_zone_two_runtime_today',
    'sensor.climate_zone_two_runtime_mirror',
    'sensor.climate_zone_two_expected_runtime',
    'input_number.climate_zone_two_k',
    'schedule.climate_zone_two_summer',
    'schedule.climate_zone_two_winter',
    'schedule.climate_zone_two_spring', // a season removed earlier, under the removed zone
  ];
  const OTHER_INSTANCE = 'input_boolean.climate_house_up_enabled'; // prefix `climate_house`, zone `up`
  const mk = (engineZones: string[] | null, labelled: boolean): HassLike => ({
    states: Object.fromEntries(
      [...ZONE_TWO, OTHER_INSTANCE, 'input_boolean.climate_zone_one_enabled'].map((id) => [
        id,
        { state: 'off', attributes: {} },
      ]),
    ),
    callService: async () => undefined,
    callWS: async (msg) => {
      const t = String(msg.type);
      if (t === 'config/entity_registry/get_entries') {
        const ids = (msg.entity_ids as string[]) ?? [];
        return Object.fromEntries(ids.map((id) => [id, { labels: labelled ? ['mzcs'] : [] }]));
      }
      if (t.endsWith('/list')) return [];
      return {};
    },
    callApi: async (method, path) => {
      if (method === 'GET' && path === 'config/automation/config/climate_mzcs_engine') {
        if (!engineZones) throw new Error('not found');
        return {
          id: 'climate_mzcs_engine',
          triggers: [
            {
              trigger: 'state',
              // the engine watches every zone x season schedule it was generated for
              entity_id: engineZones.flatMap((z) => ['summer', 'winter', 'spring'].map((s) => `schedule.climate_${z}_${s}`)),
            },
          ],
          actions: [
            {
              variables: {
                season:
                  "{{ {'Summer': 'summer', 'Winter': 'winter', 'Spring': 'spring'}.get(states('input_select.climate_season'), states('input_select.climate_season') | lower) }}",
              },
            },
            { repeat: { for_each: engineZones.map((z) => ({ zone: z })), sequence: [] } },
          ],
        };
      }
      throw new Error('not found');
    },
  });
  const singleZoneInput = () => ({
    prefix: 'climate',
    zones: [{ slug: 'zone_one', name: 'Zone One', climate: 'climate.zone_one' }],
    seasons: SEASONS,
    schedules: {
      zone_one: {
        summer: { granularity: 'all' as const, sets: { all: [{ time: '06:00', name: 'Day', mode: 'cool' as const, cool_temp: 78, heat_temp: null }] } },
        winter: { granularity: 'all' as const, sets: { all: [{ time: '06:00', name: 'Day', mode: 'heat_cool' as const, cool_temp: 84, heat_temp: 66 }] } },
      },
    },
    features: { fan_timer: true, anomaly_alerts: true, steering: false },
  });

  it('every object of the removed zone is a managed candidate and plan() deletes them all', async () => {
    const existing = await fetchExisting(mk(['zone_one', 'zone_two'], true), 'climate', ['zone_one'], ['summer', 'winter']);
    for (const id of ZONE_TWO) {
      expect(existing.some((e) => e.id === id && e.managed), id).toBe(true);
    }
    const p = plan(buildDesired(singleZoneInput()), existing);
    for (const id of ZONE_TWO) expect(p.delete.map((a) => a.id), id).toContain(id);
    // The other instance's object shares the `climate` prefix textually but is
    // NOT one of this engine's zones: never a candidate, never deletable.
    expect(existing.some((e) => e.id === OTHER_INSTANCE)).toBe(false);
    expect(p.delete.map((a) => a.id)).not.toContain(OTHER_INSTANCE);
  });

  it('unlabelled objects of a removed zone are seen but stay unmanaged (adopt-safe, never deleted)', async () => {
    const existing = await fetchExisting(mk(['zone_one', 'zone_two'], false), 'climate', ['zone_one'], ['summer', 'winter']);
    expect(existing.some((e) => e.id === 'input_boolean.climate_zone_two_enabled' && !e.managed)).toBe(true);
    const p = plan(buildDesired(singleZoneInput()), existing);
    expect(p.delete).toEqual([]);
  });

  it('no engine yet (never provisioned) or an engine that only knows the current zones claims nothing extra', async () => {
    for (const zones of [null, ['zone_one']]) {
      const existing = await fetchExisting(mk(zones, true), 'climate', ['zone_one'], ['summer', 'winter']);
      expect(existing.map((e) => e.id).filter((id) => id.includes('zone_two'))).toEqual([]);
      expect(existing.some((e) => e.id === OTHER_INSTANCE)).toBe(false);
    }
  });
});

describe('backlog 50: fetchExisting marks a managed sensor whose config entry is foreign', () => {
  function hassFor(domain: string | null, opts: { entriesThrow?: boolean } = {}): HassLike {
    return {
      states: {
        'binary_sensor.climate_upstairs_running': { state: 'off', attributes: { friendly_name: 'Climate Upstairs running' } },
        'binary_sensor.climate_downstairs_running': { state: 'off', attributes: { friendly_name: 'Climate Downstairs running' } },
      },
      callService: async () => undefined,
      callWS: async (msg) => {
        const t = String(msg.type);
        if (t === 'config/entity_registry/get_entries') {
          const ids = (msg.entity_ids as string[]) ?? [];
          return Object.fromEntries(
            ids.map((id) => [
              id,
              id.includes('upstairs')
                ? { labels: ['mzcs'], config_entry_id: 'e_up' }
                : { labels: ['mzcs'], config_entry_id: 'e_down' },
            ]),
          );
        }
        if (t === 'config_entries/get') {
          if (opts.entriesThrow) throw new Error('nope');
          return [
            { entry_id: 'e_up', domain: domain ?? 'template' },
            { entry_id: 'e_down', domain: 'template' },
          ];
        }
        if (t.endsWith('/list')) return [];
        return {};
      },
    };
  }
  const zones = ['upstairs', 'downstairs'];
  const seasons = ['summer', 'winter'];
  const up = (xs: ExistingObject[]) => xs.find((e) => e.id === 'binary_sensor.climate_upstairs_running')!;
  const down = (xs: ExistingObject[]) => xs.find((e) => e.id === 'binary_sensor.climate_downstairs_running')!;

  it('a foreign-domain entry is foreignEntry=true and plans as kept; an own-domain entry stays deletable', async () => {
    const existing = await fetchExisting(hassFor('smartthings'), 'climate', zones, seasons);
    expect(up(existing).foreignEntry).toBe(true);
    expect(down(existing).foreignEntry).toBe(false);
    // spec is untouched by the flag (extraction parity with buildDesired)
    expect(up(existing).spec).toEqual({ name: 'Climate Upstairs running' });
    const p = plan([], existing);
    expect(p.delete.map((d) => d.id)).toEqual(['binary_sensor.climate_downstairs_running']);
    expect(p.noop).toEqual([
      { op: 'noop', id: 'binary_sensor.climate_upstairs_running', kind: 'template_sensor', kept: 'foreign integration' },
    ]);
  });

  it('an unreadable config_entries list makes no claim: foreignEntry undefined, delete planned as before (executor E2 still guards)', async () => {
    const existing = await fetchExisting(hassFor('smartthings', { entriesThrow: true }), 'climate', zones, seasons);
    expect(up(existing).foreignEntry).toBeUndefined();
    expect(plan([], existing).delete).toHaveLength(2);
  });
});

describe('backlog 55: the executor writes the text cap from the spec', () => {
  it('create sends max from the spec (255) and an Update forwards max to input_text/update', async () => {
    const { hass, calls } = fakeHass();
    const seed = emptyPlan();
    seed.create.push(create('input_text.climate_upstairs_applied_block', 'helper', { name: 'Climate Upstairs applied block', max: 255 }));
    await executePlan(hass, seed, ctx());
    const created = calls.find((c) => c.key === 'input_text/create')!;
    expect(created.data?.max).toBe(255);
    const p = emptyPlan();
    p.update.push({
      op: 'update',
      id: 'input_text.climate_upstairs_applied_block',
      kind: 'helper',
      spec: { name: 'Climate Upstairs applied block', max: 255 },
      from: { name: 'Climate Upstairs applied block', max: 100 },
    });
    const res = await executePlan(hass, p, ctx());
    expect(res.updated).toBe(1);
    const upd = calls.find((c) => c.key === 'input_text/update')!;
    expect(upd.data?.max).toBe(255);
    expect(upd.data?.name).toBe('Climate Upstairs applied block');
  });
});

// Review H1: the room writer must never exist beside the old writers.
describe('room control: the old writers are retired before the new one exists', () => {
  const signedAs = (body: Record<string, unknown>) => {
    const plain = { ...body, description: 'x' };
    return { ...plain, description: `x [mzcs-sig:${contentHash(plain)}]` };
  };
  const roomCtx = (log: string[]): ExecContext => ({
    ...ctx(log),
    steering: true,
    zones: [{ ...ZONES[0]!, rooms: [{ label: 'Room A', entity: 'sensor.room_a_temperature' }] }, ZONES[1]!],
  });
  const ENGINE = 'climate_mzcs_engine';
  const LEGACY = 'climate_mzcs_steering';
  const ROOM = 'climate_mzcs_room_upstairs';
  const migration = (): Plan => {
    const p = emptyPlan();
    p.create.push(create(`automation:${ROOM}`, 'automation'));
    p.update.push({ op: 'update', id: `automation:${ENGINE}`, kind: 'automation', spec: {}, from: {} });
    p.delete.push({ op: 'delete', id: `automation:${LEGACY}`, kind: 'automation' });
    return p;
  };
  const writes = (calls: Call[]) =>
    calls.filter((c) => /^(POST|DELETE) config\/automation/.test(c.key)).map((c) => c.key.replace('config/automation/config/', ''));
  const seeded = (edit: string[] = [], failOn?: (c: Call) => boolean) => {
    const f = fakeHass(failOn);
    for (const uid of [ENGINE, LEGACY]) {
      const body = signedAs({ id: uid, alias: uid, triggers: [], actions: [] });
      f.autos.set(uid, edit.includes(uid) ? { ...body, actions: [{ delay: 1 }] } : body);
    }
    return f;
  };

  it('beta.8 B-YAML-ENGINE: a running engine with no stored config (YAML) refuses room control; nothing is written', async () => {
    const { hass, calls, autos } = seeded();
    autos.delete(ENGINE);
    (hass.states as Record<string, unknown>)['automation.climate_schedule_engine'] = { entity_id: 'automation.climate_schedule_engine', state: 'on', attributes: { id: ENGINE } };
    const log: string[] = [];
    const res = await executePlan(hass, migration(), roomCtx(log));
    expect(res.ok).toBe(false);
    expect(writes(calls)).toEqual([]);
    expect(log.some((l) => l.startsWith('REFUSED: automation.climate_schedule_engine runs with id climate_mzcs_engine'))).toBe(true);
  });

  it('beta.8 B-YAML-ENGINE: no engine at all (none running) is still created', async () => {
    const { hass, calls, autos } = seeded();
    autos.delete(ENGINE);
    const res = await executePlan(hass, migration(), roomCtx([]));
    expect(writes(calls)[0]).toBe(`POST ${ENGINE}`);
    expect(res.created).toBeGreaterThan(0);
  });

  it('updates the engine and deletes the old steering automation first', async () => {
    const { hass, calls } = seeded();
    const res = await executePlan(hass, migration(), roomCtx([]));
    expect(res.ok).toBe(true);
    expect(writes(calls)).toEqual([`POST ${ENGINE}`, `DELETE ${LEGACY}`, `POST ${ROOM}`]);
    expect([res.created, res.updated, res.deleted]).toEqual([1, 1, 1]);
  });

  for (const uid of [ENGINE, LEGACY]) {
    it(`changes nothing when ${uid} was customized`, async () => {
      const { hass, calls } = seeded([uid]);
      const log: string[] = [];
      const res = await executePlan(hass, migration(), roomCtx(log));
      expect(res.ok).toBe(false);
      expect(writes(calls)).toEqual([]);
      expect(log.join('\n')).toContain('REFUSED');
    });
  }

  it('room control moved from one zone to another: if the new room automation fails, the engine covers both zones', async () => {
    const DOWN = 'climate_mzcs_room_downstairs';
    const { hass, autos } = seeded([], (c) => c.key === `POST config/automation/config/${DOWN}`);
    autos.set(ROOM, signedAs({ id: ROOM, alias: ROOM, triggers: [], actions: [] }));
    autos.delete(LEGACY);
    const log: string[] = [];
    const c: ExecContext = {
      ...ctx(log),
      steering: true,
      zones: [ZONES[0]!, { ...ZONES[1]!, rooms: [{ label: 'Room B', entity: 'sensor.room_b_temperature' }] }],
    };
    const p = emptyPlan();
    p.create.push(create(`automation:${DOWN}`, 'automation'));
    p.update.push({ op: 'update', id: `automation:${ENGINE}`, kind: 'automation', spec: {}, from: {} });
    p.delete.push({ op: 'delete', id: `automation:${ROOM}`, kind: 'automation' });
    const r = await executePlan(hass, p, c);
    expect(r.ok).toBe(false);
    expect(autos.has(ROOM)).toBe(false);
    expect(autos.has(DOWN)).toBe(false);
    const engine = JSON.stringify(autos.get(ENGINE));
    expect(engine).toContain('"climate.upstairs"');
    expect(engine).toContain('"climate.downstairs"');
  });

  it('creates no room automation when the engine cannot be updated', async () => {
    const { hass, calls } = seeded([], (c) => c.key === `POST config/automation/config/${ENGINE}`);
    const res = await executePlan(hass, migration(), roomCtx([]));
    expect(res.ok).toBe(false);
    expect(writes(calls)).not.toContain(`POST ${ROOM}`);
  });

  // Review 2, H1: an old engine without its label is planned for ADOPTION, not update.
  for (const bucket of ['adopt', 'noop'] as const) {
    it(`rewrites a stale engine that the plan only lists as ${bucket}`, async () => {
      const { hass, calls } = seeded();
      const p = migration();
      p.update = [];
      p[bucket].push({ op: bucket, id: `automation:${ENGINE}`, kind: 'automation', spec: {} } as never);
      const res = await executePlan(hass, p, roomCtx([]));
      expect(res.ok).toBe(true);
      expect(writes(calls)).toEqual([`POST ${ENGINE}`, `DELETE ${LEGACY}`, `POST ${ROOM}`]);
    });
  }

  // Review 2: a failed room create left the zone with neither writer.
  it('puts the previous engine back when a room automation cannot be created', async () => {
    const { hass, autos } = seeded([], (c) => c.key === `POST config/automation/config/${ROOM}`);
    const before = autos.get(ENGINE);
    const log: string[] = [];
    const res = await executePlan(hass, migration(), roomCtx(log));
    expect(res.ok).toBe(false);
    expect(autos.get(ENGINE)).toEqual(before);
    expect(autos.has(ROOM)).toBe(false);
    expect(res.updated).toBe(0);
    expect(log.join('\n')).toContain(`RESTORED ${ENGINE}`);
    expect(log.join('\n')).toContain(`snapshot before restore ${ENGINE}: {`);
  });

  it('removes a room automation that was created before restoring the engine', async () => {
    const SECOND = 'climate_mzcs_room_downstairs';
    const { hass, autos, calls } = seeded([], (c) => c.key === `POST config/automation/config/${SECOND}`);
    const c = roomCtx([]);
    c.zones = c.zones.map((z) => ({ ...z, rooms: [{ label: 'Room A', entity: 'sensor.room_a_temperature' }] }));
    const p = migration();
    p.create.push(create(`automation:${SECOND}`, 'automation'));
    expect((await executePlan(hass, p, c)).ok).toBe(false);
    expect(autos.has(ROOM)).toBe(false);
    expect(writes(calls).slice(-2)).toEqual([`DELETE ${ROOM}`, `POST ${ENGINE}`]);
  });

  it('changes nothing when a room automation already exists customized', async () => {
    const { hass, autos, calls } = seeded();
    autos.set(ROOM, { id: ROOM, alias: ROOM, triggers: [], actions: [] });
    expect((await executePlan(hass, migration(), roomCtx([]))).ok).toBe(false);
    expect(writes(calls)).toEqual([]);
  });

  // Review 3, H1: the room automation is already registered, so nothing is created.
  for (const bucket of ['adopt', 'noop'] as const) {
    it(`rewrites a stale engine when a room automation is already there (${bucket})`, async () => {
      const { hass, calls } = seeded();
      const p = migration();
      p.create = [];
      p.update = [];
      p[bucket].push({ op: bucket, id: `automation:${ROOM}`, kind: 'automation', spec: {} } as never);
      expect((await executePlan(hass, p, roomCtx([]))).ok).toBe(true);
      expect(writes(calls)).toEqual([`POST ${ENGINE}`, `DELETE ${LEGACY}`]);
    });
  }

  // Review 3 follow-up: two writers are never allowed, created now or not.
  const handEdited = (climate: string) => {
    const f = seeded();
    const body = f.autos.get(ENGINE)!;
    f.autos.set(ENGINE, { ...body, actions: [{ action: 'climate.set_temperature', target: { entity_id: climate } }] });
    const p = migration();
    p.create = [];
    p.update = [];
    p.delete = [];
    p.noop.push({ op: 'noop', id: `automation:${ROOM}`, kind: 'automation' } as never);
    f.autos.delete(LEGACY);
    return { ...f, p };
  };

  it('refuses a hand-edited engine that still writes a room zone, with nothing new to create', async () => {
    const { hass, calls, p } = handEdited('climate.upstairs');
    const log: string[] = [];
    expect((await executePlan(hass, p, roomCtx(log))).ok).toBe(false);
    expect(writes(calls)).toEqual([]);
    expect(log.join('\n')).toContain('REFUSED');
  });

  // Review 4: it can drive a thermostat by area or label, which no id match sees.
  it('refuses a hand-edited engine even when it names no room thermostat', async () => {
    const { hass, calls, p } = handEdited('climate.elsewhere');
    expect((await executePlan(hass, p, roomCtx([]))).ok).toBe(false);
    expect(writes(calls)).toEqual([]);
  });

  // Review 4, NEW-1: the engine was rewritten on the adopt/noop path with no snapshot.
  it('snapshots and restores the engine when nothing new is created', async () => {
    const { hass, autos } = seeded([], (c) => c.key === `DELETE config/automation/config/${LEGACY}`);
    const before = autos.get(ENGINE);
    const p = migration();
    p.create = [];
    p.update = [];
    p.noop.push({ op: 'noop', id: `automation:${ROOM}`, kind: 'automation' } as never);
    const log: string[] = [];
    expect((await executePlan(hass, p, roomCtx(log))).ok).toBe(false);
    expect(autos.get(ENGINE)).toEqual(before);
    expect(log.join('\n')).toContain(`snapshot ${ENGINE}`);
  });

  // Review 5: the reverse handover. The engine took a zone back before its room writer was gone.
  for (const [how, steering] of [['steering is turned off', false], ['a zone loses its room sensors', true]] as const) {
    const removal = (): Plan => {
      const p = migration();
      p.create = [];
      p.delete = [{ op: 'delete', id: `automation:${ROOM}`, kind: 'automation' }];
      return p;
    };
    const after = (log: string[]): ExecContext => ({ ...ctx(log), steering, zones: steering ? [ZONES[0]!, ZONES[1]!] : roomCtx([]).zones });
    const withRoom = (failOn?: (c: Call) => boolean) => {
      const f = seeded([], failOn);
      f.autos.set(ROOM, signedAs({ id: ROOM, alias: ROOM, triggers: [], actions: [] }));
      return f;
    };

    it(`deletes the room automation before the engine takes the zone back when ${how}`, async () => {
      const { hass, autos, calls } = withRoom();
      expect((await executePlan(hass, removal(), after([]))).ok).toBe(true);
      expect(writes(calls)).toEqual([`DELETE ${ROOM}`, `POST ${ENGINE}`]);
      expect(JSON.stringify(autos.get(ENGINE))).toContain('"climate.upstairs"');
    });

    it(`keeps the engine off the zone when that delete fails as ${how}`, async () => {
      const { hass, autos } = withRoom((c) => c.key === `DELETE config/automation/config/${ROOM}`);
      const log: string[] = [];
      expect((await executePlan(hass, removal(), after(log))).ok).toBe(false);
      expect(autos.has(ROOM)).toBe(true);
      expect(JSON.stringify(autos.get(ENGINE))).not.toContain('"climate.upstairs"');
      expect(JSON.stringify(autos.get(ENGINE))).toContain('"climate.downstairs"');
      expect(log.join('\n')).toContain('LEFTOVER ROOM AUTOMATIONS for upstairs');
    });
  }

  // beta.5 item 3: an Apply whose only change is a room delete; the engine is already
  // current (noop), so it schedules the zone the moment the room automation is gone.
  describe('a delete-only Apply still runs the room preflight', () => {
    const deleteOnly = (): Plan => {
      const p = emptyPlan();
      p.noop.push({ op: 'noop', id: `automation:${ENGINE}`, kind: 'automation' } as never);
      p.delete.push({ op: 'delete', id: `automation:${ROOM}`, kind: 'automation' });
      return p;
    };
    const withRoom = (failOn?: (c: Call) => boolean) => {
      const f = seeded([], failOn);
      f.autos.set(ROOM, signedAs({ id: ROOM, alias: ROOM, triggers: [], actions: [] }));
      return f;
    };
    const reads = (calls: Call[]) => calls.filter((c) => c.key.startsWith('GET config/automation/config/climate_mzcs_room_')).length;

    it('reads every room automation before the delete, and confirms it gone', async () => {
      const { hass, autos, calls } = withRoom();
      const res = await executePlan(hass, deleteOnly(), ctx([]));
      expect(res.ok).toBe(true);
      // Preflight reads every zone first; the delete reads its target, then confirms it gone.
      expect(calls.slice(0, ZONES.length).map((c) => c.key)).toEqual(ZONES.map((z) => `GET config/automation/config/climate_mzcs_room_${z.slug}`));
      expect(reads(calls)).toBe(ZONES.length + 2);
      expect(writes(calls)).toEqual([`DELETE ${ROOM}`]);
      expect(autos.has(ROOM)).toBe(false);
      expect(res.deleted).toBe(1);
    });

    it('refuses before any write when a room automation cannot be read', async () => {
      const { hass, calls } = withRoom((c) => c.key === probe);
      const log: string[] = [];
      expect((await executePlan(hass, deleteOnly(), ctx(log))).ok).toBe(false);
      expect(writes(calls)).toEqual([]);
      expect(log.join('\n')).toContain(`REFUSED: ${ROOM} could not be read`);
    });

    it('a failed delete is reported, saying the engine and the room automation may both be writing', async () => {
      const { hass, autos } = withRoom((c) => c.key === `DELETE config/automation/config/${ROOM}`);
      const log: string[] = [];
      expect((await executePlan(hass, deleteOnly(), ctx(log))).ok).toBe(false);
      expect(autos.has(ROOM)).toBe(true);
      expect(log.join('\n')).toContain('LEFTOVER ROOM AUTOMATIONS for upstairs');
      expect(log.join('\n')).toContain('the engine AND the room automation may both be writing');
    });
  });

  // A leftover room automation keeps what it reads, so it never runs half-wired.
  const HELPERS = [
    'input_text.climate_upstairs_room_state',
    'input_text.climate_upstairs_room_hold',
    'input_select.climate_upstairs_target_room',
    // Contract v2: the mode schedules the room automation triggers on, by literal id.
    ...['heat', 'cool', 'heat_cool'].flatMap((m) => [`schedule.climate_upstairs_${m}`, `schedule.climate_upstairs_${m}_holiday`]),
  ];
  // The real config: what is kept is what the writer reads.
  const writer = () => {
    const c = roomCtx([]);
    return roomAutomation(c.prefix, c.zones[0]!, 'eco', 'input_boolean.off_peak_day');
  };
  for (const [how, edit, failDelete] of [['the delete fails', false, true], ['it was customized', true, false], ['', false, false]] as const) {
    const name = how ? `keeps the room helpers when ${how}` : 'deletes the room helpers once the room automation is gone';
    it(name, async () => {
      const { hass, autos, calls } = seeded([], (c) => failDelete && c.key === `DELETE config/automation/config/${ROOM}`);
      const body = writer();
      autos.set(ROOM, edit ? { ...body, mode: 'single' } : body);
      // A teardown-shaped plan, helpers listed FIRST.
      const p = emptyPlan();
      for (const id of HELPERS) p.delete.push({ op: 'delete', id, kind: id.startsWith('schedule.') ? 'schedule' : 'helper' });
      p.delete.push({ op: 'delete', id: `automation:${ROOM}`, kind: 'automation' });
      const log: string[] = [];
      await executePlan(hass, p, roomCtx(log));
      const deleted = calls.filter((c) => /^(input_text|input_select|schedule)\/delete$/.test(c.key)).length;
      expect(deleted).toBe(how ? 0 : HELPERS.length);
      if (how) expect(log.join('\n')).toContain(`KEEP ${HELPERS[0]} - its room automation still exists`);
    });
  }

  // Review 6: neither listed nor registered, so only a config read can find it.
  // Review 6: a plain install must never lose a zone to a failed room-automation read.
  const plainUpdate = (): Plan => {
    const p = migration();
    p.create = [];
    p.delete = [];
    return p;
  };
  const probe = `GET config/automation/config/${ROOM}`;

  it('refuses before any write when a room automation cannot be read', async () => {
    const { hass, calls } = seeded([], (c) => c.key === probe);
    const log: string[] = [];
    expect((await executePlan(hass, plainUpdate(), ctx(log))).ok).toBe(false);
    expect(calls.map((c) => c.key)).toEqual([probe]);
    expect(log.join('\n')).toContain(`REFUSED: ${ROOM} could not be read`);
  });

  // Sol preflight review: the text "not found" outvoted an explicit 503.
  const answering = (answer: unknown) => {
    const f = seeded();
    const base = f.hass.callApi!;
    f.hass.callApi = async (method, path, data) => {
      if (`${method} ${path}` === probe) throw answer;
      return base(method, path, data);
    };
    return f;
  };

  it('refuses when the read fails with a status other than 404, whatever its text says', async () => {
    const { hass, calls } = answering({ status_code: 503, body: { message: 'Upstream host not found' } });
    expect((await executePlan(hass, plainUpdate(), ctx([]))).ok).toBe(false);
    expect(calls).toEqual([]);
  });

  it('reads a plain 404 as no room automation', async () => {
    const { hass, autos } = answering({ status_code: 404, body: { message: 'Resource not found' } });
    expect((await executePlan(hass, plainUpdate(), ctx([]))).ok).toBe(true);
    expect(JSON.stringify(autos.get(ENGINE))).toContain('"climate.upstairs"');
  });

  it('does not read a zone again once preflight found no room automation', async () => {
    let reads = 0;
    const { hass, autos } = seeded([], (c) => c.key === probe && ++reads > 1);
    expect((await executePlan(hass, plainUpdate(), ctx([]))).ok).toBe(true);
    expect(JSON.stringify(autos.get(ENGINE))).toContain('"climate.upstairs"');
  });

  it('keeps the engine off a zone whose room automation is only a stored config', async () => {
    const { hass, autos } = seeded();
    autos.set(ROOM, writer());
    const p = migration();
    p.create = [];
    p.delete = [];
    expect((await executePlan(hass, p, { ...roomCtx([]), steering: false })).ok).toBe(false);
    expect(JSON.stringify(autos.get(ENGINE))).not.toContain('"climate.upstairs"');
  });

  it('reports failure when the engine update does not land', async () => {
    const { hass } = seeded([], (c) => c.key === `POST config/automation/config/${ENGINE}`);
    const p = migration();
    p.create = [];
    p.delete = [];
    expect((await executePlan(hass, p, { ...roomCtx([]), steering: false })).ok).toBe(false);
  });

  it('keeps the engine off a zone whose room automation the plan does not list', async () => {
    const { hass, autos } = seeded();
    autos.set(ROOM, { id: ROOM, alias: ROOM, triggers: [], actions: [] });
    hass.states['automation.room_writer'] = { entity_id: 'automation.room_writer', state: 'on', attributes: { id: ROOM } } as never;
    const p = migration();
    p.create = [];
    p.delete = [];
    await executePlan(hass, p, { ...roomCtx([]), steering: false });
    expect(JSON.stringify(autos.get(ENGINE))).not.toContain('"climate.upstairs"');
  });

  it('logs that there was no engine before writing one', async () => {
    const { hass, autos } = seeded();
    autos.delete(ENGINE);
    const log: string[] = [];
    await executePlan(hass, migration(), roomCtx(log));
    expect(log.join('\n')).toContain(`snapshot ${ENGINE}: no engine before`);
  });

  it('restores the engine when its own write lands and then reports failure', async () => {
    const { hass, autos } = seeded();
    const before = autos.get(ENGINE);
    const real = hass.callApi!;
    let failed = false;
    hass.callApi = async (method, path, data) => {
      const out = await real(method, path, data);
      if (!failed && method === 'POST' && path.endsWith(ENGINE)) {
        failed = true;
        throw new Error('timed out');
      }
      return out;
    };
    expect((await executePlan(hass, migration(), roomCtx([]))).ok).toBe(false);
    expect(autos.get(ENGINE)).toEqual(before);
    expect(autos.has(ROOM)).toBe(false);
  });

  it('an engine edited by hand while Apply runs is not put back over the edit', async () => {
    const { hass, autos } = seeded([], (c) => {
      if (c.key !== `POST config/automation/config/${ROOM}`) return false;
      autos.set(ENGINE, { ...autos.get(ENGINE), alias: 'mine' });
      return true;
    });
    const log: string[] = [];
    expect((await executePlan(hass, migration(), roomCtx(log))).ok).toBe(false);
    expect(autos.get(ENGINE)?.alias).toBe('mine');
    expect(log.join('\n')).toContain(`KEPT ${ENGINE}`);
  });

  it('covers only the zones whose room automation is gone when a removal fails', async () => {
    const SECOND = 'climate_mzcs_room_downstairs';
    const { hass, autos } = seeded([], (c) => c.key === `POST config/automation/config/${SECOND}` || c.key === `DELETE config/automation/config/${ROOM}`);
    const before = autos.get(ENGINE);
    const log: string[] = [];
    const c = roomCtx(log);
    c.zones = c.zones.map((z) => ({ ...z, rooms: [{ label: 'Room A', entity: 'sensor.room_a_temperature' }] }));
    const p = migration();
    p.create.push(create(`automation:${SECOND}`, 'automation'));
    expect((await executePlan(hass, p, c)).ok).toBe(false);
    // Review 4: the old engine would have been a second writer for the leftover zone.
    expect(autos.get(ENGINE)).not.toEqual(before);
    const engine = JSON.stringify(autos.get(ENGINE));
    expect(engine).not.toContain('"climate.upstairs"');
    expect(engine).toContain('"climate.downstairs"');
    expect(log.join('\n')).toContain(`ROLLBACK FAILED for ${ROOM}`);
    expect(log.join('\n')).toContain('LEFTOVER ROOM AUTOMATIONS for upstairs');
  });

  it('never deletes a room automation that existed before this Apply', async () => {
    const SECOND = 'climate_mzcs_room_downstairs';
    const { hass, autos, calls } = seeded([], (c) => c.key === `POST config/automation/config/${SECOND}`);
    const body = { id: ROOM, alias: ROOM, triggers: [], actions: [], description: 'x' };
    autos.set(ROOM, { ...body, description: `x [mzcs-sig:${contentHash(body)}]` });
    const c = roomCtx([]);
    c.zones = c.zones.map((z) => ({ ...z, rooms: [{ label: 'Room A', entity: 'sensor.room_a_temperature' }] }));
    const p = migration();
    p.create.push(create(`automation:${SECOND}`, 'automation'));
    expect((await executePlan(hass, p, c)).ok).toBe(false);
    expect(autos.has(ROOM)).toBe(true);
    expect(writes(calls)).not.toContain(`DELETE ${ROOM}`);
    expect(JSON.stringify(autos.get(ENGINE))).not.toContain('"climate.upstairs"');
  });

  it('refuses when the old automation exists but the plan would leave it', async () => {
    const { hass, calls } = seeded();
    const p = migration();
    p.delete = [];
    expect((await executePlan(hass, p, roomCtx([]))).ok).toBe(false);
    expect(writes(calls)).toEqual([]);
  });
});

describe('contract v2 delete safety: one Apply creates the mode schedules, updates, then deletes the season objects', () => {
  const WEEK = { monday: [{ from: '06:00:00', to: '24:00:00', data: { block: 'Day', mode: 'heat', heat_temp: 68 } }] };
  const modeSchedule = (): Extract<PlanAction, { op: 'create' }> => ({
    op: 'create',
    id: 'schedule.climate_upstairs_heat',
    kind: 'schedule',
    spec: { name: 'Climate Upstairs Heat' },
    meta: { week: WEEK },
  });
  // A pristine automation from an older generation: signed, but not what the
  // current generator emits, so a restore is visible.
  const oldBody = (uid: string): Record<string, unknown> => {
    const cfg = { id: uid, alias: `Old ${uid}`, description: 'older generation', triggers: [], actions: [] };
    return { ...cfg, description: `${cfg.description} [mzcs-sig:${contentHash(cfg)}]` };
  };
  const upd = (uid: string): Extract<PlanAction, { op: 'update' }> =>
    ({ op: 'update', id: `automation:${uid}`, kind: 'automation', spec: {}, from: {} }) as Extract<PlanAction, { op: 'update' }>;
  const migration = (): Plan => ({
    create: [modeSchedule()],
    adopt: [],
    update: [upd('climate_mzcs_watchdog'), upd('climate_mzcs_runtime_learning')],
    delete: [
      { op: 'delete', id: 'schedule.climate_upstairs_summer', kind: 'schedule' },
      { op: 'delete', id: 'input_select.climate_season', kind: 'helper' },
    ],
    noop: [],
  });
  const seed = (autos: Map<string, Record<string, unknown>>) => {
    for (const uid of ['climate_mzcs_watchdog', 'climate_mzcs_runtime_learning']) autos.set(uid, oldBody(uid));
  };
  const deletes = (calls: Call[]) => calls.filter((c) => c.key.endsWith('/delete')).map((c) => `${c.key} ${String(c.data?.schedule_id ?? c.data?.input_select_id ?? '')}`);

  it('a created schedule that reads back with a different week undoes the run before any update or delete', async () => {
    const { hass, calls, autos } = fakeHass();
    seed(autos);
    const inner = hass.callWS!;
    hass.callWS = async (msg) => {
      const res = await inner(msg);
      if (msg.type !== 'schedule/list') return res;
      return (res as Array<Record<string, unknown>>).map((i) => (i.id === 'climate_upstairs_heat' ? { ...i, monday: [] } : i));
    };
    const log: string[] = [];
    const res = await executePlan(hass, migration(), ctx(log));
    expect(res.ok).toBe(false);
    expect(log.some((l) => l.startsWith('ERROR during create') && l.includes('read back with a different monday'))).toBe(true);
    expect(calls.some((c) => c.key.startsWith('POST config/automation/config/'))).toBe(false);
    // the only delete is the rollback of this run's own create
    expect(deletes(calls)).toEqual(['schedule/delete climate_upstairs_heat']);
  });

  it('an update that fails puts every updated automation back and removes the creates; nothing is deleted', async () => {
    let failed = false;
    const once = (c: Call) => !failed && c.key === 'POST config/automation/config/climate_mzcs_runtime_learning' && (failed = true);
    const { hass, calls, autos } = fakeHass(once);
    seed(autos);
    const before = oldBody('climate_mzcs_watchdog');
    const log: string[] = [];
    const res = await executePlan(hass, migration(), ctx(log));
    expect(res.ok).toBe(false);
    expect(res.updated).toBe(0);
    // the watchdog was regenerated, then restored to its pre-Apply body
    expect(calls.filter((c) => c.key === 'POST config/automation/config/climate_mzcs_watchdog')).toHaveLength(2);
    expect(autos.get('climate_mzcs_watchdog')).toEqual(before);
    expect(log).toContain('RESTORED climate_mzcs_watchdog to its previous config');
    expect(deletes(calls)).toEqual(['schedule/delete climate_upstairs_heat']);
  });

  it('when a restore also fails, the creates are KEPT (the new automation still reads them) and nothing is deleted', async () => {
    const { hass, calls, autos } = fakeHass((c) => c.key === 'POST config/automation/config/climate_mzcs_runtime_learning');
    seed(autos);
    const log: string[] = [];
    const res = await executePlan(hass, migration(), ctx(log));
    expect(res.ok).toBe(false);
    expect(log.some((l) => l.startsWith('RESTORE FAILED for climate_mzcs_runtime_learning'))).toBe(true);
    expect(log.some((l) => l.startsWith("KEPT this run's creates"))).toBe(true);
    expect(deletes(calls)).toEqual([]);
  });

  it('a customized engine is kept, and then the old schedules and helpers it may read are kept too', async () => {
    const { hass, calls, autos } = fakeHass();
    seed(autos);
    autos.set('climate_mzcs_engine', { id: 'climate_mzcs_engine', alias: 'mine', description: 'hand-built' });
    const p = migration();
    p.update.push(upd('climate_mzcs_engine'));
    const log: string[] = [];
    const res = await executePlan(hass, p, ctx(log));
    expect(res.ok).toBe(false);
    expect(deletes(calls)).toEqual([]);
    expect(log).toContain('KEEP schedule.climate_upstairs_summer - a customized schedule automation was kept and may still read it');
    expect(res.created).toBe(1);
  });

  it('an engine with no stored config (404: a YAML engine still runs) keeps the old schedules too', async () => {
    const { hass, calls, autos } = fakeHass();
    seed(autos);
    autos.delete('climate_mzcs_engine');
    const p = migration();
    p.update.push(upd('climate_mzcs_engine'));
    const log: string[] = [];
    const res = await executePlan(hass, p, ctx(log));
    expect(res.ok).toBe(false);
    expect(deletes(calls)).toEqual([]);
    expect(log.some((l) => l.startsWith('KEEP automation:climate_mzcs_engine - it has no stored config'))).toBe(true);
  });

  it('an automation overwritten by a Create upsert is journaled and put back like an Update', async () => {
    let failed = false;
    const { hass, autos } = fakeHass((c) => !failed && c.key === 'POST config/automation/config/climate_mzcs_runtime_learning' && (failed = true));
    seed(autos);
    const p = migration();
    p.update = [upd('climate_mzcs_runtime_learning')];
    p.create.push(create('automation:climate_mzcs_watchdog', 'automation'));
    const log: string[] = [];
    await executePlan(hass, p, ctx(log));
    expect(autos.get('climate_mzcs_watchdog')).toEqual(oldBody('climate_mzcs_watchdog'));
    expect(log).toContain('RESTORED climate_mzcs_watchdog to its previous config');
  });

  it('room automations removed early: the new engine is KEPT (it alone covers those zones) and so are the creates', async () => {
    let failed = false;
    const { hass, calls, autos } = fakeHass((c) => !failed && c.key === 'POST config/automation/config/climate_mzcs_runtime_learning' && (failed = true));
    seed(autos);
    autos.set('climate_mzcs_room_upstairs', oldBody('climate_mzcs_room_upstairs'));
    autos.set('climate_mzcs_engine', oldBody('climate_mzcs_engine'));
    const p = migration();
    p.update = [upd('climate_mzcs_engine'), upd('climate_mzcs_runtime_learning')];
    p.delete.push({ op: 'delete', id: 'automation:climate_mzcs_room_upstairs', kind: 'automation' });
    const log: string[] = [];
    const res = await executePlan(hass, p, ctx(log));
    expect(res.ok).toBe(false);
    expect(autos.has('climate_mzcs_room_upstairs')).toBe(false);
    expect(autos.get('climate_mzcs_engine')).not.toEqual(oldBody('climate_mzcs_engine'));
    expect(log).toContain('KEPT the new automations: room automations were removed earlier in this run');
    expect(deletes(calls)).toEqual([]);
  });

  it('beta.8 B-R2F2: room control off and a CREATE fails before the engine update: the engine is regenerated for that zone', async () => {
    const { hass, calls, autos } = fakeHass((c) => c.key === 'POST config/automation/config/climate_mzcs_watchdog');
    seed(autos);
    autos.set('climate_mzcs_room_upstairs', oldBody('climate_mzcs_room_upstairs'));
    autos.set('climate_mzcs_engine', oldBody('climate_mzcs_engine'));
    const p = migration();
    p.update = [upd('climate_mzcs_engine')];
    p.create.push(create('automation:climate_mzcs_watchdog', 'automation'));
    p.delete.push({ op: 'delete', id: 'automation:climate_mzcs_room_upstairs', kind: 'automation' });
    const log: string[] = [];
    const res = await executePlan(hass, p, ctx(log));
    expect(res.ok).toBe(false);
    expect(autos.has('climate_mzcs_room_upstairs')).toBe(false);
    // The old engine left Upstairs out (its room automation wrote it); the zone must not end with no writer.
    expect(autos.get('climate_mzcs_engine')).not.toEqual(oldBody('climate_mzcs_engine'));
    expect(log.some((l) => l.startsWith('REGENERATED climate_mzcs_engine'))).toBe(true);
    expect(deletes(calls)).toEqual([]);
  });

  // Room control turned off, then a create fails: the room automation is already gone.
  const ENGINE = 'climate_mzcs_engine';
  const roomOffFails = async (engine: Record<string, unknown>, engineReadable: (reads: number) => boolean = () => true) => {
    let reads = 0;
    const { hass, calls, autos } = fakeHass(
      (c) =>
        c.key === 'POST config/automation/config/climate_mzcs_watchdog' ||
        (c.key === `GET config/automation/config/${ENGINE}` && !engineReadable(++reads)),
    );
    seed(autos);
    autos.set('climate_mzcs_room_upstairs', oldBody('climate_mzcs_room_upstairs'));
    autos.set(ENGINE, engine);
    const p = migration();
    p.update = [upd(ENGINE)];
    p.create.push(create('automation:climate_mzcs_watchdog', 'automation'));
    p.delete.push({ op: 'delete', id: 'automation:climate_mzcs_room_upstairs', kind: 'automation' });
    const log: string[] = [];
    const res = await executePlan(hass, p, ctx(log));
    expect(res.ok).toBe(false);
    expect(autos.has('climate_mzcs_room_upstairs')).toBe(false);
    return { autos, reads, log, posted: calls.some((c) => c.key === `POST config/automation/config/${ENGINE}`) };
  };

  it('a hand-edited engine is not replaced when a failed Apply is undone, and the log names the uncovered zone', async () => {
    for (const mine of [
      { id: ENGINE, alias: 'mine', description: 'hand-built' },
      { ...oldBody(ENGINE), actions: [{ action: 'notify.notify' }] }, // edited, old signature still there
    ]) {
      const r = await roomOffFails(mine);
      expect(r.posted).toBe(false);
      expect(r.autos.get(ENGINE)).toEqual(mine);
      expect(r.log.some((l) => l.startsWith('REGENERATED'))).toBe(false);
      const line = r.log.find((l) => l.startsWith(`KEPT ${ENGINE}`));
      expect(line).toContain('edited by hand');
      expect(line).toContain('upstairs may have NO scheduled writes');
    }
  });

  it('an engine that stops answering is still regenerated when this run read it untouched before', async () => {
    const r = await roomOffFails(oldBody(ENGINE), (n) => n === 1);
    expect(r.reads).toBeGreaterThan(1);
    expect(r.autos.get(ENGINE)).not.toEqual(oldBody(ENGINE));
    expect(r.log.some((l) => l.startsWith(`REGENERATED ${ENGINE}`))).toBe(true);
  });

  it('an engine that stops answering is kept when this run read it as hand-edited before', async () => {
    const mine = { id: ENGINE, alias: 'mine', description: 'hand-built' };
    const r = await roomOffFails(mine, (n) => n === 1);
    expect(r.posted).toBe(false);
    expect(r.autos.get(ENGINE)).toEqual(mine);
  });

  it('an engine that never answers is not written, and the log says what to do', async () => {
    const r = await roomOffFails(oldBody(ENGINE), () => false);
    expect(r.posted).toBe(false);
    const line = r.log.find((l) => l.startsWith(`KEPT ${ENGINE}`));
    expect(line).toContain('could not be read');
    expect(line).toContain('upstairs may have NO scheduled writes');
    expect(line).toContain('run Apply again');
  });

  it('a created automation that cannot be rolled back keeps the schedules it reads', async () => {
    let failed = false;
    const { hass, calls } = fakeHass(
      (c) =>
        (!failed && c.key === 'POST config/automation/config/climate_mzcs_runtime_learning' && (failed = true)) ||
        c.key === 'DELETE config/automation/config/climate_mzcs_watchdog',
    );
    const p = migration();
    p.update = [];
    p.create.push(create('automation:climate_mzcs_watchdog', 'automation'), create('automation:climate_mzcs_runtime_learning', 'automation'));
    const log: string[] = [];
    await executePlan(hass, p, ctx(log));
    expect(log.some((l) => l.startsWith('ROLLBACK FAILED for climate_mzcs_watchdog'))).toBe(true);
    expect(deletes(calls).filter((d) => d.startsWith('schedule/'))).toEqual([]);
  });

  it('a customized engine met by a Create or a Delete keeps the old schedules and helpers too', async () => {
    for (const where of ['create', 'delete'] as const) {
      const { hass, calls, autos } = fakeHass();
      seed(autos);
      autos.set('climate_mzcs_engine', { id: 'climate_mzcs_engine', alias: 'mine', description: 'hand-built' });
      const p = migration();
      if (where === 'create') p.create.push(create('automation:climate_mzcs_engine', 'automation'));
      else p.delete.unshift({ op: 'delete', id: 'schedule.climate_upstairs_winter', kind: 'schedule' }, { op: 'delete', id: 'automation:climate_mzcs_engine', kind: 'automation' });
      const res = await executePlan(hass, p, ctx([]));
      expect(res.ok, where).toBe(false);
      expect(deletes(calls), where).toEqual([]);
    }
  });

  it('a restored Create upsert is no longer counted as created', async () => {
    let failed = false;
    const { hass, autos } = fakeHass((c) => !failed && c.key === 'POST config/automation/config/climate_mzcs_runtime_learning' && (failed = true));
    seed(autos);
    const p = migration();
    p.create = [create('automation:climate_mzcs_watchdog', 'automation')];
    p.update = [upd('climate_mzcs_runtime_learning')];
    const res = await executePlan(hass, p, ctx([]));
    expect(res).toMatchObject({ created: 0, updated: 0, ok: false });
  });

  it('a delete that fails stops deleting and KEEPS the creates and updates, naming what is left', async () => {
    const { hass, calls, autos } = fakeHass((c) => c.key === 'schedule/delete' && c.data?.schedule_id === 'climate_upstairs_summer');
    seed(autos);
    const log: string[] = [];
    const res = await executePlan(hass, migration(), ctx(log));
    expect(res.ok).toBe(false);
    expect(res).toMatchObject({ created: 1, updated: 2, deleted: 0 });
    expect(autos.get('climate_mzcs_watchdog')).not.toEqual(oldBody('climate_mzcs_watchdog'));
    // no rollback: the created schedule is never deleted, the select never reached
    expect(deletes(calls)).toEqual(['schedule/delete climate_upstairs_summer']);
    expect(log.some((l) => l.includes('Not deleted: schedule.climate_upstairs_summer, input_select.climate_season'))).toBe(true);
    expect(log.some((l) => l.includes('rolling back'))).toBe(false);
  });
});
