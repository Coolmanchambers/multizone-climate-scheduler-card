// Read-only registry snapshot for the provisioning dry-run (S5b).
// Runs in the browser with the user's session - same websocket commands the
// core helpers UI uses. NEVER writes.
import type { HassLike } from './ha-types';
import { parseEntityId, zoneScheduleId, zoneHolidayScheduleId, MODE_KEYS, type ZoneClass, type GlobalClass } from './lib/naming';
import { parseSignature, contentHash } from './lib/automation-payloads';
import type { ExistingObject, ObjectKind } from './lib/provisioning';
import { MZCS_LABEL } from './lib/provisioning';

const DAY_KEYS = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'] as const;

interface ListItem {
  id?: string;
  name?: string;
  min?: number;
  max?: number;
  step?: number;
  options?: string[];
  [k: string]: unknown;
}

// Typed over EVERY class (0.7.7 review): a class added to naming.ts and
// buildDesired but forgotten here was invisible to the differ - a permanent
// phantom Create on every dry-run. Now the compiler refuses the omission.
const KIND_BY_CLASS: Record<ZoneClass | GlobalClass | 'zone_schedule' | 'zone_holiday_schedule', ObjectKind> = {
  fan_timer: 'helper',
  room_override_timer: 'helper',
  target_room_select: 'helper',
  room_state: 'helper',
  room_hold: 'helper',
  steer_target: 'helper',
  applied_block_marker: 'helper',
  zone_enabled: 'helper',
  theme: 'helper',
  k_factor: 'helper',
  season_select: 'helper',
  season_mode: 'helper',
  season_confirm_days: 'helper',
  season_dwell_days: 'helper',
  dev_green_max: 'helper',
  dev_amber_max: 'helper',
  runtime_alert_margin: 'helper',
  runtime_alert_days: 'helper',
  runtime_learn_days: 'helper',
  cdd_base: 'helper',
  override_minutes: 'helper',
  steer_min_setpoint: 'helper',
  steer_max_setpoint: 'helper',
  steer_max_offset: 'helper',
  off_peak_offset: 'helper',
  off_peak_paused_on: 'helper',
  running_sensor: 'template_sensor',
  runtime_mirror: 'template_sensor',
  expected_runtime: 'template_sensor',
  runtime_expected: 'template_sensor',
  runtime_model: 'helper',
  next_block_sensor: 'template_sensor',
  outdoor_temp_sensor: 'template_sensor',
  outdoor_daily_mean: 'stats_sensor',
  runtime_today: 'stats_sensor',
  zone_schedule: 'schedule',
  zone_holiday_schedule: 'schedule',
  sensor_schedule: 'schedule',
  holiday_source: 'helper',
  room_temp: 'template_sensor',
  room_trend: 'stats_sensor',
  run_power_w: 'helper',
  run_delta_deg: 'helper',
  run_trend_rate: 'helper',
};

async function listDomain(hass: HassLike, domain: string): Promise<ListItem[]> {
  if (!hass.callWS) return [];
  try {
    const res = await hass.callWS({ type: `${domain}/list` });
    return Array.isArray(res) ? (res as ListItem[]) : [];
  } catch (e) {
    // A failed list must FAIL the snapshot, not degrade it: swallowing it
    // makes every managed item of this domain extract a state-fallback spec,
    // and the differ then plans spurious Updates off a wrong picture
    // (scan S13-D2). The wizard surfaces this as the dry-run error.
    throw new Error(`Could not read the ${domain} list from Home Assistant: ${e instanceof Error ? e.message : String(e)}`);
  }
}

interface RegistryFacts {
  labels: string[];
  /** For UI-created helpers this IS the storage id (0.7.7 review E3: the
   * storage join goes through it, so a renamed entity never reads a
   * different user's item). Absent for YAML helpers and unknown entities. */
  uniqueId?: string;
  /** Owning config entry of a flow-created entity (backlog 50: its domain
   * decides whether a no-longer-desired sensor is a delete or a keep). */
  configEntryId?: string;
}

/** Config-entry domains the executor creates itself and may therefore delete (mirrors provision-exec). */
const DELETABLE_ENTRY_DOMAINS = new Set(['template', 'history_stats', 'statistics']);

/**
 * entry_id -> domain for the given entries, from ONE `config_entries/get`
 * read. Unreadable = empty map = no claim either way (the executor's own E2
 * gate still refuses the delete at Apply time).
 */
