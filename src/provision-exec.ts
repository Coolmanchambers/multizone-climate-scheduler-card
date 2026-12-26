// Wizard executor (S12b, hardened in S12c): turns the differ's plan into real
// Home Assistant objects via the same websocket/REST APIs the core UI uses.
// Policies (CONTRACT §8 executor notes):
//   - CREATE: guarded upsert - an automation config that already exists in
//     storage (even without a live state entity) is never blindly overwritten;
//     the same pristine-signature rule as updates applies (QA-R B1-1/B2-1).
//   - UPDATE: helper configs applied; schedule/template/stats content NEVER
//     overwritten; automations regenerated only while pristine.
//   - DELETE: automations require a matching pristine signature (customized or
//     unverifiable ones are kept with a warning - QA-R B2-2); schedule and
//     automation configs are snapshotted into the log before deletion.
//   - Everything created is labeled mzcs; ordered rollback of THIS RUN'S
//     CREATES on error (already-executed updates/deletes are reported, not
//     reverted - see the failure log line).

import type { HassLike } from './ha-types';
import type { Plan, PlanAction, ProvisionSeason, ProvisionInput } from './lib/provisioning';
import { resolveEcoPreset, resolveOffPeak, type TemperatureUnits } from './types';
import {
  engineAutomation,
  fanAutomation,
  learningAutomation,
  watchdogAutomation,
  runtimeAlertAutomation,
  roomAutomation,
  parseSignature,
  contentHash,
  canonicalString,
  type ZoneRef,
} from './lib/automation-payloads';
import { parseEntityId, zoneEntityId, globalEntityId, MODE_KEYS } from './lib/naming';
import type { TimeRange, DayKey } from './lib/schedule-ranges';

export interface ExecContext {
  prefix: string;
  zones: ZoneRef[];
  seasons: ProvisionSeason[];
  /** optional helper the fan-off automations must respect (features.fan_guard) */
  fanGuard?: string;
  /** resolved standby preset: a name, or null = stand-down disabled; absent = 'eco' */
  ecoPreset?: string | null;
  /** resolved off-peak day entity (item 7), or null/absent = feature off */
  offPeakEntity?: string | null;
  /** comfort steering enabled (item 8); absent = off */
  steering?: boolean;
  /** weather entity feeding the outdoor-temperature chain (CDD learning) */
  weatherEntity?: string;
  /** Item 51: temperature units of the install; absent = 'F' */
  units?: TemperatureUnits;
  log: (line: string) => void;
}

/**
 * THE ExecContext builder, shared by the card's Apply and teardown flows and by
 * the executor-parity test. The card used to assemble a third zone-ref list by
 * hand beside the differ's `provisionInputFromConfig` and the fixture's
 * `zoneRefs` (0.7.7 review, adversary LOW-1); the parity test then compared a
 * transcription of the executor against the differ and could not see either.
 * One builder, driven from the same ProvisionInput the differ signs from.
 */
export function execContextFor(input: ProvisionInput, log: (line: string) => void): ExecContext {
  return {
    prefix: input.prefix,
    zones: input.zones.map((z) => ({ ...z, climate: z.climate ?? `climate.${z.slug}` })),
    seasons: input.seasons,
    fanGuard: input.features.fan_guard,
    ecoPreset: resolveEcoPreset(input.features),
    offPeakEntity: resolveOffPeak(input.features)?.entity ?? null,
    steering: input.features.steering === true,
    weatherEntity: input.weather_entity,
    units: input.units ?? 'F',
    log,
  };
}

interface CreatedRecord {
  kind: 'collection' | 'config_entry' | 'automation';
  domain?: string;
  itemId?: string;
  entryId?: string;
  automationId?: string;
  /** object existed before this run - rollback must never delete it */
  preexisted?: boolean;
  /** already handed to the rollback list mid-create (config entries register
   * the moment their flow completes, BEFORE the locate/rename that can fail -
   * 0.7.7 review: a failed locate used to orphan the entry every retry) */
  registered?: boolean;
}

/** Config-entry domains the executor itself creates and may therefore delete. */
const DELETABLE_ENTRY_DOMAINS = new Set(['template', 'history_stats', 'statistics']);

/**
 * Storage id of a UI-created helper or schedule: the registry unique_id (for
 * collection helpers it IS the storage id),
 * null when the registry has none for it: it was renamed or removed since the
 * preview, or is a YAML helper. A registry that does not answer throws. The
 * object id is never used instead: it can name another item. Addressing storage by object_id alone rewrote or deleted
 * the WRONG item once an entity had been renamed: fixed for schedule renames
 * in S13 (A1/F2), and for every other helper update/delete/snapshot in the
 * 0.7.7 review (E3), through this one resolver.
 */
async function storageIdFor(hass: HassLike, entityId: string): Promise<{ id: string; labels?: string[] } | null> {
  let entries: Record<string, { unique_id?: string; labels?: string[] } | null>;
  try {
    entries = (await hass.callWS!({ type: 'config/entity_registry/get_entries', entity_ids: [entityId] })) as typeof entries;
  } catch (e) {
    throw new Error(`the entity registry did not answer for ${entityId} (${errText(e)})`);
  }
  const entry = entries?.[entityId];
  return typeof entry?.unique_id === 'string' && entry.unique_id ? { id: entry.unique_id, labels: entry.labels } : null;
}

/** The label was taken off after the preview: the object is no longer the card's to delete. */
const unlabelled = (labels: unknown): boolean => Array.isArray(labels) && !labels.includes('mzcs');

/**
 * Domain of a config entry, or null when it cannot be read. Deleting a flow-
 * created sensor deletes its OWNING ENTRY; an adopted entity that belongs to
 * some other integration would take that whole integration down (0.7.7 review
 * E2), so the executor only deletes entries of the domains it creates itself.
 */
async function configEntryDomain(hass: HassLike, entryId: string): Promise<string | null> {
  try {
    const single = (await hass.callWS!({ type: 'config_entries/get_single', entry_id: entryId })) as
      | { config_entry?: { domain?: string }; domain?: string }
      | null;
    const d = single?.config_entry?.domain ?? single?.domain;
    if (typeof d === 'string' && d) return d;
  } catch {
    // older core without get_single, or a transient failure - try the list
  }
  try {
    const all = (await hass.callWS!({ type: 'config_entries/get' })) as Array<{ entry_id?: string; domain?: string }>;
    const hit = Array.isArray(all) ? all.find((e) => e?.entry_id === entryId) : undefined;
    if (typeof hit?.domain === 'string' && hit.domain) return hit.domain;
  } catch {
    // unreadable
  }
  return null;
}

const DAY_KEYS: DayKey[] = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

function errText(e: unknown): string {
  if (e instanceof Error) return e.message;
  if (e && typeof e === 'object') return JSON.stringify(e);
  return String(e);
}

/** True only for a definite does-not-exist response: status 404, or "not found" when there is no status. */
export function isNotFound(e: unknown): boolean {
  const status = (e as { status_code?: number; status?: number } | null | undefined);
  // A stated status wins: a 503 whose text says "not found" is not absence.
  const code = status?.status_code ?? status?.status;
  if (code != null) return Number(code) === 404;
  return /\b404\b|not.found/i.test(errText(e));
}

/**
 * True only for Home Assistant's own "this config entry does not exist"
 * answer to an entry DELETE (`UnknownEntry` -> 404 "Invalid entry specified").
 * A 404 without that message is not evidence the entry is gone - a reverse
 * proxy answering 404 for the whole endpoint must fail the run, not report a
 * completed delete.
 */
function isEntryGone(e: unknown): boolean {
  if (!isNotFound(e)) return false;
  const body = (e as { body?: unknown } | null | undefined)?.body;
  const text = `${errText(e)} ${typeof body === 'string' ? body : body ? JSON.stringify(body) : ''}`;
  return /invalid entry/i.test(text);
}

/**
 * Live existence check for one entity, for the delete branch: `GET states/<id>`
 * answers 404 "Entity not found." when the state machine has no such entity.
 * Only THAT answer counts as gone (same discipline as isEntryGone: a proxy's
 * 404 page or a 500 whose text happens to say "not found" is not evidence);
 * success or any other answer counts as "still exists" so the caller falls
 * back to the manual-cleanup note - the safe direction.
 */
async function entityStillExists(hass: HassLike, entityId: string): Promise<boolean> {
  if (!hass.callApi) return true;
  try {
    await hass.callApi('GET', `states/${entityId}`);
    return true;
  } catch (e) {
    return !isEntityMissing(e);
  }
}

/**
 * Whether a zone switch reads exactly `on`, live: the room automation writes only then,
 * so missing, unavailable and unknown are not on. Throws when it cannot be read.
 */
async function switchedOn(hass: HassLike, entityId: string): Promise<boolean> {
  try {
    const s = (await hass.callApi!('GET', `states/${entityId}`)) as { state?: unknown } | null;
    return s?.state === 'on';
  } catch (e) {
    if (isEntityMissing(e)) return false;
    throw e;
  }
}

/** HA's own answer for a missing entity on `GET states/<id>`: 404 + "Entity not found". */
function isEntityMissing(e: unknown): boolean {
  const status = (e as { status_code?: number; status?: number } | null | undefined);
  if (!(status && (status.status_code === 404 || status.status === 404))) return false;
  const body = (e as { body?: unknown } | null | undefined)?.body;
  const text = `${errText(e)} ${typeof body === 'string' ? body : body ? JSON.stringify(body) : ''}`;
  return /entity not found/i.test(text);
}

function splitId(entityId: string): { domain: string; objectId: string } {
  const dot = entityId.indexOf('.');
  return { domain: entityId.slice(0, dot), objectId: entityId.slice(dot + 1) };
}

