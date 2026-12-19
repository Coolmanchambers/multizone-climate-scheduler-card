// "Restore old season objects from a snapshot": the way back to beta.6 after
// the contract v2 Apply deleted the season schedules, their holiday twins, the
// season select and its three settings. It reads a pre-Apply snapshot
// (docs/apply-snapshot.md) and CREATES those objects again with their saved
// weeks, options and values. It never updates or deletes anything, never
// touches automations or thermostats, and keeps any object that already exists.
// The file is untrusted input: every object is shape-checked and must sit in
// this install's season namespace.
import type { HassLike } from './ha-types';
import { SNAPSHOT_FORMAT } from './apply-snapshot';
import { MODE_KEYS, parseEntityId, slugify, type ObjectClass } from './lib/naming';
import { defaultSeasons } from './lib/provisioning';
import type { DayKey } from './lib/schedule-ranges';

const DAY_KEYS: DayKey[] = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

const RESTORE_CLASSES: ReadonlySet<ObjectClass> = new Set([
  'zone_schedule',
  'zone_holiday_schedule',
  'season_select',
  'season_mode',
  'season_confirm_days',
  'season_dwell_days',
]);
const DOMAINS = ['schedule', 'input_select', 'input_number'] as const;
type Domain = (typeof DOMAINS)[number];

export interface RestoreItem {
  id: string;
  domain: Domain;
  objectId: string;
  name: string;
  /** Create body without `name` (week days, options, number limits, icon). */
  body: Record<string, unknown>;
  /** Saved state to put back (select option, number value). */
  state?: string;
  status: 'ready' | 'exists' | 'refused';
  reason?: string;
}

export interface RestorePreview {
  /** The install the file was checked against; a restore for another prefix refuses. */
  prefix: string;
  created: string;
  cardVersion: string;
  items: RestoreItem[];
  /** Snapshot objects outside the restore scope (automations, sensors, mode schedules...). */
  ignored: number;
}

export interface RestoreResult {
  restored: string[];
  kept: string[];
  failed: Array<{ id: string; reason: string }>;
}

const isObj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v);
const TIME = /^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$|^24:00(:00)?$/;
const ICON = /^mdi:[a-z0-9-]{1,64}$/;
const DATA_KEY = /^[a-z_]{1,40}$/;

function str(v: unknown, max = 255): v is string {
  return typeof v === 'string' && v.length > 0 && v.length <= max;
}

/** The create body for one object, or a reason it is refused. */
function shape(domain: Domain, cfg: Record<string, unknown>, state: unknown): { body: Record<string, unknown>; state?: string } | string {
  const body: Record<string, unknown> = {};
  if (cfg.icon !== undefined) {
    if (typeof cfg.icon !== 'string' || !ICON.test(cfg.icon)) return 'icon is not an mdi icon';
    body.icon = cfg.icon;
  }
  if (domain === 'schedule') {
    for (const d of DAY_KEYS) {
      const rows = cfg[d] ?? [];
      if (!Array.isArray(rows) || rows.length > 96) return `${d} is not a list of rows`;
      const out: Array<Record<string, unknown>> = [];
      for (const r of rows) {
        if (!isObj(r) || typeof r.from !== 'string' || typeof r.to !== 'string' || !TIME.test(r.from) || !TIME.test(r.to)) {
          return `${d} has a row without a valid from/to time`;
        }
        const row: Record<string, unknown> = { from: r.from, to: r.to };
        if (r.data !== undefined) {
          if (!isObj(r.data) || Object.keys(r.data).length > 20) return `${d} has row data that is not a small object`;
          for (const [k, v] of Object.entries(r.data)) {
            if (!DATA_KEY.test(k)) return `${d} has a row data key "${k.slice(0, 40)}" outside a-z and _`;
            if (!(v === null || typeof v === 'number' || typeof v === 'boolean' || (typeof v === 'string' && v.length <= 255))) {
              return `${d} row data "${k}" is not a plain value`;
            }
          }
          row.data = { ...r.data };
        }
        out.push(row);
      }
      body[d] = out;
    }
    return { body };
  }
  if (domain === 'input_select') {
    const opts = cfg.options;
    if (!Array.isArray(opts) || opts.length === 0 || opts.length > 50 || !opts.every((o) => str(o))) {
      return 'options are not 1 to 50 names';
    }
    body.options = [...opts];
    return { body, ...(typeof state === 'string' && opts.includes(state) ? { state } : {}) };
  }
  const n = (v: unknown) => typeof v === 'number' && Number.isFinite(v);
  if (!n(cfg.min) || !n(cfg.max) || !n(cfg.step) || (cfg.min as number) >= (cfg.max as number) || (cfg.step as number) <= 0) {
    return 'min, max and step are not valid numbers';
  }
  Object.assign(body, { min: cfg.min, max: cfg.max, step: cfg.step });
  if (cfg.mode !== undefined) {
    if (cfg.mode !== 'box' && cfg.mode !== 'slider') return 'mode is not box or slider';
    body.mode = cfg.mode;
  }
  if (cfg.unit_of_measurement !== undefined) {
    if (!str(cfg.unit_of_measurement, 20)) return 'unit is not a short text';
    body.unit_of_measurement = cfg.unit_of_measurement;
  }
  const v = typeof state === 'string' ? Number(state) : NaN;
  return { body, ...(Number.isFinite(v) && v >= (cfg.min as number) && v <= (cfg.max as number) ? { state: String(v) } : {}) };
}

