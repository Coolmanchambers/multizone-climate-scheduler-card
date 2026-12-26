// A stateful stand-in for Home Assistant: the storage collections, registry,
// config entries and automation configs the card reads and writes, kept the way
// HA keeps them, so one install can be written by one card version and upgraded
// by another. It dumps to JSON and loads back.
//
// Browser-safe (the dev harness loads it too). Automations do not run here.
import type { HassEntity, HassLike } from '../../src/ha-types';

type Obj = Record<string, unknown>;

interface RegistryRow {
  unique_id: string;
  labels: string[];
  config_entry_id?: string;
  /** Display-name override set in the registry. */
  name?: string;
}

export interface HaDump {
  states: Record<string, HassEntity>;
  registry: Record<string, RegistryRow>;
  collections: Record<string, Obj[]>;
  entries: Record<string, { domain: string; fields: Obj }>;
  automations: Record<string, Obj>;
}

export const COLLECTIONS = ['timer', 'input_text', 'input_select', 'input_number', 'input_boolean', 'schedule'];
const DAYS = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];

/** HA's slugify turns accented letters into plain ones first. */
const slug = (s: string): string => s.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
const clone = <T>(v: T): T => JSON.parse(JSON.stringify(v)) as T;
const notFound = (message: string): Error => Object.assign(new Error(message), { status_code: 404, body: { message } });

/** What a new helper's state reads right after HA creates it. */
function initialState(domain: string, item: Obj): string {
  if (domain === 'timer') return 'idle';
  if (domain === 'input_boolean') return 'off';
  if (domain === 'input_select') return String((item.options as string[])[0]);
  if (domain === 'input_number') return String(item.min);
  return '';
}

export class FakeHa {
  private d: HaDump;
  private flows = new Map<string, { handler: string; menu?: string }>();
  private listeners: Array<() => void> = [];
  private count = 0;
  /** Every write, in order: `op target`. */
  public writes: string[] = [];
  /** Called after each write has landed. */
  public onWrite?: (what: string) => void;

  /** `now` decides which schedule row is in force. */
  constructor(
    dump?: HaDump,
    public now: Date = new Date(),
  ) {
    this.d = dump ? clone(dump) : { states: {}, registry: {}, collections: {}, entries: {}, automations: {} };
    for (const c of COLLECTIONS) this.d.collections[c] ??= [];
    this.count = Object.keys(this.d.entries).length;
    this.refreshSchedules();
  }

  public dump(): HaDump {
    return clone(this.d);
  }

  public onChange(fn: () => void): void {
    this.listeners.push(fn);
  }

  /** The frozen view a card holds: later writes do not show in it. */
  public hass(): HassLike {
    return {
      states: clone(this.d.states),
      config: { version: '2026.12.0', unit_system: { temperature: '°F' } },
      callService: (domain, service, data) => this.service(domain, service, data ?? {}),
      callWS: (msg) => this.ws(clone(msg)),
      callApi: (method, path, data) => this.api(method, path, clone(data ?? {})),
    };
  }

  public set(id: string, state: string, attributes: Obj = {}): void {
    this.d.states[id] = { state, attributes: { ...this.d.states[id]?.attributes, ...attributes } };
    this.changed();
  }

  private changed(): void {
    for (const l of this.listeners) l();
  }

  private wrote(what: string): void {
    this.writes.push(what);
    this.refreshSchedules();
    this.changed();
    this.onWrite?.(what);
  }

  /** Storage id -> entity id: a renamed entity keeps its storage id. */
  private entityOf(domain: string, id: string): string {
    const hit = Object.entries(this.d.registry).find(([e, r]) => e.startsWith(`${domain}.`) && r.unique_id === id);
    return hit?.[0] ?? `${domain}.${id}`;
  }

  private refreshSchedules(): void {
    const day = DAYS[this.now.getDay()]!;
    const hms = this.now.toTimeString().slice(0, 8);
    for (const item of this.d.collections.schedule ?? []) {
      const rows = (item[day] ?? []) as Array<{ from: string; to: string; data?: Obj }>;
      const row = rows.find((r) => r.from <= hms && hms < r.to);
      this.d.states[this.entityOf('schedule', String(item.id))] = {
        state: row ? 'on' : 'off',
        attributes: { editable: true, friendly_name: item.name, ...(row?.data ?? {}) },
      };
    }
  }