/** HA's own name→object_id slugification (apostrophes become separators: "Owner's" → "owner_s"). */
function haSlug(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
}

/**
 * Resolve which configured zone an entity id belongs to via the naming parser
 * (longest-slug-first). Substring matching is forbidden here: with zones
 * "den" and "garden", `includes()` wires garden's sensors to the den
 * thermostat (QA-R finding A2-2).
 */
function zoneFor(entityId: string, ctx: ExecContext): ZoneRef | null {
  const parsed = parseEntityId(
    entityId,
    ctx.prefix,
    ctx.zones.map((z) => z.slug),
    [...MODE_KEYS, ...ctx.seasons.map((s) => s.key)],
  );
  if (!parsed?.zone) return null;
  return ctx.zones.find((z) => z.slug === parsed.zone) ?? null;
}

/**
 * Locate the entity created by a config-entry flow. HA derives the entity id
 * from the display name; when a same-slug entity already exists the NEW one
 * gets a _2 suffix - renaming by computed slug alone moves the WRONG
 * (pre-existing) entity. This is exactly how the QA install renamed the
 * PRODUCTION daily-mean sensor (S12c incident): only the candidate whose
 * registry entry belongs to the new config entry may be touched.
 */
async function flowEntityId(hass: HassLike, domain: string, name: string, entryId: string): Promise<string> {
  const base = `${domain}.${haSlug(name)}`;
  const candidates = [base, ...[2, 3, 4, 5].map((n) => `${base}_${n}`)];
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const entries = (await hass.callWS!({
        type: 'config/entity_registry/get_entries',
        entity_ids: candidates,
      })) as Record<string, { config_entry_id?: string } | null>;
      for (const c of candidates) {
        if (entries?.[c]?.config_entry_id === entryId) return c;
      }
    } catch {
      // registry lag - retry below
    }
    // The name-derived guess misses when HA spells the name differently (an accented letter).
    const hit = await registryRow(hass, (r) => r.config_entry_id === entryId && String(r.entity_id).startsWith(`${domain}.`));
    if (hit) return hit;
    await new Promise((r) => setTimeout(r, 400 * (attempt + 1)));
  }
  throw new Error(`Could not locate the entity created by flow entry ${entryId} (expected around ${base})`);
}

/** Entity id of the first registry row that matches, or null. Reads the whole registry: a fallback only. */
async function registryRow(hass: HassLike, match: (row: Record<string, unknown>) => boolean): Promise<string | null> {
  try {
    const rows = (await hass.callWS!({ type: 'config/entity_registry/list' })) as Array<Record<string, unknown>>;
    const hit = Array.isArray(rows) ? rows.find(match) : undefined;
    return hit ? String(hit.entity_id) : null;
  } catch {
    return null;
  }
}

/** Rename an entity to its contract id when HA's name-derived id differs.
 * Retries because registry entries for flow-created sensors can lag the
 * create. FAILURE THROWS: later creates reference the contract id, so
 * continuing would cascade into wrong wiring and duplicates (QA-R B1-4). */
async function ensureEntityId(hass: HassLike, actual: string, desired: string, ctx: ExecContext): Promise<void> {
  if (actual === desired) return;
  let lastErr: unknown;
  for (let i = 0; i < 3; i++) {
    try {
      await hass.callWS!({ type: 'config/entity_registry/update', entity_id: actual, new_entity_id: desired });
      ctx.log(`Renamed ${actual} -> ${desired}`);
      return;
    } catch (e) {
      lastErr = e;
      await new Promise((r) => setTimeout(r, 400 * (i + 1)));
    }
  }
  throw new Error(
    `Could not rename ${actual} to its contract id ${desired} (${lastErr instanceof Error ? lastErr.message : 'registry error'})`,
  );
}

async function ensureLabel(hass: HassLike, ctx: ExecContext): Promise<void> {
  try {
    await hass.callWS!({ type: 'config/label_registry/create', name: 'mzcs', color: 'blue', icon: 'mdi:thermostat-box' });
    ctx.log('Created label mzcs');
  } catch {
    // already exists
  }
}

async function labelEntity(hass: HassLike, entityId: string): Promise<void> {
  try {
    const entries = (await hass.callWS!({
      type: 'config/entity_registry/get_entries',
      entity_ids: [entityId],
    })) as Record<string, { labels?: string[] } | null>;
    const existing = entries?.[entityId]?.labels ?? [];
    if (!existing.includes('mzcs')) {
      await hass.callWS!({
        type: 'config/entity_registry/update',
        entity_id: entityId,
        labels: [...existing, 'mzcs'],
      });
    }
  } catch {
    // label application is best-effort; the audit query surfaces gaps
  }
}

/**
 * Label the entity of an automation the executor just wrote. The entity id is
 * derived from the alias, but a FOREIGN automation may already own that id
 * (ours then lands at `_2`): labelling the computed id blindly marked the
 * bystander as managed and left ours unlabelled (0.7.7 review E5). Only the
 * candidate whose registry unique_id is our automation id gets the label;
 * the registry can lag the POST, hence the retries. Unresolvable = no label
 * (the next Apply adopts it - the documented best-effort-label class).
 */
async function labelAutomation(hass: HassLike, uid: string, alias: string, ctx: ExecContext): Promise<void> {
  const base = `automation.${haSlug(alias)}`;
  const candidates = [base, ...[2, 3, 4, 5].map((n) => `${base}_${n}`)];
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const entries = (await hass.callWS!({
        type: 'config/entity_registry/get_entries',
        entity_ids: candidates,
      })) as Record<string, { unique_id?: string } | null>;
      for (const c of candidates) {
        if (entries?.[c]?.unique_id === uid) {
          await labelEntity(hass, c);
          return;
        }
      }
    } catch {
      // registry lag - retry below
    }
    const hit = await registryRow(hass, (r) => r.unique_id === uid && String(r.entity_id).startsWith('automation.'));
    if (hit) {
      await labelEntity(hass, hit);
      return;
    }
    await new Promise((r) => setTimeout(r, 400 * (attempt + 1)));
  }
  ctx.log(`NOTE: could not resolve the entity for automation ${uid} to label it - the next Apply adopts it`);
}

/** Entity id of an automation config uid, resolved from live states. */
function automationEntityId(hass: HassLike, uid: string): string | null {
  for (const entityId in hass.states) {
    if (entityId.startsWith('automation.') && hass.states[entityId]?.attributes.id === uid) return entityId;
  }
  return null;
}

/** Drive a config-entry flow (template / history_stats / statistics) with pending fields. */
async function driveFlow(
  hass: HassLike,
  handler: string,
  menuChoice: string | null,
  fields: Record<string, unknown>,
): Promise<string> {
  if (!hass.callApi) throw new Error('callApi unavailable');
  let resp = (await hass.callApi('POST', 'config/config_entries/flow', {
    handler,
    show_advanced_options: true,
  })) as { flow_id: string; type: string; step_id?: string; data_schema?: Array<{ name: string }>; result?: { entry_id: string } };
  const pending = { ...fields };
  for (let hop = 0; hop < 8; hop++) {
    if (resp.type === 'create_entry') {
      const entryId = resp.result?.entry_id;
      // A missing entry id would poison rollback with a malformed DELETE (QA-R B1-8).
      if (!entryId) throw new Error(`Flow ${handler}: created an entry but returned no entry_id`);
      return entryId;
    }
    if (resp.type === 'menu') {
      if (!menuChoice) throw new Error(`Flow ${handler}: unexpected menu`);
      resp = (await hass.callApi('POST', `config/config_entries/flow/${resp.flow_id}`, {
        next_step_id: menuChoice,
      })) as typeof resp;
      continue;
    }
    if (resp.type === 'form') {
      const schemaNames = (resp.data_schema ?? []).map((f) => f.name);
      const payload: Record<string, unknown> = {};
      for (const n of schemaNames) {
        if (n in pending) {
          payload[n] = pending[n];
          delete pending[n];
        }
      }
      resp = (await hass.callApi('POST', `config/config_entries/flow/${resp.flow_id}`, payload)) as typeof resp;
      continue;
    }
    throw new Error(`Flow ${handler}: unhandled step type ${resp.type}`);
  }
  throw new Error(`Flow ${handler}: did not complete`);
}