async function listItems(hass: HassLike, domain: Domain): Promise<Array<Record<string, unknown>>> {
  const items = await hass.callWS!({ type: `${domain}/list` });
  if (!Array.isArray(items)) throw new Error(`${domain}/list did not return a list`);
  return items as Array<Record<string, unknown>>;
}

/**
 * Check a parsed snapshot file and list what a restore would create. Throws
 * (nothing is restorable) on a file that is not a v1 snapshot of THIS install.
 */
export async function previewRestore(
  hass: HassLike,
  raw: unknown,
  opts: { prefix: string; zoneNames: string[] },
): Promise<RestorePreview> {
  if (!isObj(raw) || raw.format !== SNAPSHOT_FORMAT) throw new Error('This file is not an MZCS Apply snapshot.');
  if (raw.version !== 1) throw new Error(`Snapshot format version ${String(raw.version)} is not supported (only 1).`);
  if (raw.prefix !== opts.prefix) {
    throw new Error(`This snapshot belongs to the install with prefix "${String(raw.prefix).slice(0, 40)}", not "${opts.prefix}".`);
  }
  if (!Array.isArray(raw.objects)) throw new Error('The snapshot has no object list.');
  const cfg = isObj(raw.card_config) ? raw.card_config : {};
  const zoneNames = Array.isArray(cfg.zones)
    ? cfg.zones.map((z) => (isObj(z) && typeof z.name === 'string' ? z.name : '')).filter(Boolean)
    : opts.zoneNames;
  const zones = [...new Set(zoneNames.map((n) => slugify(n)))];
  const seasonKeys = (
    // String(key) like the id template, so a legacy keyless season ("undefined") still matches.
    // A season keyed like a mode is kept by the beta.7 Apply as that mode's schedule: never restored.
    Array.isArray(cfg.seasons) ? cfg.seasons.map((s) => (isObj(s) ? String(s.key) : '')) : defaultSeasons().map((s) => String(s.key))
  ).filter((k) => k && !(MODE_KEYS as readonly string[]).includes(k));

  const lists = new Map<Domain, Set<string>>();
  for (const d of DOMAINS) lists.set(d, new Set((await listItems(hass, d)).map((i) => String(i.id))));

  const items: RestoreItem[] = [];
  const seen = new Set<string>();
  let ignored = 0;
  for (const o of raw.objects) {
    const id = isObj(o) && typeof o.id === 'string' ? o.id : '';
    const m = /^(schedule|input_select|input_number)\.([a-z0-9_]{1,200})$/.exec(id);
    const parsed = m ? parseEntityId(id, opts.prefix, zones, seasonKeys) : null;
    if (!m || !parsed || !RESTORE_CLASSES.has(parsed.cls)) {
      ignored++;
      continue;
    }
    const domain = m[1] as Domain;
    const objectId = m[2]!;
    const obj = o as Record<string, unknown>;
    const base = { id, domain, objectId, name: objectId, body: {} };
    if (seen.has(id)) {
      items.push({ ...base, status: 'refused', reason: 'listed twice in the file' });
      continue;
    }
    seen.add(id);
    if (!isObj(obj.config)) {
      items.push({ ...base, status: 'refused', reason: 'no saved configuration' });
      continue;
    }
    const s = shape(domain, obj.config, obj.state);
    if (typeof s === 'string') {
      items.push({ ...base, status: 'refused', reason: s });
      continue;
    }
    const name = str(obj.config.name) ? obj.config.name : objectId;
    const exists = !!hass.states[id] || lists.get(domain)!.has(objectId);
    items.push({
      id,
      domain,
      objectId,
      name,
      body: s.body,
      ...(s.state !== undefined ? { state: s.state } : {}),
      status: exists ? 'exists' : 'ready',
      ...(exists ? { reason: 'already exists, not overwritten' } : {}),
    });
  }
  return {
    prefix: opts.prefix,
    created: typeof raw.created === 'string' ? raw.created.slice(0, 40) : '',
    cardVersion: typeof raw.card_version === 'string' ? raw.card_version.slice(0, 40) : '',
    items,
    ignored,
  };
}