  private async service(domain: string, service: string, data: Obj): Promise<void> {
    const id = String(data.entity_id ?? '');
    const st = this.d.states[id];
    if (!st) return; // HA skips a missing entity
    const to: Record<string, unknown> = {
      'input_boolean.turn_on': 'on',
      'input_boolean.turn_off': 'off',
      'input_text.set_value': data.value,
      'input_number.set_value': data.value,
      'input_select.select_option': data.option,
      'timer.cancel': 'idle',
      'timer.start': 'active',
    };
    const next = to[`${domain}.${service}`];
    if (next !== undefined) this.d.states[id] = { ...st, state: String(next) };
    this.wrote(`service ${domain}.${service} ${id}`);
  }

  private async ws(msg: Obj): Promise<unknown> {
    const t = String(msg.type);
    const [domain, op] = t.split('/') as [string, string];
    if (COLLECTIONS.includes(domain)) {
      const items = this.d.collections[domain]!;
      const { type: _t, [`${domain}_id`]: target, ...body } = msg;
      if (op === 'list') return clone(items);
      if (op === 'create') {
        let id = slug(String(body.name));
        while (items.some((i) => i.id === id)) id = `${id}_2`;
        const item: Obj = { ...body, id };
        items.push(item);
        const entity = `${domain}.${id}`;
        this.d.registry[entity] = { unique_id: id, labels: [] };
        this.setItemState(domain, entity, item, initialState(domain, item));
        this.wrote(`create ${entity}`);
        return clone(item);
      }
      const at = items.findIndex((i) => i.id === target);
      if (at < 0) throw notFound(`Unable to find ${domain}_id ${String(target)}`);
      const entity = this.entityOf(domain, String(target));
      if (op === 'update') {
        // HA stores the update body as the whole item, not a merge.
        items[at] = { ...body, id: target };
        this.setItemState(domain, entity, items[at]!, this.d.states[entity]?.state ?? '');
        this.wrote(`update ${entity}`);
        return clone(items[at]);
      }
      if (op === 'delete') {
        items.splice(at, 1);
        delete this.d.states[entity];
        delete this.d.registry[entity];
        this.wrote(`delete ${entity}`);
        return null;
      }
    }
    if (t === 'config/entity_registry/get_entries')
      return Object.fromEntries((msg.entity_ids as string[]).map((id) => [id, clone(this.d.registry[id] ?? null)]));
    if (t === 'config/entity_registry/list')
      return Object.entries(this.d.registry).map(([entity_id, r]) => ({ entity_id, ...clone(r) }));
    if (t === 'config/entity_registry/update') {
      const id = String(msg.entity_id);
      const row = this.d.registry[id];
      if (!row) throw notFound('Entity not found');
      if (Array.isArray(msg.labels)) row.labels = msg.labels as string[];
      if (typeof msg.name === 'string') {
        row.name = msg.name;
        this.d.states[id]!.attributes.friendly_name = msg.name;
      }
      if (typeof msg.new_entity_id === 'string') {
        if (this.d.registry[msg.new_entity_id]) throw new Error('Entity with this ID is already registered');
        this.d.registry[msg.new_entity_id] = row;
        this.d.states[msg.new_entity_id] = this.d.states[id]!;
        delete this.d.registry[id];
        delete this.d.states[id];
      }
      this.wrote(`registry ${id}`);
      return {};
    }
    if (t === 'config_entries/get')
      return Object.entries(this.d.entries).map(([entry_id, e]) => ({ entry_id, domain: e.domain }));
    if (t === 'config_entries/get_single')
      return { config_entry: { entry_id: msg.entry_id, domain: this.d.entries[String(msg.entry_id)]?.domain } };
    if (t.endsWith('registry/list')) return [];
    return {};
  }