function templateFlowSpec(id: string, spec: Record<string, unknown>, ctx: ExecContext, hass?: HassLike):
  | { handler: string; menu: string | null; fields: Record<string, unknown>; domain: 'sensor' | 'binary_sensor' }
  | null {
  const { objectId } = splitId(id);
  const name = String(spec.name ?? objectId);
  const p = ctx.prefix;
  if (id.startsWith('sensor.') && spec.model === 'room_temp') {
    // Item 66: the thermostat's own reading as a SENSOR, so a statistics
    // helper can read it (HA's helper flows do not take climate attributes).
    return {
      handler: 'template',
      menu: 'sensor',
      domain: 'sensor',
      fields: {
        name,
        state: `{{ state_attr('${String(spec.source)}', 'current_temperature') }}`,
        unit_of_measurement: ctx.units === 'C' ? '°C' : '°F',
        state_class: 'measurement',
      },
    };
  }
  if (id.startsWith('binary_sensor.') && spec.source === 'hvac_action') {
    const zone = zoneFor(id, ctx);
    if (!zone) return null;
    // Item 29: with a configured power sensor the running template becomes an
    // OR of the two measured heuristics - power draw above standby, or hvac
    // active with the room >= 1° past setpoint. Power alone stalls for hours
    // (SmartThings feed, measured 2026-08-30); the delta alone misses
    // steady-state duty cycling at setpoint-hold (measured 2026-08-29). Both
    // failing together undercounts - the fail-safe direction. heat_cool
    // relies on the power branch (its setpoint attr is a pair, not a number).
    // A missing/unavailable power entity reads float(0) and falls through to
    // the delta branch. The delta branch's floats are ASYMMETRIC sentinels
    // (QA 0.7.7 MED-1): the reading side defaults far LOW and the setpoint
    // side far HIGH, so a missing attribute makes the comparison false and
    // the branch stays fail-safe - float(0) on both sides turned a dropped
    // current_temperature into a fabricated 60-degree delta and pinned the
    // sensor ON for the whole dropout. Without meta.power: the original
    // hvac_action template, byte-identical.
    const power = typeof spec.power === 'string' && spec.power ? spec.power : null;
    // Item 66 (scaling): the thresholds are HELPER reads unless the zone
    // overrides them (creation-time literals); a kW power sensor is scaled to
    // watts from its unit at creation; and the delta branch also requires
    // the room to be MOVING toward setpoint - the provisioned trend helper's
    // gradient (units/second) in °/h. A missing trend helper reads 0, which
    // fails the rate test: fail-safe under-count, never a fabricated run.
    // rate 0 is the pre-item-66 behaviour.
    const ov = (spec.running ?? {}) as { power_w?: number; delta_deg?: number; trend_rate?: number };
    const num = (v: unknown): string | null => (typeof v === 'number' && Number.isFinite(v) ? String(v) : null);
    const powerW = num(ov.power_w) ?? `states('${globalEntityId('run_power_w', p)}') | float(100)`;
    const delta = num(ov.delta_deg) ?? `states('${globalEntityId('run_delta_deg', p)}') | float(1)`;
    const rate = num(ov.trend_rate) ?? `states('${globalEntityId('run_trend_rate', p)}') | float(0.5)`;
    const unit = power ? String(hass?.states[power]?.attributes.unit_of_measurement ?? '') : '';
    const powerExpr = /^kw$/i.test(unit.trim()) ? `(states('${power}') | float(0)) * 1000` : `(states('${power}') | float(0))`;
    // The trend sensor's state is the CHANGE in degrees over the window, so
    // the rate in °/h is change * 60 / window minutes (the window is baked at
    // creation, like the statistics helper's own max_age).
    const minutes = typeof spec.trend_minutes === 'number' && spec.trend_minutes > 0 ? Math.round(spec.trend_minutes) : 15;
    const grad = `(states('${zoneEntityId('room_trend', p, zone.slug)}') | float(0)) * ${60 / minutes}`;
    return {
      handler: 'template',
      menu: 'binary_sensor',
      domain: 'binary_sensor',
      fields: {
        name,
        state: power
          ? `{{ ${powerExpr} > (${powerW}) or (is_state('${zone.climate}', 'cool') and (state_attr('${zone.climate}', 'current_temperature') | float(-9999)) - (state_attr('${zone.climate}', 'temperature') | float(9999)) >= (${delta}) and ${grad} <= -(${rate})) or (is_state('${zone.climate}', 'heat') and (state_attr('${zone.climate}', 'temperature') | float(-9999)) - (state_attr('${zone.climate}', 'current_temperature') | float(9999)) >= (${delta}) and ${grad} >= (${rate})) }}`
          : `{{ state_attr('${zone.climate}', 'hvac_action') in ['cooling', 'heating'] }}`,
        device_class: 'running',
      },
    };
  }
  if (id.startsWith('sensor.') && spec.model === 'runtime_mirror') {
    const zone = zoneFor(id, ctx);
    if (!zone) return null;
    // Mirrors runtime_today so long-term statistics accrue (item 42): the
    // history_stats flow exposes no state_class, this template does. Daily
    // runtime = the day's LTS max of this sensor.
    return {
      handler: 'template',
      menu: 'sensor',
      domain: 'sensor',
      fields: {
        name,
        state: `{{ states('sensor.${p}_${zone.slug}_runtime_today') | float(0) }}`,
        unit_of_measurement: 'h',
        state_class: 'measurement',
      },
    };
  }
  if (id.startsWith('sensor.') && spec.model === 'runtime_expected') {
    const zone = zoneFor(id, ctx);
    if (!zone) return null;
    // Engine v2: today's expected full-day hours from the zone's runtime model
    // (src/lib/runtime-model.ts `predict`): a + kT * t, solved from the blob's
    // weighted sums with the ridge on the slope, floored at zero for display
    // (the fit is a line and can extrapolate below zero; scoring uses the raw
    // value, which the out-of-range guard covers). Unknown until the first
    // learned night or while the outdoor mean is unavailable.
    const tScale = ctx.units === 'C' ? '((tr | float) - 24) / 5' : '((tr | float) - 75) / 10';
    return {
      handler: 'template',
      menu: 'sensor',
      domain: 'sensor',
      fields: {
        name,
        state: `{% set raw = states('input_text.${p}_${zone.slug}_runtime_model') %}{% set m = (raw | from_json(default={})) if raw[:1] == '{' else {} %}{% set w = m.get('w', 0) | float(0) %}{% set tr = states('sensor.${p}_outdoor_daily_mean') %}{% if w > 0 and is_number(tr) %}{% set t = ${tScale} %}{% set m1 = (m.get('st', 0) | float(0)) / w %}{% set my = (m.get('sy', 0) | float(0)) / w %}{% set c11 = (m.get('stt', 0) | float(0)) - w * m1 * m1 + 0.25 %}{% set kt = ((m.get('sty', 0) | float(0)) - w * m1 * my) / c11 %}{{ ([my - kt * m1 + kt * t, 0] | max) | round(2) }}{% else %}{{ none }}{% endif %}`,
        unit_of_measurement: 'h',
        state_class: 'measurement',
      },
    };
  }
  if (id === `sensor.${p}_outdoor_temp` && spec.source === 'weather') {
    if (!ctx.weatherEntity) return null;
    return {
      handler: 'template',
      menu: 'sensor',
      domain: 'sensor',
      fields: {
        name,
        state: `{{ state_attr('${ctx.weatherEntity}', 'temperature') }}`,
        unit_of_measurement: ctx.units === 'C' ? '°C' : '°F',
        state_class: 'measurement',
      },
    };
  }
  return null;
}

function automationPayload(uid: string, ctx: ExecContext): Record<string, unknown> | null {
  const p = ctx.prefix;
  if (uid === `${p}_mzcs_engine`)
    return engineAutomation(
      p,
      ctx.zones,
      ctx.ecoPreset === undefined ? 'eco' : ctx.ecoPreset,
      ctx.offPeakEntity ?? null,
      ctx.steering ?? false,
    );
  const roomMatch = uid.match(new RegExp(`^${p}_mzcs_room_(.+)$`));
  if (roomMatch) {
    const zone = ctx.zones.find((z) => z.slug === roomMatch[1]);
    return zone?.rooms?.length
      ? roomAutomation(
          p,
          zone,
          ctx.ecoPreset === undefined ? 'eco' : ctx.ecoPreset,
          ctx.offPeakEntity ?? null,
          ctx.units ?? 'F',
        )
      : null;
  }
  if (uid === `${p}_mzcs_watchdog`) return watchdogAutomation(p);
  if (uid === `${p}_mzcs_runtime_learning`) return learningAutomation(p, ctx.zones, ctx.units ?? 'F');
  if (uid === `${p}_mzcs_runtime_alert`) return runtimeAlertAutomation(p, ctx.zones);
  const fanMatch = uid.match(new RegExp(`^${p}_mzcs_fan_timer_(.+)$`));
  if (fanMatch) {
    const zone = ctx.zones.find((z) => z.slug === fanMatch[1]);
    return zone ? fanAutomation(p, zone, ctx.fanGuard) : null;
  }
  return null;
}

const hhmm = (t: unknown): string => String(t ?? '').slice(0, 5);

/** Read a just-created schedule back and compare its week to what was sent. */
async function verifyScheduleWeek(hass: HassLike, id: string, itemId: string, sent: Record<string, unknown>): Promise<void> {
  const items = (await hass.callWS!({ type: 'schedule/list' })) as Array<Record<string, unknown>>;
  const item = Array.isArray(items) ? items.find((i) => i.id === itemId) : undefined;
  if (!item) throw new Error(`${id} was created but cannot be read back`);
  const rows = (v: unknown): string =>
    JSON.stringify(
      (Array.isArray(v) ? (v as TimeRange[]) : []).map((r) => [hhmm(r.from), hhmm(r.to), canonicalString(r.data ?? {})]),
    );
  for (const d of DAY_KEYS) {
    if (rows(item[d]) !== rows(sent[d])) throw new Error(`${id} read back with a different ${d} than its seed`);
  }
}