const hhmm = (t: unknown) => String(t ?? '').slice(0, 5);
const rowsKey = (v: unknown) =>
  JSON.stringify((Array.isArray(v) ? v : []).map((r: Record<string, unknown>) => [hhmm(r.from), hhmm(r.to), r.data ?? {}]));

/** Compare the stored item with what was sent; a mismatch names the field. */
function readBackDiff(domain: Domain, item: Record<string, unknown>, body: Record<string, unknown>): string | null {
  if (domain === 'schedule') {
    for (const d of DAY_KEYS) if (rowsKey(item[d]) !== rowsKey(body[d])) return d;
    return null;
  }
  for (const k of Object.keys(body)) {
    if (JSON.stringify(item[k]) !== JSON.stringify(body[k])) return k;
  }
  return null;
}

type RegEntry = { labels?: string[]; unique_id?: string } | null;

async function registryEntry(hass: HassLike, id: string): Promise<RegEntry> {
  const entries = (await hass.callWS!({ type: 'config/entity_registry/get_entries', entity_ids: [id] })) as Record<string, RegEntry>;
  return entries?.[id] ?? null;
}

/** Label the entity, but only when the registry says it IS the item just created. */
async function labelIt(hass: HassLike, id: string, itemId: string): Promise<'ok' | 'not-ours' | 'failed'> {
  for (let i = 0; i < 4; i++) {
    try {
      const entry = await registryEntry(hass, id);
      if (entry && entry.unique_id !== undefined && entry.unique_id !== itemId) return 'not-ours';
      if (entry && entry.unique_id === itemId) {
        const labels = entry.labels ?? [];
        if (labels.includes('mzcs')) return 'ok';
        await hass.callWS!({ type: 'config/entity_registry/update', entity_id: id, labels: [...labels, 'mzcs'] });
        continue;
      }
    } catch {
      // registry lag or error: retry
    }
    await new Promise((r) => setTimeout(r, 300 * (i + 1)));
  }
  return 'failed';
}

/**
 * Create every `ready` item. Each one stands alone: a failure is reported and
 * the rest still run. Nothing is ever updated or removed, so a half-made object
 * stays for the user to check (the report says which).
 */