async function entryDomainsFor(hass: HassLike, entryIds: Set<string>): Promise<Map<string, string>> {
  const out = new Map<string, string>();
  if (!hass.callWS || entryIds.size === 0) return out;
  try {
    const all = (await hass.callWS({ type: 'config_entries/get' })) as Array<{ entry_id?: string; domain?: string }>;
    if (!Array.isArray(all)) return out;
    for (const e of all) {
      if (typeof e?.entry_id === 'string' && entryIds.has(e.entry_id) && typeof e.domain === 'string' && e.domain) {
        out.set(e.entry_id, e.domain);
      }
    }
  } catch {
    // unreadable
  }
  return out;
}

async function registryFor(hass: HassLike, entityIds: string[]): Promise<Map<string, RegistryFacts>> {
  const out = new Map<string, RegistryFacts>();
  if (!hass.callWS || entityIds.length === 0) return out;
  try {
    const res = (await hass.callWS({
      type: 'config/entity_registry/get_entries',
      entity_ids: entityIds,
    })) as Record<string, { labels?: string[]; unique_id?: string; config_entry_id?: string } | null>;
    for (const [id, entry] of Object.entries(res ?? {})) {
      if (!entry) continue;
      out.set(id, {
        labels: entry.labels ?? [],
        ...(typeof entry.unique_id === 'string' && entry.unique_id ? { uniqueId: entry.unique_id } : {}),
        ...(typeof entry.config_entry_id === 'string' && entry.config_entry_id
          ? { configEntryId: entry.config_entry_id }
          : {}),
      });
    }
  } catch {
    // Registry read unavailable → everything parse-matched reads as unmanaged (adopt-safe).
  }
  return out;
}

/**
 * Zone slugs the LIVE engine automation was last generated for - the `zone`
 * field of its per-zone `repeat.for_each` rows. This is the instance-scoped
 * memory of "which zones have been provisioned": the engine's unique id is
 * exact to the prefix, so two card instances under overlapping prefixes
 * (`climate` and `climate_house`) can never read each other's zones - which
 * scanning ids for zone-class suffixes would have done, and then DELETED the
 * other instance's labelled objects. Fail-soft: no engine, unreadable config,
 * or a customized engine without for_each rows = no orphan zones.
 */
interface EngineMemory {
  /** the engine config was read; false = never provisioned / unreadable */
  read: boolean;
  /** zone slugs of its per-zone for_each rows */
  zones: string[];
  /** every `schedule.<prefix>_<zone>_<season or mode>` its state trigger watches; null = a mode's, else the old season */
  schedules: Map<string, { zone: string; key: string } | null>;
}

/** A stored automation; null when there is none. An unreadable one fails the snapshot, like a failed list. */
async function automationConfig(hass: HassLike, uid: string): Promise<unknown> {
  try {
    return await hass.callApi!('GET', `config/automation/config/${uid}`);
  } catch (e) {
    if ((e as { status_code?: number } | null)?.status_code === 404) return null;
    throw new Error(`Could not read the automation ${uid} from Home Assistant, so a removed zone cannot be cleaned up safely. Run the dry-run preview again.`);
  }
}