async function createOne(
  hass: HassLike,
  a: Extract<PlanAction, { op: 'create' }>,
  ctx: ExecContext,
  register: (rec: CreatedRecord) => void = () => {},
  journal: (uid: string, body: Record<string, unknown>) => void = () => {},
): Promise<CreatedRecord | null> {
  // A config entry joins the rollback list the moment its flow completes, so
  // a failed locate/rename afterwards still removes the entry (0.7.7 review).
  const entryRecord = (entryId: string): CreatedRecord => {
    const rec: CreatedRecord = { kind: 'config_entry', entryId, registered: true };
    register(rec);
    return rec;
  };
  // Creation sees the compared spec PLUS the creation-only meta payload
  // (seed values, seeded week, template types). Only spec is ever diffed.
  const spec = { ...a.spec, ...(a.meta ?? {}) };
  if (a.id.startsWith('automation:')) {
    const uid = a.id.slice('automation:'.length);
    const payload = automationPayload(uid, ctx);
    if (!payload) {
      ctx.log(`SKIP ${a.id} - no payload generator`);
      return null;
    }
    // Guarded upsert: the config API's POST is an EDIT for existing uids. An
    // automation can exist in storage without a live state entity (disabled,
    // failed reload) and would otherwise be silently overwritten and then
    // DELETED by rollback (QA-R B1-1/B2-1). Only a real 404 means "new" - a
    // transient error must NOT be read as absence, or the POST would edit an
    // existing automation this run then rollback-DELETE it (scan S13-D1).
    let preexisting: Record<string, unknown> | null = null;
    try {
      preexisting = (await hass.callApi!('GET', `config/automation/config/${uid}`)) as Record<string, unknown>;
    } catch (e) {
      if (!isNotFound(e)) throw new Error(`Could not verify whether ${a.id} already exists: ${errText(e)}`);
      preexisting = null;
    }
    if (preexisting) {
      const stored = parseSignature(preexisting.description);
      if (stored && contentHash(preexisting) === stored) {
        // An overwrite like any Update: journaled so a failed Apply puts it back.
        journal(uid, preexisting);
        await hass.callApi!('POST', `config/automation/config/${uid}`, payload);
        await labelAutomation(hass, uid, String(payload.alias), ctx);
        ctx.log(`Recreated ${a.id} (existed in storage, pristine)`);
        return { kind: 'automation', automationId: uid, preexisted: true };
      }
      ctx.log(`KEEP ${a.id} - exists in storage but is customized/unsigned; not overwritten`);
      return null;
    }
    // Joins the rollback list BEFORE the write: it can land and still report failure.
    register({ kind: 'automation', automationId: uid, registered: true });
    await hass.callApi!('POST', `config/automation/config/${uid}`, payload);
    // Label the automation ENTITY (managed = mzcs label, same as every other
    // kind), resolved through the registry by unique id - the executor's hass
    // snapshot predates the create, and the alias-derived id may belong to a
    // bystander.
    await labelAutomation(hass, uid, String(payload.alias), ctx);
    return { kind: 'automation', automationId: uid, registered: true };
  }
  const { domain, objectId } = splitId(a.id);
  if (['timer', 'input_text', 'input_select', 'input_number', 'input_boolean', 'schedule'].includes(domain)) {
    // HA derives the object_id from the create name (its slugify differs from the
    // contract's - "Owner's" becomes "owner_s"). Creating with name = the contract
    // object_id makes the generated item id and entity_id exact, then a follow-up
    // update sets the display name without touching the id.
    const prettyName = String(spec.name ?? objectId);
    const body: Record<string, unknown> = {};
    if (domain === 'timer') Object.assign(body, { restore: spec.restore ?? true, duration: '0:30:00' });
    if (domain === 'input_select') Object.assign(body, { options: spec.options ?? ['-'] });
    // Creation-only (never in spec): HA's default max of 100 refused every
    // 12-token custom theme (102 characters), so custom themes could never be
    // saved on an executor-provisioned install, and the composed applied-block
    // marker (0.7.7) needs headroom for long block names (0.7.7 review C1).
    if (domain === 'input_text') Object.assign(body, { max: typeof spec.max === 'number' ? spec.max : 255 });
    if (domain === 'input_number') {
      Object.assign(body, {
        min: spec.min ?? 0,
        max: spec.max ?? 100,
        step: spec.step ?? 1,
        ...(spec.unit ? { unit_of_measurement: spec.unit } : {}),
        // NEVER `initial`: a configured initial resets the helper's state on
        // every HA restart, reverting user-tuned values (QA-R B1-5). The
        // default value is seeded once via set_value below.
      });
    }
    if (domain === 'schedule') {
      const week = spec.week as Partial<Record<DayKey, TimeRange[]>> | undefined;
      for (const d of DAY_KEYS) body[d] = week?.[d] ?? [];
    }
    const res = (await hass.callWS!({ type: `${domain}/create`, ...body, name: objectId })) as { id?: string };
    const itemId = res?.id ?? objectId;
    if (itemId !== objectId) {
      // HA minted a different id (collision with an entity the registry hid
      // from us). A silent divergence becomes an invisible orphan (QA-R B1-3):
      // undo this create and abort.
      try {
        await hass.callWS!({ type: `${domain}/delete`, [`${domain}_id`]: itemId });
      } catch {
        ctx.log(`WARN: could not remove stray ${domain} item ${itemId}`);
      }
      throw new Error(`HA assigned id "${itemId}" instead of "${objectId}" for ${a.id} - an object with that id likely already exists (possibly registry-disabled)`);
    }
    if (prettyName !== itemId) {
      try {
        await hass.callWS!({ type: `${domain}/update`, [`${domain}_id`]: itemId, ...body, name: prettyName });
      } catch {
        ctx.log(`NOTE: created ${a.id} but could not set its display name to "${prettyName}"`);
      }
    }
    if (domain === 'input_number' && typeof spec.seed === 'number') {
      try {
        await hass.callService('input_number', 'set_value', { entity_id: a.id, value: spec.seed });
      } catch {
        ctx.log(`NOTE: created ${a.id} but could not seed its default value ${spec.seed}`);
      }
    }
    // Item 51 / CONTRACT §7c "born disabled": an input_boolean re-created
    // under an id deleted less than a week earlier RESTORES its last state
    // (Home Assistant keeps restore data seven days), so a zone whose switch
    // was ON before a manual delete came back ON. Creation, and only
    // creation, switches it off explicitly; no later code path writes it.
    // If that fails the zone could start on by itself: undo this Apply.
    // Removed here, not by the rollback: that keeps this run's creates once a room automation is gone.
    if (domain === 'input_boolean') {
      try {
        await hass.callService('input_boolean', 'turn_off', { entity_id: a.id });
      } catch (e) {
        try {
          await hass.callWS!({ type: `${domain}/delete`, [`${domain}_id`]: itemId });
        } catch {
          register({ kind: 'collection', domain, itemId, registered: true });
          ctx.log(`WARN: could not remove ${a.id}; make sure it is OFF before the next Apply`);
        }
        throw new Error(`${a.id} was created but could not be switched off (${errText(e)})`);
      }
    }
    if (domain === 'schedule') {
      // Contract v2 delete safety: the old season schedules are deleted later
      // in this Apply, so a mode schedule must hold its seeded week before
      // anything is deleted. A mismatch throws, which removes this run's creates.
      register({ kind: 'collection', domain, itemId, registered: true });
      await verifyScheduleWeek(hass, a.id, itemId, body);
      return { kind: 'collection', domain, itemId, registered: true };
    }
    return { kind: 'collection', domain, itemId };
  }
  if (a.kind === 'template_sensor' || a.kind === 'stats_sensor') {
    if (a.kind === 'stats_sensor') {
      const statsName = String(spec.name ?? objectId);
      if (spec.model === 'statistics_mean') {
        // Outdoor daily mean (G1): statistics over the outdoor-temp template.
        if (!ctx.weatherEntity) {
          ctx.log(`SKIP ${a.id} - no weather entity configured (CDD learning stays off)`);
          return null;
        }
        const entryId = await driveFlow(hass, 'statistics', null, {
          name: statsName,
          entity_id: `sensor.${ctx.prefix}_outdoor_temp`,
          state_characteristic: 'mean',
          sampling_size: 500,
          max_age: { hours: 24, minutes: 0, seconds: 0 },
          keep_last_sample: false,
          percentile: 50,
          precision: 1,
        });
        const rec = entryRecord(entryId);
        await ensureEntityId(hass, await flowEntityId(hass, 'sensor', statsName, entryId), a.id, ctx);
        return rec;
      }
      const zone = zoneFor(a.id, ctx);
      if (!zone) {
        ctx.log(`SKIP ${a.id} - no zone match`);
        return null;
      }
      if (spec.model === 'statistics_change') {
        // Item 66: change of the room-temp mirror over the trend window.
        const minutes = typeof spec.minutes === 'number' && spec.minutes > 0 ? Math.round(spec.minutes) : 15;
        const entryId = await driveFlow(hass, 'statistics', null, {
          name: statsName,
          entity_id: zoneEntityId('room_temp', ctx.prefix, zone.slug),
          state_characteristic: 'change',
          sampling_size: 120,
          max_age: { hours: Math.floor(minutes / 60), minutes: minutes % 60, seconds: 0 },
          keep_last_sample: false,
          percentile: 50,
          precision: 2,
        });
        const rec = entryRecord(entryId);
        await ensureEntityId(hass, await flowEntityId(hass, 'sensor', statsName, entryId), a.id, ctx);
        return rec;
      }
      const entryId = await driveFlow(hass, 'history_stats', null, {
        name: statsName,
        entity_id: `binary_sensor.${ctx.prefix}_${zone.slug}_running`,
        type: 'time',
        state: ['on'],
        start: '{{ today_at() }}',
        end: '{{ now() }}',
      });
      const rec = entryRecord(entryId);
      await ensureEntityId(hass, await flowEntityId(hass, 'sensor', statsName, entryId), a.id, ctx);
      return rec;
    }
    const flow = templateFlowSpec(a.id, spec, ctx, hass);
    if (!flow) {
      if (spec.source === 'weather' && !ctx.weatherEntity) {
        ctx.log(`SKIP ${a.id} - no weather entity configured`);
      } else {
        ctx.log(`SKIP ${a.id} - not flow-creatable`);
      }
      return null;
    }
    const entryId = await driveFlow(hass, flow.handler, flow.menu, flow.fields);
    const rec = entryRecord(entryId);
    await ensureEntityId(hass, await flowEntityId(hass, flow.domain, String(flow.fields.name), entryId), a.id, ctx);
    return rec;
  }
  ctx.log(`SKIP ${a.id} - unsupported kind ${a.kind}`);
  return null;
}