export async function executeRestore(
  hass: HassLike,
  preview: RestorePreview,
  log: (line: string) => void,
  readState: (id: string) => string | undefined = (id) => hass.states[id]?.state,
  /** Checked before every object: a reason stops the run (Card control turned on, config changed). */
  shouldStop: () => string | null = () => null,
): Promise<RestoreResult> {
  const result: RestoreResult = { restored: [], kept: [], failed: [] };
  try {
    await hass.callWS!({ type: 'config/label_registry/create', name: 'mzcs', color: 'blue', icon: 'mdi:thermostat-box' });
  } catch {
    // already exists
  }
  let stopped: string | null = null;
  for (const it of preview.items) {
    stopped ??= shouldStop();
    if (stopped) {
      result.failed.push({ id: it.id, reason: `not attempted: ${stopped}` });
      log(`STOPPED ${it.id} - not attempted: ${stopped}`);
      continue;
    }
    if (it.status === 'refused') {
      result.failed.push({ id: it.id, reason: `refused: ${it.reason}` });
      log(`REFUSED ${it.id} - ${it.reason}`);
      continue;
    }
    const fail = (reason: string) => {
      result.failed.push({ id: it.id, reason });
      log(`FAILED ${it.id} - ${reason}`);
    };
    let created = false;
    try {
      // Fresh check right before the write: the preview may be minutes old.
      const live = await listItems(hass, it.domain);
      if (it.status === 'exists' || hass.states[it.id] || live.some((i) => i.id === it.objectId)) {
        result.kept.push(it.id);
        log(`KEEP ${it.id} - already exists, not overwritten`);
        continue;
      }
      // A disabled entity can hold the id with no state and another storage id:
      // creating now would land ours under a suffixed id beside it.
      if (await registryEntry(hass, it.id)) {
        result.kept.push(it.id);
        log(`KEEP ${it.id} - an entity with this id is in the registry (it may be disabled); not touched`);
        continue;
      }
      const res = (await hass.callWS!({ type: `${it.domain}/create`, ...it.body, name: it.objectId })) as { id?: string };
      created = true;
      const itemId = res?.id ?? it.objectId;
      if (itemId !== it.objectId) {
        fail(`Home Assistant stored it as "${itemId}", not "${it.objectId}" (an object with that id may exist hidden); check it by hand`);
        continue;
      }
      if (it.name !== it.objectId) {
        await hass.callWS!({ type: `${it.domain}/update`, [`${it.domain}_id`]: itemId, ...it.body, name: it.name });
      }
      const problems: string[] = [];
      const label = await labelIt(hass, it.id, itemId);
      if (label === 'not-ours') {
        fail(`created as storage item ${itemId}, but ${it.id} belongs to another entity; nothing was labelled or set, check it by hand`);
        continue;
      }
      if (label === 'failed') problems.push('the mzcs label could not be set (beta.6 would not see it as its own)');
      // The older release finds objects through their live entity.
      let liveState: string | undefined = readState(it.id);
      for (let i = 0; i < 10 && liveState === undefined; i++) {
        await new Promise((r) => setTimeout(r, 300));
        liveState = readState(it.id);
      }
      if (liveState === undefined) problems.push('its entity did not appear');
      if (it.state !== undefined && liveState !== undefined) {
        if (it.domain === 'input_select') await hass.callService('input_select', 'select_option', { entity_id: it.id, option: it.state });
        else await hass.callService('input_number', 'set_value', { entity_id: it.id, value: Number(it.state) });
      }
      const stored = (await listItems(hass, it.domain)).find((i) => i.id === itemId);
      const diff = stored ? readBackDiff(it.domain, stored, it.body) : 'item';
      if (diff) problems.push(`read back with a different ${diff} than the snapshot`);
      if (stored && String(stored.name ?? '') !== it.name) problems.push('read back with a different name');
      if (it.state !== undefined) {
        const same = (st: string | undefined) => (it.domain === 'input_number' ? Number(st) === Number(it.state) : st === it.state);
        let st = readState(it.id);
        for (let i = 0; i < 5 && !same(st); i++) {
          await new Promise((r) => setTimeout(r, 300));
          st = readState(it.id);
        }
        if (!same(st)) problems.push(`its state reads "${st ?? 'unknown'}", not the saved "${it.state}"`);
      }
      if (problems.length) {
        fail(`created, but ${problems.join('; ')}`);
        continue;
      }
      result.restored.push(it.id);
      log(`Restored ${it.id}${it.state !== undefined ? ` (state ${it.state})` : ''}`);
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      fail(created ? `created, then stopped: ${msg}; check it by hand` : `not created: ${msg}`);
    }
  }
  return result;
}