async function previouslyProvisioned(hass: HassLike, prefix: string): Promise<EngineMemory> {
  const none: EngineMemory = { read: false, zones: [], schedules: new Map() };
  if (!hass.callApi) return none;
  try {
    const cfg = await hass.callApi('GET', `config/automation/config/${prefix}_mzcs_engine`);
    const zones = new Set<string>();
    const seasonKeys = new Set<string>();
    // Contract v2: each row names the modes its zone is scheduled in.
    const own = new Map<string, { zone: string; key: string } | null>();
    const watched = new Set<string>();
    const visit = (n: unknown): void => {
      if (Array.isArray(n)) {
        n.forEach(visit);
        return;
      }
      if (n && typeof n === 'object') {
        const o = n as Record<string, unknown>;
        const rep = o.repeat as Record<string, unknown> | undefined;
        if (rep && Array.isArray(rep.for_each)) {
          for (const row of rep.for_each) {
            const z = (row as Record<string, unknown> | null)?.zone;
            if (typeof z !== 'string' || !/^[a-z0-9_]+$/.test(z)) continue;
            zones.add(z);
            const modes = (row as Record<string, unknown>).modes;
            if (Array.isArray(modes)) {
              for (const m of modes) {
                // Only the generator's own keys: a hand-edited row must not make another instance's schedule claimable.
                if (!(MODE_KEYS as readonly unknown[]).includes(m)) continue;
                own.set(`schedule.${prefix}_${z}_${m}`, null);
                own.set(`schedule.${prefix}_${z}_${m}_holiday`, null);
              }
            }
          }
        }
        // A beta.6 or older engine's season name->key map (`{'Summer':
        // 'summer', ...}.get(`): the generator always single-quotes the KEY side.
        const season = (o.variables as Record<string, unknown> | undefined)?.season;
        if (typeof season === 'string' && season.includes('.get(')) {
          for (const m of season.matchAll(/: '([a-z0-9_]+)'/g)) seasonKeys.add(m[1]!);
        }
        if (o.trigger === 'state' && Array.isArray(o.entity_id)) {
          for (const id of o.entity_id) {
            if (typeof id === 'string' && id.startsWith(`schedule.${prefix}_`)) watched.add(id);
          }
        }
        Object.values(o).forEach(visit);
      }
    };
    visit(cfg);
    // Only the engine's OWN zone x season (or x mode) schedules - the exact ids the
    // generator emits - so a hand-edited trigger that watches some other
    // instance's schedule cannot make it claimable (0.7.7 refutation LOW-2),
    // and `<prefix>_<zone>_` as a mere string prefix cannot either
    // (`climate_house_` also prefixes `climate_house_upstairs_summer`).
    for (const z of zones) {
      for (const k of seasonKeys) {
        own.set(`schedule.${prefix}_${z}_${k}`, { zone: z, key: k });
        // Item 63: the holiday twin is watched by the same trigger on
        // off-peak installs and is orphaned the same way.
        own.set(`schedule.${prefix}_${z}_${k}_holiday`, { zone: z, key: k });
      }
    }
    const schedules = new Map([...own].filter(([id]) => watched.has(id)));
    return { read: true, zones: [...zones], schedules };
  } catch {
    return none;
  }
}

/**
 * Snapshot every entity that belongs to this card's naming contract.
 * managed = carries the mzcs label. Spec extraction is per-domain minimal:
 * exactly the keys buildDesired() emits, so specEqual() compares like-for-like.
 */