/** True when every record was removed (or had never landed). */
async function rollback(hass: HassLike, created: CreatedRecord[], ctx: ExecContext): Promise<boolean> {
  let all = true;
  for (const rec of [...created].reverse()) {
    try {
      if (rec.kind === 'collection') {
        await hass.callWS!({ type: `${rec.domain}/delete`, [`${rec.domain}_id`]: rec.itemId });
      } else if (rec.kind === 'automation') {
        await hass.callApi!('DELETE', `config/automation/config/${rec.automationId}`);
      } else if (rec.kind === 'config_entry' && rec.entryId) {
        await hass.callApi!('DELETE', `config/config_entries/entry/${rec.entryId}`);
      }
      ctx.log(`Rolled back ${rec.itemId ?? rec.automationId ?? rec.entryId}`);
    } catch {
      // A create that never landed has nothing to remove.
      if (rec.kind === 'automation' && (await liveAutomation(hass, rec.automationId!).catch(() => undefined)) === null) continue;
      all = false;
      ctx.log(`ROLLBACK FAILED for ${rec.itemId ?? rec.automationId ?? rec.entryId} - remove manually`);
    }
  }
  return all;
}

/**
 * After an input_select's options are rewritten, Home Assistant core resets
 * the current option to options[0] when the old one is no longer valid - so
 * renaming the ACTIVE season flipped the select to the first season and the
 * engine's "Season changed" trigger applied that season's blocks (0.7.7
 * review E4). Options keep their position across a rename (season keys are
 * frozen, order is config order), so the same index names the renamed
 * option; anything more ambiguous is logged for the user instead of guessed.
 */
async function reselectAfterOptionsUpdate(
  hass: HassLike,
  a: Extract<PlanAction, { op: 'update' }>,
  ctx: ExecContext,
  seasonsUnchanged: boolean,
): Promise<void> {
  const next = Array.isArray(a.spec.options) ? (a.spec.options as unknown[]).map(String) : null;
  const prev = Array.isArray(a.from?.options) ? (a.from!.options as unknown[]).map(String) : null;
  const current = hass.states[a.id]?.state;
  if (!next || typeof current !== 'string' || next.includes(current)) return;
  const idx = prev ? prev.indexOf(current) : -1;
  // Only a pure rename maps by position: exactly one option differs, the
  // lengths agree, AND this Apply creates or deletes no schedule (a season
  // removed and another added in the same slot looks like a rename by name
  // alone - 0.7.7 refutation L2/LOW-3). Anything else is logged, not guessed.
  const positionsChanged = prev ? prev.filter((n, i) => n !== next[i]).length : Infinity;
  if (prev && prev.length === next.length && idx >= 0 && positionsChanged === 1 && seasonsUnchanged) {
    try {
      await hass.callService('input_select', 'select_option', { entity_id: a.id, option: next[idx] });
      ctx.log(`Re-selected "${next[idx]}" on ${a.id} (was "${current}") so the active season survives its rename`);
      return;
    } catch {
      // fall through to the note
    }
  }
  ctx.log(
    `NOTE: ${a.id} was set to "${current}", which is no longer an option - Home Assistant falls back to ` +
      `"${next[0]}". Re-select the intended season.`,
  );
}

export interface ExecResult {
  created: number;
  adopted: number;
  updated: number;
  deleted: number;
  skipped: number;
  ok: boolean;
}