  private setItemState(domain: string, entity: string, item: Obj, state: string): void {
    const { id: _i, name, ...rest } = item;
    this.d.states[entity] = { state, attributes: { editable: true, friendly_name: name, ...(domain === 'schedule' ? {} : rest) } };
  }

  private async api(method: string, path: string, data: Obj): Promise<unknown> {
    const auto = path.match(/^config\/automation\/config\/(.+)$/);
    if (auto) {
      const uid = auto[1]!;
      const cfg = this.d.automations[uid];
      if (method === 'GET') {
        if (!cfg) throw notFound('Resource not found');
        return clone(cfg);
      }
      if (method === 'DELETE') {
        if (!cfg) throw notFound('Resource not found');
        const entity = this.entityOf('automation', uid);
        delete this.d.automations[uid];
        delete this.d.registry[entity];
        delete this.d.states[entity];
        this.wrote(`delete automation:${uid}`);
        return { result: 'ok' };
      }
      this.d.automations[uid] = { ...data, id: uid };
      const known = this.entityOf('automation', uid);
      const entity = this.d.registry[known] ? known : `automation.${slug(String(data.alias))}`;
      this.d.registry[entity] ??= { unique_id: uid, labels: [] };
      this.d.states[entity] = { state: this.d.states[entity]?.state ?? 'on', attributes: { id: uid, friendly_name: data.alias } };
      this.wrote(`${cfg ? 'update' : 'create'} automation:${uid}`);
      return { result: 'ok' };
    }
    if (method === 'POST' && path === 'config/config_entries/flow') {
      const flow_id = `flow_${this.flows.size + 1}`;
      this.flows.set(flow_id, { handler: String(data.handler) });
      if (data.handler === 'template') return { flow_id, type: 'menu', step_id: 'user' };
      return this.form(flow_id);
    }
    const flow = path.match(/^config\/config_entries\/flow\/(.+)$/);
    if (method === 'POST' && flow) {
      const f = this.flows.get(flow[1]!)!;
      if (typeof data.next_step_id === 'string') {
        f.menu = data.next_step_id;
        return this.form(flow[1]!);
      }
      const entry_id = `entry_${++this.count}`;
      const domain = f.menu ?? 'sensor';
      this.d.entries[entry_id] = { domain: f.handler, fields: data };
      let entity = `${domain}.${slug(String(data.name))}`;
      while (this.d.registry[entity]) entity = `${entity}_2`;
      this.d.registry[entity] = { unique_id: entry_id, labels: [], config_entry_id: entry_id };
      this.d.states[entity] = { state: 'unknown', attributes: { friendly_name: data.name } };
      this.wrote(`create ${entity}`);
      return { flow_id: flow[1], type: 'create_entry', result: { entry_id } };
    }
    const entry = path.match(/^config\/config_entries\/entry\/(.+)$/);
    if (method === 'DELETE' && entry) {
      if (!this.d.entries[entry[1]!]) throw notFound('Invalid entry specified');
      delete this.d.entries[entry[1]!];
      for (const [id, r] of Object.entries(this.d.registry)) {
        if (r.config_entry_id !== entry[1]) continue;
        delete this.d.registry[id];
        delete this.d.states[id];
        this.wrote(`delete ${id}`);
      }
      return { require_restart: false };
    }
    const state = path.match(/^states\/(.+)$/);
    if (method === 'GET' && state) {
      if (!this.d.states[state[1]!]) throw notFound('Entity not found.');
      return clone(this.d.states[state[1]!]);
    }
    throw notFound(`${method} ${path}`);
  }

  /** One form takes every field the executor offers, whatever the handler. */
  private form(flow_id: string): Obj {
    const names = ['name', 'state', 'unit_of_measurement', 'state_class', 'device_class', 'entity_id', 'type', 'start', 'end'];
    const stats = ['state_characteristic', 'sampling_size', 'max_age', 'keep_last_sample', 'percentile', 'precision'];
    return { flow_id, type: 'form', step_id: 'user', data_schema: [...names, ...stats].map((name) => ({ name })) };
  }
}