export async function fetchExisting(
  hass: HassLike,
  prefix: string,
  zones: string[],
  seasons: string[],
): Promise<ExistingObject[]> {
  // Contract v2: the mode schedules always parse; the given season keys name
  // the old season schedules (migration seeds, then their Deletes).
  seasons = [...new Set([...MODE_KEYS, ...seasons])];
  const candidates: Array<{ id: string; kind: ObjectKind }> = [];
  const candidateIds = new Set<string>();
  for (const entityId in hass.states) {
    const parsed = parseEntityId(entityId, prefix, zones, seasons);
    if (!parsed) continue;
    const kind = KIND_BY_CLASS[parsed.cls];
    if (kind) {
      candidates.push({ id: entityId, kind });
      candidateIds.add(entityId);
    }
  }
  const claim = (id: string, kind: ObjectKind): void => {
    if (candidateIds.has(id)) return;
    candidates.push({ id, kind });
    candidateIds.add(id);
  };
  // What this instance provisioned LAST time, read from its own engine
  // automation (exact uid, so instance-scoped): the zone slugs of its
  // for_each rows and every zone x season schedule its state trigger watches.
  const memory = await previouslyProvisioned(hass, prefix);
  // ORPHAN SCHEDULES: a season removed from the config (QA-R B1-6, hit live
  // in QA-2) or a zone removed from it (0.7.7 review E1) no longer parses, so
  // its schedule was invisible and silently orphaned instead of planned for
  // delete. Until 0.7.7 this claimed "any schedule under a known zone whose
  // tail is not a class suffix" - a rule that also claimed ANOTHER card
  // instance's schedules whenever one of our zone slugs was a leading word of
  // that instance's prefix (`house` vs `climate_house`), making them
  // delete-eligible (0.7.7 refutation M1). Now only schedules the live engine
  // was generated for are claimed; the mzcs label still decides managed. An
  // install with no readable engine claims nothing extra (never applied =
  // nothing to orphan; engine deleted by hand = delete stray schedules by hand).
  for (const id of memory.schedules.keys()) {
    if (hass.states[id]) claim(id, 'schedule');
  }
  // ORPHAN ZONES (0.7.7 review E1): a zone removed from (or renamed in) the
  // config no longer parses either, so ALL of its objects - kill switch,
  // marker, timer, sensors, k - were invisible: never deleted, missed by
  // teardown, and the removed zone's kill switch kept its state (re-adding
  // the zone resumed driving with an all-noop plan).
  // The engine leaves room-controlled zones out of its rows: their own labelled
  // automations (exact-prefix uid, so instance-scoped too) name them instead.
  const roomUid = `${prefix}_mzcs_room_`;
  const roomAutos = Object.keys(hass.states).filter(
    (id) => id.startsWith('automation.') && String(hass.states[id]?.attributes.id ?? '').startsWith(roomUid),
  );
  const roomLabels = await registryFor(hass, roomAutos);
  const roomZones = roomAutos
    .filter((id) => roomLabels.get(id)?.labels.includes(MZCS_LABEL))
    .map((id) => String(hass.states[id]!.attributes.id).slice(roomUid.length));
  const orphanZones = [...new Set([...memory.zones, ...roomZones])].filter((z) => z && !zones.includes(z));
  // Schedules are claimed only when a generated automation names them: with a zone
  // `house`, `climate_house_heat_cool` can also be another card's (prefix `climate_house`).
  for (const z of roomZones.filter((z) => orphanZones.includes(z))) {
    const text = JSON.stringify((await automationConfig(hass, `${roomUid}${z}`)) ?? {});
    for (const m of MODE_KEYS) {
      for (const id of [zoneScheduleId(prefix, z, m), zoneHolidayScheduleId(prefix, z, m)]) {
        if (hass.states[id] && text.includes(`"${id}"`)) claim(id, 'schedule');
      }
    }
  }
  if (orphanZones.length) {
    for (const entityId in hass.states) {
      const parsed = parseEntityId(entityId, prefix, orphanZones, seasons);
      if (parsed?.zone && !parsed.season) claim(entityId, KIND_BY_CLASS[parsed.cls]);
    }
  }

  const [timers, selects, numbers, schedules, registry] = await Promise.all([
    listDomain(hass, 'timer'),
    listDomain(hass, 'input_select'),
    listDomain(hass, 'input_number'),
    listDomain(hass, 'schedule'),
    registryFor(
      hass,
      candidates.map((c) => c.id),
    ),
  ]);
  const listByObjectId = (items: ListItem[], domain: string) => {
    const m = new Map<string, ListItem>();
    for (const it of items) if (it.id) m.set(`${domain}.${it.id}`, it);
    return m;
  };
  const configs = new Map<string, ListItem>([
    ...listByObjectId(timers, 'timer'),
    ...listByObjectId(selects, 'input_select'),
    ...listByObjectId(numbers, 'input_number'),
    ...listByObjectId(schedules, 'schedule'),
  ]);

  const out: ExistingObject[] = [];
  for (const c of candidates) {
    // Storage join by the registry unique_id when it has one (the storage id
    // for UI-created helpers), else by the entity's object_id.
    const uniq = registry.get(c.id)?.uniqueId;
    const domain = c.id.slice(0, c.id.indexOf('.'));
    const cfg = uniq ? configs.get(`${domain}.${uniq}`) : configs.get(c.id);
    const st = hass.states[c.id];
    let spec: Record<string, unknown> = {};
    let week: ExistingObject['week'];
    if (c.id.startsWith('input_number.') && cfg) {
      const unit = (cfg as { unit_of_measurement?: string }).unit_of_measurement;
      spec = { name: cfg.name, min: cfg.min, max: cfg.max, step: cfg.step, ...(unit != null ? { unit } : {}) };
    } else if (c.id.startsWith('input_select.') && cfg) {
      spec = { name: cfg.name, options: cfg.options };
    } else if (c.id.startsWith('timer.') && cfg) {
      spec = { name: cfg.name, restore: cfg.restore ?? false };
    } else if (c.id.startsWith('schedule.') && cfg) {
      // Name-only by design: live schedule BLOCKS are owned by the card's
      // schedule editor after provisioning; the wizard's week is a creation
      // seed (meta), so a re-run Apply never stomps user schedule edits.
      spec = { name: cfg.name };
      // Contract v2 migration reads the live week to seed the mode schedules.
      week = Object.fromEntries(DAY_KEYS.filter((d) => Array.isArray(cfg[d])).map((d) => [d, cfg[d]])) as ExistingObject['week'];
    } else if (c.id.startsWith('input_text.') && st) {
      // Backlog 55: the text cap is part of the spec (255) so pre-0.7.7 helpers
      // created at HA's default 100 plan ONE Update each and self-heal on
      // Apply. `max` is a state attribute on every input_text (UI or YAML).
      const max = st.attributes.max;
      spec = {
        name: st.attributes.friendly_name ?? c.id,
        ...(typeof max === 'number' && Number.isFinite(max) ? { max } : {}),
      };
    } else if (st) {
      spec = { name: st.attributes.friendly_name ?? c.id };
    }
    out.push({
      id: c.id,
      kind: c.kind,
      spec,
      managed: (registry.get(c.id)?.labels ?? []).includes(MZCS_LABEL),
      ...(week ? { week } : {}),
      ...(week && memory.schedules.get(c.id) ? { season: memory.schedules.get(c.id)! } : {}),
    });
  }

  // Adopted foreign sensors (backlog 50): a MANAGED flow-created sensor whose
  // config entry belongs to an integration this card never creates is
  // reported as foreignEntry, so plan() keeps it instead of planning a delete
  // the executor would refuse every time (permanent Delete row, canary never
  // all-Unchanged). One config_entries/get read, only when there is a managed
  // sensor with an entry to check. Reporting-only: never in spec.
  const sensorEntries = new Set<string>();
  for (const o of out) {
    if ((o.kind === 'template_sensor' || o.kind === 'stats_sensor') && o.managed) {
      const entryId = registry.get(o.id)?.configEntryId;
      if (entryId) sensorEntries.add(entryId);
    }
  }
  const domains = await entryDomainsFor(hass, sensorEntries);
  for (const o of out) {
    if (o.kind !== 'template_sensor' && o.kind !== 'stats_sensor') continue;
    const entryId = registry.get(o.id)?.configEntryId;
    const domain = entryId ? domains.get(entryId) : undefined;
    if (domain !== undefined) o.foreignEntry = !DELETABLE_ENTRY_DOMAINS.has(domain);
  }

  // Automations: match by the unique-id-bearing attributes.id on automation
  // entities. managed = carries the mzcs LABEL, same rule as every other kind -
  // an id that merely looks like ours must never make a foreign automation
  // delete-eligible (QA-R finding A2-4). The embedded [mzcs-sig:...] is read
  // from the stored config so the differ can detect stale generated content;
  // unreadable configs report an 'unknown' sig (plans an Update; the executor's
  // pristine check then decides).
  const autoIds: Array<{ cfgId: string; entityId: string; alias: string }> = [];
  for (const entityId in hass.states) {
    if (!entityId.startsWith('automation.')) continue;
    const st = hass.states[entityId];
    if (!st) continue;
    const cfgId = st.attributes.id;
    if (typeof cfgId === 'string' && cfgId.startsWith(`${prefix}_mzcs_`)) {
      autoIds.push({ cfgId, entityId, alias: String(st.attributes.friendly_name ?? cfgId) });
    }
  }
  const [sigs, autoLabels] = await Promise.all([
    Promise.all(
      autoIds.map(async ({ cfgId }) => {
        if (!hass.callApi) return { sig: 'unknown', pristine: undefined as boolean | undefined };
        try {
          const cfg = (await hass.callApi('GET', `config/automation/config/${cfgId}`)) as Record<string, unknown>;
          const stored = parseSignature(cfg?.description);
          // Same pristine test the executor gates regeneration/deletion on, so
          // the card can SHOW which automations the user has taken ownership of.
          return { sig: stored ?? 'unknown', pristine: stored ? contentHash(cfg) === stored : false };
        } catch {
          return { sig: 'unknown', pristine: undefined };
        }
      }),
    ),
    registryFor(
      hass,
      autoIds.map((a) => a.entityId),
    ),
  ]);
  autoIds.forEach(({ cfgId, entityId, alias }, i) => {
    out.push({
      id: `automation:${cfgId}`,
      kind: 'automation',
      spec: { alias, sig: sigs[i]!.sig },
      managed: (autoLabels.get(entityId)?.labels ?? []).includes(MZCS_LABEL),
      pristine: sigs[i]!.pristine,
    });
  });
  return out;
}