/** The one-line summary of a failed Apply, from its own log: only one kind of failure rolls anything back. */
export function applyFailureText(log: readonly string[]): string {
  const has = (re: RegExp) => log.some((l) => re.test(l));
  if (has(/^ERROR during (create|adopt|update):/) && has(/^KEPT (the new automations|this run's creates)/))
    return 'Apply failed, and only part of this run could be undone. The log above says what was kept. Run the dry-run preview again.';
  if (has(/^ERROR during (create|adopt|update):/))
    return 'Apply failed, and this run was rolled back. The log above lists anything that could not be undone.';
  if (!has(/^REFUSED:/) && has(/^ERROR during delete:/))
    return 'Apply stopped while deleting old objects. Everything it created and updated is kept. Run the dry-run preview again to retry the deletes.';
  return 'Apply did not finish. The log above says what was changed, what was kept and why.';
}

/** A live automation config; null only on a real "not found". */
async function liveAutomation(hass: HassLike, uid: string): Promise<Record<string, unknown> | null> {
  try {
    return (await hass.callApi!('GET', `config/automation/config/${uid}`)) as Record<string, unknown>;
  } catch (e) {
    if (isNotFound(e)) return null;
    throw e;
  }
}

/** `ctx` with the engine kept off these zones: their room automations still exist. */
function engineWithout(ctx: ExecContext, left: string[]): ExecContext {
  const zones = ctx.zones.map((z) => {
    if (left.includes(z.slug)) return { ...z, rooms: z.rooms?.length ? z.rooms : [{ label: '', entity: '' }] };
    return ctx.steering ? z : { ...z, rooms: undefined };
  });
  return { ...ctx, steering: true, zones };
}

/** Why the old writers cannot be retired, or null when they can. */
async function oldWriterBlocker(hass: HassLike, plan: Plan, rooms: string[], ctx: ExecContext): Promise<string | null> {
  for (const [uid, retiring] of [
    [`${ctx.prefix}_mzcs_engine`, false],
    [`${ctx.prefix}_mzcs_steering`, true],
    ...rooms.map((r) => [r, false] as const),
  ] as const) {
    let cfg: Record<string, unknown> | null;
    try {
      cfg = await liveAutomation(hass, uid);
    } catch (e) {
      return `${uid} could not be read (${errText(e)})`;
    }
    if (!cfg) continue;
    const stored = parseSignature(cfg.description);
    // A hand-edited automation may drive a thermostat by area or label: no way to rule it out.
    if (!(stored && contentHash(cfg) === stored)) return `${uid} was customized and may write a thermostat that room control writes; restore or delete it, then run Apply again`;
    if (retiring && !plan.delete.some((a) => a.id === `automation:${uid}`)) return `${uid} still exists and this plan does not remove it`;
  }
  return null;
}

/** `roomDelete`: the guarded room-automation delete below, which must not hand over again. */
export async function executePlan(hass: HassLike, plan: Plan, ctx: ExecContext, roomDelete = false): Promise<ExecResult> {
  const result: ExecResult = { created: 0, adopted: 0, updated: 0, deleted: 0, skipped: 0, ok: true };
  const createdRecords: CreatedRecord[] = [];
  // Room control: the engine as it was, put back if the room automations fail.
  let engineBefore: Record<string, unknown> | null = null;
  let rooms: string[] = [];
  const engineUid = `${ctx.prefix}_mzcs_engine`;
  let engineCounted = false;
  /** True when the engine is untouched or back to its pre-Apply body. */
  const restoreEngine = async (): Promise<boolean> => {
    // Room automations removed early: the previous body leaves their zones out,
    // so the engine is regenerated from the room automations still live.
    if (!engineBefore && !roomsRemovedEarly) return true;
    try {
      // Never cover a thermostat whose room automation still exists.
      const left: string[] = [];
      for (const z of ctx.zones)
        if (z.rooms?.length && (await liveAutomation(hass, `${ctx.prefix}_mzcs_room_${z.slug}`).catch(() => true))) left.push(z.slug);
      const now = await liveAutomation(hass, engineUid).catch(() => 'unreadable' as const);
      ctx.log(`snapshot before restore ${engineUid}: ${JSON.stringify(now)}`);
      // An engine edited by hand is the user's: never written over, also when it cannot
      // be read now and this run has not read it untouched before.
      const known = now === 'unreadable' ? (engineBefore ?? engineSeen) : now;
      const sig = parseSignature(known?.description);
      if (now !== null && !(known && sig && contentHash(known) === sig)) {
        const uncovered = ctx.zones.filter((z) => !left.includes(z.slug) && (removedRooms.has(z.slug) || (engineBefore && z.rooms?.length))).map((z) => z.slug);
        ctx.log(
          `KEPT ${engineUid}: ${known ? 'it was edited by hand' : 'it could not be read, so it may have been edited by hand'}, and was not replaced. ` +
            (uncovered.length ? `${uncovered.join(', ')} may have NO scheduled writes until it covers them. ` : '') +
            (known ? 'Check that it covers every zone, or delete it and run Apply again.' : 'Check it, then run Apply again.'),
        );
        return false;
      }
      const regen = left.length > 0 || roomsRemovedEarly || !engineBefore;
      const body = regen ? automationPayload(engineUid, engineWithout({ ...ctx, steering: false }, left))! : engineBefore!;
      await hass.callApi!('POST', `config/automation/config/${engineUid}`, body);
      if (regen && !left.length) {
        await reapplyRemovedRooms();
        ctx.log(`REGENERATED ${engineUid}: it schedules every zone, since no room automation is live`);
        return false;
      }
      if (left.length) {
        ctx.log(
          `LEFTOVER ROOM AUTOMATIONS for ${left.join(', ')}: they still exist, so ${engineUid} does NOT schedule those zones. ` +
            `It schedules the others. Run Apply again, or delete those automations.`,
        );
        // A current-generation engine: it reads this run's new schedules.
        return false;
      }
      if (engineCounted) result.updated--;
      ctx.log(`RESTORED ${engineUid} to its previous config; it schedules these zones again. Run Apply again to retry room control.`);
      return true;
    } catch (e) {
      ctx.log(
        `RESTORE FAILED for ${engineUid} (${errText(e)}): check it, or zones with room sensors may have NO scheduled writes. ` +
          `Previous config: ${JSON.stringify(engineBefore)}`,
      );
      return false;
    }
  };
  let phase = 'create';
  // Every automation body the update phase overwrote, as it was: put back if
  // the create or update phase fails (contract v2 delete safety).
  const updatedBodies: Array<{ uid: string; body: Record<string, unknown>; counted?: boolean; fromCreate?: boolean }> = [];
  let deleting = 0;
  // Managed objects this run meant to delete and did not.
  const kept: string[] = [];
  // A room automation removed before the main phases: the engine that covers
  // its zone again is the NEW one, so a rollback must not put the old back.
  let roomsRemovedEarly = false;
  const removedRooms = new Set<string>();
  /** Room control shifted these setpoints: forget the applied block, so the engine writes the schedule's own again. */
  const reapplyRemovedRooms = async (): Promise<void> => {
    for (const slug of removedRooms) {
      const marker = zoneEntityId('applied_block_marker', ctx.prefix, slug);
      if (!hass.states[marker] || !ctx.zones.some((z) => z.slug === slug)) continue;
      try {
        await hass.callService('input_text', 'set_value', { entity_id: marker, value: '' });
      } catch {
        ctx.log(`NOTE: could not clear ${marker}: ${slug} may keep its room-control temperature until the next block`);
      }
    }
  };
  // The engine as it was before those removals, for a restore that cannot read it.
  let engineSeen: Record<string, unknown> | null = null;
  // A customized (or generator-less) engine or room automation was kept: it may
  // still read the objects this plan retires.
  let keptStaleWriter = false;
  const isRoom = (a: PlanAction): boolean => a.id.startsWith(`automation:${ctx.prefix}_mzcs_room_`);
  const uidOf = (slug: string): string => `${ctx.prefix}_mzcs_room_${slug}`;
  rooms = plan.create.filter(isRoom).map((a) => a.id.slice('automation:'.length));
  // Any room writer that will exist after this Apply, new or already registered.
  const roomSide = rooms.length > 0 || [...plan.adopt, ...plan.update, ...plan.noop].some(isRoom);
  const writesEngine = [...plan.create, ...plan.update].some((a) => a.id === `automation:${engineUid}`);
  // Room deletes too: an Apply that only deletes room automations still hands zones back.
  const handsOver = roomSide || writesEngine || (roomDelete ? plan.delete.some((a) => !isRoom(a)) : plan.delete.length > 0);
  // Preflight, before ANY write: which zones have a room automation. Guessing on a
  // failed read would leave a zone with two writers, or with none.
  const writers = new Map<string, Record<string, unknown>>();
  for (const z of handsOver ? ctx.zones : []) {
    try {
      const cfg = await liveAutomation(hass, uidOf(z.slug));
      if (cfg) writers.set(z.slug, cfg);
    } catch (e) {
      ctx.log(`REFUSED: ${uidOf(z.slug)} could not be read (${errText(e)}), so it is unknown who writes that thermostat. Nothing was changed; run Apply again.`);
      return { ...result, ok: false };
    }
  }
  await ensureLabel(hass, ctx);
  // Room control: a zone must never have two writers, not even during Apply.
  // The engine and the old steering automation are moved out of the way BEFORE
  // any room automation exists; if that cannot be done, nothing is created.
  const refuse = async (why: string): Promise<ExecResult> => {
    ctx.log(`REFUSED: ${why}. Two writers on one thermostat are never allowed; no room-control automation was created.`);
    await restoreEngine();
    return { ...result, ok: false };
  };
  if (roomSide) {
    const blocker = await oldWriterBlocker(hass, plan, rooms, ctx);
    if (blocker) return refuse(blocker);
  }
  // Room control ends for a zone that stays: the engine must take it over, so make
  // sure it can be rewritten before any room automation is removed.
  const handedBack = writesEngine
    ? plan.delete.filter(isRoom).map((a) => a.id.slice(`automation:${uidOf('')}`.length)).filter((s) => ctx.zones.some((z) => z.slug === s))
    : [];
  if (handedBack.length) {
    let why: string | null = null;
    try {
      const live = await liveAutomation(hass, engineUid);
      engineSeen = live;
      const sig = parseSignature(live?.description);
      if (live ? !(sig && contentHash(live) === sig) : automationEntityId(hass, engineUid))
        why = `${engineUid} was ${live ? 'edited by hand' : 'defined in YAML'}, so the card cannot rewrite it. Restore or delete it, then run Apply again`;
    } catch (e) {
      why = `${engineUid} could not be read (${errText(e)}). Run Apply again`;
    }
    if (why) {
      ctx.log(`REFUSED: ${handedBack.join(', ')} would have no schedule without room control: ${why}. Nothing was changed.`);
      return { ...result, ok: false };
    }
  }
  // A room-controlled zone that LEAVES the config: its automation is the only record
  // of it, so it goes last, after the zone's other objects. Until then its switch is
  // off: the automation writes nothing, and the zone is off if it is added back.
  const leaving: string[] = [];
  for (const a of roomDelete ? [] : plan.delete.filter(isRoom)) {
    const uid = a.id.slice('automation:'.length);
    const slug = uid.slice(uidOf('').length);
    if (ctx.zones.some((z) => z.slug === slug)) continue;
    const sw = zoneEntityId('zone_enabled', ctx.prefix, slug);
    try {
      const cfg = await liveAutomation(hass, uid);
      const sig = parseSignature(cfg?.description);
      // Edited by hand it may not obey the switch: the checks below keep it and what it reads.
      if (!(cfg && sig && contentHash(cfg) === sig)) continue;
      if (await switchedOn(hass, sw)) {
        await hass.callService('input_boolean', 'turn_off', { entity_id: sw });
        if (await switchedOn(hass, sw)) throw new Error('it is still on');
        ctx.log(`Switched off ${sw}: this zone is being removed`);
      }
      leaving.push(slug);
    } catch (e) {
      ctx.log(`REFUSED: ${sw} could not be switched off (${errText(e)}), so ${slug} cannot be removed safely. Nothing was deleted; run Apply again.`);
      return { ...result, ok: false };
    }
  }
  // The same rule in reverse: a room automation goes first. Until it is confirmed
  // gone it keeps its zone (the engine stays off it) and its helpers.
  if (handsOver) {
    const slugs = new Set([
      ...plan.delete.filter(isRoom).map((a) => a.id.slice(`automation:${uidOf('')}`.length)).filter((slug) => !leaving.includes(slug)),
      // Also the unlisted and unregistered ones preflight found.
      ...[...writers.keys()].filter((slug) => !(ctx.steering && ctx.zones.find((z) => z.slug === slug)?.rooms?.length)),
    ]);
    const left: string[] = [];
    // What the survivors read; `blind` when one cannot be read.
    let reads = '';
    let blind = false;
    for (const slug of slugs) {
      let cfg: Record<string, unknown> | null | undefined = writers.get(slug);
      const gone = plan.delete.filter((a) => a.id === `automation:${uidOf(slug)}`);
      if (gone.length) {
        engineSeen ??= await liveAutomation(hass, engineUid).catch(() => null);
        const r = await executePlan(hass, { create: [], adopt: [], update: [], delete: gone, noop: [] }, ctx, true);
        if (r.deleted) {
          roomsRemovedEarly = true;
          removedRooms.add(slug);
        }
        result.deleted += r.deleted;
        result.skipped += r.skipped;
        result.ok &&= r.ok;
        plan = { ...plan, delete: plan.delete.filter((a) => !gone.includes(a)) };
        cfg = await liveAutomation(hass, uidOf(slug)).catch(() => undefined);
      }
      if (cfg === null) continue; // confirmed gone
      left.push(slug);
      if (cfg) reads += JSON.stringify(cfg);
      else blind = true;
    }
    if (left.length) {
      // A surviving room automation may build schedule ids at run time.
      keptStaleWriter = true;
      // Every helper and schedule a survivor reads stays; all of them if one cannot be read.
      const read = plan.delete.filter((a) => !a.id.startsWith('automation:') && (blind || new RegExp(`${a.id}(?![a-z0-9_])`).test(reads)));
      for (const a of read) ctx.log(`KEEP ${a.id} - its room automation still exists`);
      kept.push(...read.map((a) => a.id));
      result.skipped += read.length;
      plan = { ...plan, delete: plan.delete.filter((a) => !read.includes(a)) };
      ctx.log(
        roomSide || writesEngine
          ? `LEFTOVER ROOM AUTOMATIONS for ${left.join(', ')}: the engine does NOT schedule those zones. Delete them, then run Apply again.`
          : `LEFTOVER ROOM AUTOMATIONS for ${left.join(', ')}: this Apply does not rewrite the engine, so the engine AND the room automation may both be writing those zones. Delete them, then run Apply again.`,
      );
      ctx = engineWithout(ctx, left);
      result.ok = false;
    }
  }
  if (roomSide) {
    const engine = `automation:${engineUid}`;
    const legacy = `automation:${ctx.prefix}_mzcs_steering`;
    // Whatever bucket the plan put the engine in (update, adopt, noop), the LIVE
    // one must be the current generation, which leaves these zones out.
    try {
      const payload = automationPayload(engineUid, ctx)!;
      const live = await liveAutomation(hass, engineUid);
      if (!live || parseSignature(live.description) !== parseSignature(payload.description)) {
        // B-YAML-ENGINE: no stored config, yet an automation with this id runs (a YAML engine).
        // A POST here would add a second engine on the same thermostats.
        const yaml = !live ? automationEntityId(hass, engineUid) : null;
        if (yaml) return refuse(`${yaml} runs with id ${engineUid} but has no stored config (a YAML automation), so the card cannot replace it`);
        // Recorded BEFORE the write: it can land and still report failure.
        if (!live) {
          ctx.log(`snapshot ${engineUid}: no engine before`);
          createdRecords.push({ kind: 'automation', automationId: engineUid });
        } else {
          engineBefore = live;
          ctx.log(`snapshot ${engineUid}: ${JSON.stringify(live)}`);
        }
        await hass.callApi!('POST', `config/automation/config/${engineUid}`, payload);
        if (live) {
          engineCounted = true;
          result.updated++;
          ctx.log(`Regenerated ${engine} (room-control zones move to their own automations)`);
        } else {
          await labelAutomation(hass, engineUid, String(payload.alias), ctx);
          result.created++;
          ctx.log(`Created ${engine}`);
        }
      }
    } catch (e) {
      return refuse(`${engineUid} could not be updated (${errText(e)})`);
    }
    const first: Plan = { create: [], adopt: [], update: [], delete: plan.delete.filter((a) => a.id === legacy), noop: [] };
    if (first.delete.length) {
      const r = await executePlan(hass, first, ctx);
      result.deleted += r.deleted;
      result.skipped += r.skipped;
      if (!r.ok || r.deleted !== first.delete.length) return refuse('the old steering automation could not be removed');
    }
    plan = {
      ...plan,
      create: plan.create.filter((a) => a.id !== engine),
      update: plan.update.filter((a) => a.id !== engine),
      delete: plan.delete.filter((a) => a.id !== legacy),
    };
  }
  try {
    for (const a of plan.create) {
      const rec = await createOne(
        hass,
        a,
        ctx,
        (r) => createdRecords.push(r),
        (uid, body) => updatedBodies.push({ uid, body, fromCreate: true }),
      );
      if (rec) {
        if (!rec.preexisted && !rec.registered) createdRecords.push(rec);
        result.created++;
        if (rec.preexisted) {
          const j = updatedBodies.find((b) => b.fromCreate && b.uid === rec.automationId);
          if (j) j.counted = true;
        }
        ctx.log(`Created ${a.id}`);
        if (!a.id.startsWith('automation:')) await labelEntity(hass, a.id);
      } else if (rooms.includes(a.id.slice('automation:'.length))) {
        throw new Error(`${a.id} was not created`);
      } else {
        // A customized engine found in storage stays as it is, reading what it reads.
        if (a.id === `automation:${engineUid}` || isRoom(a)) keptStaleWriter = true;
        result.skipped++;
      }
    }
    phase = 'adopt';
    for (const a of plan.adopt) {
      const target = a.id.startsWith('automation:')
        ? automationEntityId(hass, a.id.slice('automation:'.length))
        : a.id;
      if (target) await labelEntity(hass, target);
      result.adopted++;
      ctx.log(`Adopted ${a.id}`);
    }
    phase = 'update';
    for (const a of plan.update) {
      if (a.kind === 'helper') {
        const { domain } = splitId(a.id);
        const { unit, ...rest } = a.spec;
        const payload = { ...rest, ...(unit ? { unit_of_measurement: unit } : {}) };
        try {
          const storageId = (await storageIdFor(hass, a.id))?.id;
          if (!storageId) throw new Error('not in the registry');
          await hass.callWS!({ type: `${domain}/update`, [`${domain}_id`]: storageId, ...payload });
          result.updated++;
          ctx.log(`Updated ${a.id}`);
          if (domain === 'input_select') {
            const seasonsUnchanged = ![...plan.create, ...plan.delete].some((x) => x.id.startsWith('schedule.'));
            await reselectAfterOptionsUpdate(hass, a, ctx, seasonsUnchanged);
          }
        } catch {
          result.skipped++;
          ctx.log(`SKIP update ${a.id} - not updatable`);
        }
      } else if (a.kind === 'automation' && hass.callApi) {
        // Stale generated automation. Regenerate ONLY when its live content
        // still matches its own embedded signature - i.e. nobody hand-edited
        // it since the generator wrote it. Customized automations are kept.
        const uid = a.id.slice('automation:'.length);
        const payload = automationPayload(uid, ctx);
        if (!payload) {
          result.skipped++;
          if (uid === engineUid || isRoom(a)) keptStaleWriter = true;
          ctx.log(`KEEP ${a.id} - no generator for this automation`);
        } else {
          let existing: Record<string, unknown> | null;
          try {
            existing = (await hass.callApi('GET', `config/automation/config/${uid}`)) as Record<string, unknown>;
          } catch (e) {
            // Unknown state: deleting what it reads later in this Apply could
            // leave its zones with nothing, so the whole run is undone. A real
            // 404 is known: it is gone, there is nothing to overwrite.
            if (!isNotFound(e)) throw new Error(`${a.id} could not be read (${errText(e)})`);
            existing = null;
          }
          const stored = parseSignature(existing?.description);
          if (!existing) {
            result.skipped++;
            // A 404 does not prove it stopped running: a YAML automation answers
            // 404 here and still reads the old objects. Keep what it may read.
            if (uid === engineUid || isRoom(a)) keptStaleWriter = true;
            ctx.log(`KEEP ${a.id} - it has no stored config (YAML, or removed); the next dry-run plans it again`);
          } else if (stored && contentHash(existing) === stored) {
            // Recorded BEFORE the write: it can land and still report failure.
            updatedBodies.push({ uid, body: existing });
            ctx.log(`snapshot ${uid}: ${JSON.stringify(existing)}`);
            try {
              await hass.callApi('POST', `config/automation/config/${uid}`, payload);
            } catch (e) {
              throw new Error(`${a.id} could not be written (${errText(e)})`);
            }
            result.updated++;
            updatedBodies[updatedBodies.length - 1]!.counted = true;
            ctx.log(`Regenerated ${a.id} (config changed; automation was untouched)`);
          } else {
            result.skipped++;
            if (uid === engineUid || isRoom(a)) keptStaleWriter = true;
            ctx.log(`KEEP ${a.id} - customized since generation; review it manually`);
          }
        }
      } else if ((a.kind === 'template_sensor' || a.kind === 'stats_sensor') && hass.callWS) {
        // Sensor specs are name-only, so an Update can only be display-name
        // drift. A registry name override is display-scoped: it never touches
        // the entity_id or the flow's template/statistics config.
        try {
          await hass.callWS({ type: 'config/entity_registry/update', entity_id: a.id, name: String(a.spec.name ?? '') });
          result.updated++;
          ctx.log(`Renamed ${a.id} to "${String(a.spec.name)}"`);
        } catch {
          result.skipped++;
          ctx.log(`SKIP update ${a.id} - could not set its display name`);
        }
      } else if (a.kind === 'schedule' && hass.callWS) {
        // Schedule specs are name-only by design: live BLOCKS are owned by the
        // card's schedule editor after provisioning and a re-run Apply must
        // never stomp them. A rename carries the live days through unchanged.
        // The storage item is joined via the entity's registry unique_id (for
        // helper entities, unique_id == storage id) - the entity-derived
        // object_id can differ for adopted schedules, and matching on it could
        // rename a DIFFERENT user's schedule whose entity was renamed away
        // (scan S13-A1/F2). Fallback to object_id when the registry is silent.
        const { objectId } = splitId(a.id);
        try {
          const storageId = (await storageIdFor(hass, a.id))?.id;
          if (!storageId) throw new Error('not in the registry');
          const items = (await hass.callWS({ type: 'schedule/list' })) as Array<Record<string, unknown>>;
          const item = items.find((i) => i.id === storageId);
          if (!item) throw new Error(`no storage item "${storageId}"`);
          const days: Record<string, unknown> = {};
          for (const d of DAY_KEYS) days[d] = item[d] ?? [];
          await hass.callWS({ type: 'schedule/update', schedule_id: storageId, name: String(a.spec.name ?? objectId), ...days });
          result.updated++;
          ctx.log(`Renamed ${a.id} to "${String(a.spec.name)}" (blocks preserved)`);
        } catch (e) {
          result.skipped++;
          ctx.log(`SKIP update ${a.id} - could not rename without touching its blocks (${errText(e)})`);
        }
      } else {
        result.skipped++;
        ctx.log(`KEEP ${a.id} - ${a.kind} updates never overwrite existing content`);
      }
    }
    await reapplyRemovedRooms();
    phase = 'delete';
    // Automations first: whether a customized writer survives is known before
    // any helper or schedule it may read is touched.
    const isAuto = (a: PlanAction) => a.id.startsWith('automation:');
    const isLeaving = (a: PlanAction) => isRoom(a) && leaving.includes(a.id.slice(`automation:${uidOf('')}`.length));
    plan = {
      ...plan,
      delete: [
        ...plan.delete.filter((a) => isAuto(a) && !isLeaving(a)),
        ...plan.delete.filter((a) => !isAuto(a)),
        ...plan.delete.filter(isLeaving),
      ],
    };
    for (const a of plan.delete) {
      deleting++;
      if (keptStaleWriter && !isAuto(a)) {
        // The kept writer may read it (the old engine builds schedule ids at
        // run time, so a text search cannot tell): keep it.
        kept.push(a.id);
        result.skipped++;
        result.ok = false;
        ctx.log(`KEEP ${a.id} - a customized schedule automation was kept and may still read it`);
        continue;
      }
      if (a.id.startsWith('automation:')) {
        const uid = a.id.slice('automation:'.length);
        if (isLeaving(a)) {
          const slug = uid.slice(uidOf('').length);
          const slugs = [...ctx.zones.map((z) => z.slug), ...leaving];
          const rest = kept.filter((id) => parseEntityId(id, ctx.prefix, slugs, [...MODE_KEYS])?.zone === slug);
          if (rest.length) {
            result.skipped++;
            ctx.log(`KEEP ${a.id} - it still marks ${slug} as this card's, so the next preview finds what was kept: ${rest.join(', ')}`);
            continue;
          }
        }
        // Deleting is a stronger act than overwriting: only signature-pristine
        // (machine-generated, untouched) automations may be removed (QA-R B2-2).
        let cfg: Record<string, unknown> | null = null;
        try {
          cfg = (await hass.callApi!('GET', `config/automation/config/${uid}`)) as Record<string, unknown>;
        } catch {
          cfg = null;
        }
        if (!cfg) {
          result.skipped++;
          ctx.log(`SKIP delete ${a.id} - config not readable`);
          continue;
        }
        const stored = parseSignature(cfg.description);
        if (!(stored && contentHash(cfg) === stored)) {
          result.skipped++;
          if (uid === engineUid || isRoom(a)) keptStaleWriter = true;
          ctx.log(`KEEP ${a.id} - customized or unsigned; delete it manually if intended`);
          continue;
        }
        const entity = automationEntityId(hass, uid);
        if (entity && unlabelled((await storageIdFor(hass, entity))?.labels)) {
          result.skipped++;
          if (uid === engineUid || isRoom(a)) keptStaleWriter = true;
          ctx.log(`KEEP ${a.id} - its mzcs label was removed since the preview`);
          continue;
        }
        ctx.log(`snapshot ${uid}: ${JSON.stringify(cfg)}`);
        await hass.callApi!('DELETE', `config/automation/config/${uid}`);
      } else if (a.kind === 'template_sensor' || a.kind === 'stats_sensor') {
        // Flow-created sensors are CONFIG ENTRIES, not WS collections - resolve
        // the owning entry from the registry and delete that (a `sensor/delete`
        // WS call does not exist; without this, zone removal and teardown could
        // never remove these sensors).
        let entryId: string | undefined;
        let registryRead = false;
        let labels: string[] | undefined;
        try {
          const entries = (await hass.callWS!({
            type: 'config/entity_registry/get_entries',
            entity_ids: [a.id],
          })) as Record<string, { config_entry_id?: string; labels?: string[] } | null>;
          entryId = entries?.[a.id]?.config_entry_id;
          labels = entries?.[a.id]?.labels;
          registryRead = true;
        } catch {
          entryId = undefined;
        }
        if (unlabelled(labels)) {
          result.skipped++;
          ctx.log(`KEEP ${a.id} - its mzcs label was removed since the preview`);
          continue;
        }
        if (!entryId) {
          // Home Assistant removes a helper whose SOURCE entity leaves the
          // registry (a history_stats runtime sensor reads the running sensor
          // this same plan deleted a row earlier), so a dependent sensor can be
          // gone before its own delete row runs. Gone from the registry AND the
          // state machine = already removed, not a manual job (backlog 58).
          // The state machine is asked LIVE: `hass.states` here is the snapshot
          // captured when Apply started and the frontend never mutates it, so
          // it would still show the sensor (QA 2026-09-05, three reviewers).
          if (registryRead && !(await entityStillExists(hass, a.id))) {
            result.deleted++;
            ctx.log(`Already removed ${a.id} - Home Assistant deleted it together with its source helper`);
            continue;
          }
          result.skipped++;
          kept.push(a.id);
          ctx.log(`SKIP delete ${a.id} - no owning config entry found; remove it manually`);
          continue;
        }
        // Only entries of the domains this executor creates (0.7.7 review E2):
        // an adopted entity owned by another integration must never take that
        // integration's whole entry down. Unreadable domain = keep.
        const entryDomain = await configEntryDomain(hass, entryId);
        if (!entryDomain || !DELETABLE_ENTRY_DOMAINS.has(entryDomain)) {
          result.skipped++;
          kept.push(a.id);
          ctx.log(
            `KEEP ${a.id} - its config entry ${entryId} belongs to "${entryDomain ?? 'an unreadable integration'}", ` +
              `not to a template/history_stats/statistics helper; remove it manually if intended`,
          );
          continue;
        }
        ctx.log(`snapshot ${a.id}: config entry ${entryId} (${entryDomain})`);
        try {
          await hass.callApi!('DELETE', `config/config_entries/entry/${entryId}`);
        } catch (e) {
          // The registry still listed the entry a moment ago but HA's own
          // source-tracking removal landed first (same cascade as above, the
          // racing shape). Only HA's OWN unknown-entry answer counts as "already
          // gone" - a bare 404 could be a proxy answering for the whole
          // endpoint (QA 2026-09-05 LOW-2); anything else is a real failure
          // and rolls back like before.
          if (!isEntryGone(e)) throw e;
          result.deleted++;
          ctx.log(`Already removed ${a.id} - config entry ${entryId} was gone before the delete (removed with its source helper)`);
          continue;
        }
      } else {
        const { domain } = splitId(a.id);
        // Storage id via the registry (0.7.7 review E3): after an entity
        // rename the object_id can name a DIFFERENT user's item.
        const item = await storageIdFor(hass, a.id);
        if (!item) {
          if (!(await entityStillExists(hass, a.id))) {
            result.deleted++;
            ctx.log(`Already removed ${a.id}`);
            continue;
          }
          result.skipped++;
          kept.push(a.id);
          ctx.log(`KEEP ${a.id} - it has no entry in the entity registry, so it is unknown which item it is; remove it manually if intended`);
          continue;
        }
        const { id: objectId, labels } = item;
        if (unlabelled(labels)) {
          result.skipped++;
          ctx.log(`KEEP ${a.id} - its mzcs label was removed since the preview`);
          continue;
        }
        // Steering-off re-apply (QA finding E6): the revert logic lives in the
        // automation being deleted, and deleting an active timer fires NO
        // timer.cancelled event - so without this, an in-flight override
        // strands the zone at the steered setpoint until the next block
        // transition. Cancel the timer and clear the zone's marker BEFORE the
        // delete; both are best-effort (full teardown deletes the marker
        // anyway).
        const parsed = parseEntityId(
          a.id,
          ctx.prefix,
          ctx.zones.map((z) => z.slug),
          [...MODE_KEYS, ...ctx.seasons.map((s) => s.key)],
        );
        if (parsed?.cls === 'room_override_timer' && parsed.zone) {
          try {
            await hass.callService('timer', 'cancel', { entity_id: a.id });
          } catch {
            /* already idle or gone */
          }
          try {
            await hass.callService('input_text', 'set_value', {
              entity_id: zoneEntityId('applied_block_marker', ctx.prefix, parsed.zone),
              value: '',
            });
            ctx.log(`Released steering override for ${parsed.zone} before deleting its timer`);
          } catch {
            ctx.log(`NOTE: could not clear ${parsed.zone}'s applied-block marker before deleting its timer`);
          }
        }
        if (domain === 'schedule') {
          // Snapshot the week into the log so an intentional-but-regretted
          // season/zone removal is recoverable (QA-R B2-5).
          try {
            const items = (await hass.callWS!({ type: 'schedule/list' })) as Array<Record<string, unknown>>;
            const item = items.find((i) => i.id === objectId);
            if (item) ctx.log(`snapshot ${objectId}: ${JSON.stringify(item)}`);
          } catch {
            ctx.log(`NOTE: could not snapshot ${a.id} before delete`);
          }
        } else {
          // Every other helper is snapshot-logged too (invariant 4; 0.7.7
          // review): a learned k or a tuned threshold is a value worth a line.
          const st = hass.states[a.id];
          ctx.log(`snapshot ${a.id}: state=${JSON.stringify(st?.state ?? null)} attributes=${JSON.stringify(st?.attributes ?? {})}`);
        }
        await hass.callWS!({ type: `${domain}/delete`, [`${domain}_id`]: objectId });
      }
      result.deleted++;
      ctx.log(`Deleted ${a.id}`);
    }
  } catch (e) {
    result.ok = false;
    if (phase === 'delete') {
      // Deletes run last, after every create and update landed: undoing the
      // creates now would leave zones with neither their old objects nor the
      // new ones. Stop deleting and keep everything; the next dry-run plans the
      // leftovers again.
      const left = plan.delete.slice(deleting - 1).map((a) => a.id);
      ctx.log(
        `ERROR during delete: ${e instanceof Error ? e.message : String(e)} - stopped deleting. Everything created and ` +
          `updated in this run is KEPT. Not deleted: ${left.join(', ')}. Run the dry-run again to retry them.`,
      );
      return result;
    }
    ctx.log(
      `ERROR during ${phase}: ${e instanceof Error ? e.message : String(e)} - rolling back this run: updated automations ` +
        `go back to their previous config and this run's creates are removed. Helper and sensor renames are NOT reverted.` +
        (leaving.length ? ` ${leaving.join(', ')} was switched off for its removal and stays off.` : ''),
    );
    // The creates are removed only when every writer that may read them is
    // back to its previous body; otherwise they stay (nothing was deleted, so
    // every old reader still has its objects too).
    // Room automations removed early: the new engine alone covers their zones,
    // and the new room automations cover theirs. Keep the whole new side.
    let allBack = !roomsRemovedEarly;
    if (roomsRemovedEarly) ctx.log('KEPT the new automations: room automations were removed earlier in this run');
    for (const { uid, body, counted, fromCreate } of [...updatedBodies].reverse()) {
      if (roomsRemovedEarly) break;
      try {
        await hass.callApi!('POST', `config/automation/config/${uid}`, body);
        if (counted) {
          if (fromCreate) result.created--;
          else result.updated--;
        }
        ctx.log(`RESTORED ${uid} to its previous config`);
      } catch (re) {
        allBack = false;
        ctx.log(`RESTORE FAILED for ${uid} (${errText(re)}). Previous config: ${JSON.stringify(body)}`);
      }
    }
    // Created automations go first: the engine restore covers a zone only
    // once its room automation is confirmed gone.
    const autoRecs = createdRecords.filter((r) => r.kind === 'automation');
    const otherRecs = createdRecords.filter((r) => r.kind !== 'automation');
    // A created writer that could not be removed still reads the new objects.
    if (allBack && !(await rollback(hass, autoRecs, ctx))) allBack = false;
    // Always: it covers every zone whose room automation is not live (and
    // stands aside when rooms were removed early). False = not the old body.
    if (!(await restoreEngine())) allBack = false;
    if (allBack) await rollback(hass, otherRecs, ctx);
    else ctx.log(`KEPT this run's creates: an automation that reads them is still the new one. Nothing was deleted. Run the dry-run again.`);
  }
  return result;
}
