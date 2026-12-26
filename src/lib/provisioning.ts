// Provisioning differ (CONTRACT §5, §7b, §8 universal change-set rule).
// Pure functions - no Lit/hass imports. The wizard renders plan() output as the
// categorized preview; the executor (S6) walks the same actions. Idempotence
// guarantee: plan(applyPlan(plan(...)), desired) has zero actionable entries.

import type { BlockMode, DayGranularity, TemperatureUnits } from '../types';
import { defaultModeScheduleSet } from './default-schedules';
import { resolveEcoPreset, resolveOffPeak, normalizeRoomSensors } from '../types';
import {
  zoneEntityId,
  zoneScheduleId,
  zoneHolidayScheduleId,
  zoneModes,
  MODE_KEYS,
  MODE_LABELS,
  globalEntityId,
  automationUniqueId,
  automationAlias,
  RESERVED_SLUGS,
  type ZoneClass,
  type GlobalClass,
  type ScheduleMode,
} from './naming';
import { roomLimits } from './room-control';
import { buildWeeklySchedule, type ScheduleBlock, type TimeRange, type DayKey } from './schedule-ranges';
import { automationSignatures, canonicalString } from './automation-payloads';
import { HOLIDAY_SOURCES } from './holiday';

export const MZCS_LABEL = 'mzcs';
/** Bump when generated automation content changes; differ plans updates on mismatch. */
export const AUTOMATION_REVISION = 'r1';

export interface ProvisionZone {
  slug: string;
  name: string;
  /** climate entity id; feeds the automation generators' signatures */
  climate?: string;
  /**
   * Room sensors as {label, entity, seen?}, derived from the config's
   * room_sensors via steeringRooms() - THE single builder (three hand-copies
   * of the label rule was QA INFO-6's NEW-3 shape). Consumed ONLY by steering
   * (target_room options + the steering automation's maps); nothing else may
   * read it, so configs without steering are unaffected by room changes.
   */
  rooms?: Array<{ label: string; entity: string; seen?: string }>;
  /** Item 29: zone power sensor - reaches only the running sensor's CREATION
   * template (meta, never spec), so absent-vs-present cannot move the differ. */
  power?: string;
  /** Item 44: optional guard entity - the engine stands down while it is on.
   * Reaches the engine's for_each row and gate term (signature) only when set. */
  guard?: string;
  /** Item 66: per-zone running-detection overrides - creation-only meta of
   * the running sensor (like `power`), never spec. */
  running?: { power_w?: number; delta_deg?: number; trend_rate?: number };
  /** Contract v2: the modes this zone has a schedule for; absent = all of MODE_KEYS. */
  modes?: ScheduleMode[];
}

/**
 * THE single room_sensors -> steering rooms mapping (config-deterministic, no
 * hass). Label = configured name, else the entity id, with two sanitizations
 * (QA finding E4): a label that collides with the "Thermostat" sentinel or
 * with an earlier room's label falls back to the entity id, and duplicate
 * entities are dropped - otherwise the sentinel stops meaning "don't steer",
 * or duplicate input_select options abort the whole Apply into rollback.
 * `seen` carries the row's last_seen companion so the generated automation's
 * freshness gate keeps the item-36 protection (QA finding E5).
 */
export function steeringRooms(
  roomSensors: unknown,
): Array<{ label: string; entity: string; seen?: string }> {
  const used = new Set<string>(['thermostat']);
  const entities = new Set<string>();
  const out: Array<{ label: string; entity: string; seen?: string }> = [];
  for (const r of normalizeRoomSensors(roomSensors as Parameters<typeof normalizeRoomSensors>[0])) {
    if (entities.has(r.entity)) continue;
    entities.add(r.entity);
    let label = r.name ?? r.entity;
    if (used.has(label.trim().toLowerCase())) label = r.entity;
    used.add(label.trim().toLowerCase());
    out.push({ label, entity: r.entity, ...(r.last_seen ? { seen: r.last_seen } : {}) });
  }
  return out;
}

export interface ProvisionSeason {
  key: string;
  name: string;
  default_mode: BlockMode;
}

export interface ScheduleSet {
  granularity: DayGranularity;
  sets: Record<string, ScheduleBlock[]>;
}

export interface ProvisionInput {
  prefix: string;
  /** Item 51: the temperature unit the degree-valued helpers and templates use; absent = 'F'. */
  units?: TemperatureUnits;
  zones: ProvisionZone[];
  /**
   * Contract v2: seasons provision nothing. They name the OLD season schedules,
   * which the card reads to seed the mode schedules and which plan as Deletes.
   */
  seasons: ProvisionSeason[];
  /** zone slug -> mode -> default seed blocks (fresh installs) */
  schedules: Record<string, Record<string, ScheduleSet>>;
  /**
   * zone slug -> mode (or `<mode>_holiday`) -> seed week migrated from the
   * zone's old season schedules (mode-migration.ts). Wins over `schedules`.
   * Creation-only (`meta`), never compared.
   */
  seedWeeks?: Record<string, Record<string, Partial<Record<DayKey, TimeRange[]>>>>;
  features: {
    fan_timer: boolean;
    anomaly_alerts: boolean;
    steering: boolean;
    fan_guard?: string;
    /** standby preset for the engine's stand-down gate (see MzcsCardConfig) */
    eco_preset?: string | false;
    /** off-peak day entity (item 7, see MzcsCardConfig) */
    off_peak_entity?: string;
    /** Item 66: trend window seed in minutes (creation-only meta of the trend helper) */
    run_trend_minutes?: number;
  };
  /** weather entity providing the outdoor temperature for CDD learning */
  weather_entity?: string;
}

export type ObjectKind = 'helper' | 'schedule' | 'template_sensor' | 'stats_sensor' | 'automation';

export interface DesiredObject {
  /** entity_id, or `automation:{unique_id}` for automations */
  id: string;
  kind: ObjectKind;
  /**
   * The COMPARED identity of the object - only keys the live registry can
   * faithfully read back (extraction parity: plan(fetchExisting(apply(...)))
   * must be empty). Creation-only payloads live in `meta`.
   */
  spec: Record<string, unknown>;
  /**
   * True = "keep it if it exists, but do not create it" (item 37). The outdoor
   * pair is desired unconditionally so an already-provisioned one is never
   * planned for delete, but WITHOUT a weather entity the executor cannot
   * create it - so planning a Create produced 2 permanent pending rows and a
   * weather-less install could never settle to all-Unchanged, breaking the
   * health canary for exactly the installs beta testers are likeliest to have.
   */
  conditional?: boolean;
  /** Creation-time payload (seed values, seeded week, template types). NEVER compared. */
  meta?: Record<string, unknown>;
}

export interface ExistingObject {
  id: string;
  kind: ObjectKind;
  spec: Record<string, unknown>;
  /** true when the object carries the mzcs label (we manage it). */
  managed: boolean;
  /**
   * Automations only: the live config still matches its embedded signature,
   * i.e. nobody hand-edited it since the generator wrote it. Reporting only -
   * NEVER part of `spec`, so it cannot affect the differ (extraction parity).
   * undefined = not an automation, or not determinable.
   */
  pristine?: boolean;
  /**
   * Flow-created sensors only: the owning config entry belongs to an
   * integration this card never creates (an adopted foreign sensor). Such an
   * object is never planned for deletion - the executor would refuse anyway
   * (E2) - it is reported as kept instead (backlog 50). Reporting only -
   * NEVER part of `spec`. undefined = not a sensor, or not determinable.
   */
  foreignEntry?: boolean;
  /**
   * Schedules only: the live week, read for the contract v2 migration seeds.
   * Reporting only - NEVER part of `spec` (blocks belong to the editor).
   */
  week?: Partial<Record<DayKey, TimeRange[]>>;
  /**
   * Schedules only: the zone and old season a season-based engine says this
   * schedule is for, also when the config no longer names that season (never set
   * from a per-mode engine). Reporting only.
   */
  season?: { zone: string; key: string };
}

export type PlanAction =
  | { op: 'create'; id: string; kind: ObjectKind; spec: Record<string, unknown>; meta?: Record<string, unknown> }
  | { op: 'adopt'; id: string; kind: ObjectKind; spec: Record<string, unknown> }
  | { op: 'update'; id: string; kind: ObjectKind; spec: Record<string, unknown>; from: Record<string, unknown> }
  | { op: 'delete'; id: string; kind: ObjectKind }
  | {
      op: 'noop';
      id: string;
      kind: ObjectKind;
      /**
       * Why an object we manage but no longer desire is NOT a delete: its
       * config entry belongs to another integration (an adopted sensor), and
       * deleting the entry would take that integration down. The executor
       * always refused these (0.7.7 review E2); showing them as a permanent
       * Delete row made a healthy install never read all-Unchanged (backlog
       * 50). Reporting only - never part of the plan's id shape.
       */
      kept?: string;
    };

export interface Plan {
  create: Array<Extract<PlanAction, { op: 'create' }>>;
  adopt: Array<Extract<PlanAction, { op: 'adopt' }>>;
  update: Array<Extract<PlanAction, { op: 'update' }>>;
  delete: Array<Extract<PlanAction, { op: 'delete' }>>;
  noop: Array<Extract<PlanAction, { op: 'noop' }>>;
}

/**
 * Item 51: every degree-valued helper in the install's unit. The 'F' rows are
 * the historical literals, byte for byte; the 'C' rows are their sensible
 * Celsius counterparts (cdd base 24 °C ~ 75 °F; band 20-29 °C ~ 68-85 °F).
 */
function numberHelpers(units: TemperatureUnits): Array<{ cls: GlobalClass; min: number; max: number; step: number; initial: number; unit?: string }> {
  const c = units === 'C';
  return [
    c
      ? { cls: 'dev_green_max', min: 1, max: 6, step: 1, initial: 1, unit: '°C' }
      : { cls: 'dev_green_max', min: 1, max: 10, step: 1, initial: 2, unit: '°F' },
    c
      ? { cls: 'dev_amber_max', min: 1, max: 8, step: 1, initial: 2, unit: '°C' }
      : { cls: 'dev_amber_max', min: 1, max: 15, step: 1, initial: 4, unit: '°F' },
    // Engine v2: the margin is a relative floor under a standardised-residual
    // rule, not the rule itself, so new installs seed 20 (was 35). Existing
    // helpers keep their value - seeds are never re-applied.
    { cls: 'runtime_alert_margin', min: 5, max: 100, step: 5, initial: 20, unit: '%' },
    { cls: 'runtime_alert_days', min: 1, max: 7, step: 1, initial: 3 },
    // Engine v2: the learn window is the fit's memory (forgetting 1 - 2/(days+1)).
    { cls: 'runtime_learn_days', min: 7, max: 60, step: 1, initial: 30 },
    // (cdd_base retired by engine v2: the fit learns its own baseline. The
    // class stays in naming.ts so an existing helper plans its Delete.)
  ];
}

/** Room control's one tunable: how far the command may sit from the target. */
function steeringNumbers(units: TemperatureUnits): Array<{ cls: GlobalClass; min: number; max: number; step: number; initial: number }> {
  const initial = roomLimits(units).maxBias;
  return [{ cls: 'steer_max_offset', min: 1, max: units === 'C' ? 6 : 10, step: 1, initial }];
}

/** Item 66: running-detection tunables, seeded with the 0.7.7 literals (100 W, 1°) plus the trend rate. */
const RUNNING_NUMBERS: Array<{ cls: GlobalClass; min: number; max: number; step: number; initial: number; unit: string }> = [
  { cls: 'run_power_w', min: 5, max: 5000, step: 5, initial: 100, unit: 'W' },
  { cls: 'run_delta_deg', min: 0.5, max: 5, step: 0.5, initial: 1, unit: '°' },
  // 0 = the pre-item-66 behaviour (any non-rising room counts).
  { cls: 'run_trend_rate', min: 0, max: 10, step: 0.1, initial: 0.5, unit: '°/h' },
];

function weeklySpec(set: ScheduleSet): Record<DayKey, TimeRange[]> {
  return buildWeeklySchedule(set.granularity, set.sets);
}

/**
 * Refuse season sets whose keys COLLIDE - and only those.
 *
 * The failure this exists for: schedule ids embed the season key verbatim
 * (`schedule.<prefix>_<zone>_<key>`), so two seasons with the same effective
 * key produce the same entity id for every zone. v0.7.1 caught that via the
 * generic naming-collision check below, whose message told the user to RENAME
 * their zones and seasons - advice that cannot help when the cause is a
 * missing or duplicated key. This block names the real cause. It never widens
 * what is refused: every config it throws for also threw at v0.7.1.
 *
 * What it deliberately does NOT do, each learned the hard way (QA rounds 2-3):
 * - It does not refuse a SINGLE keyless season. Measured against released
 *   v0.7.1: that config provisions (27 objects at 1 zone x 1 season), the
 *   engine applies blocks against `schedule.<prefix>_<zone>_undefined`, and a
 *   fully-applied install replans to all-Unchanged - fetchExisting's orphan-
 *   schedule fallback claims the entity even though the season parser cannot.
 *   Refusing a converging install is the breaking change R3 forbids. (Its
 *   one-time drawer-lookup defect was fixed in 0.7.3 by resolveSeasonKey.)
 * - It does not test key TYPES. `key: 1` and `key: off` name live entities.
 * - It does not group by trimmed or normalized keys. `key: null` beside an
 *   absent key yields `_null` and `_undefined` - DISTINCT ids that provisioned
 *   and converged at v0.7.1 - so grouping is by the EXACT string the id
 *   template embeds: `String(key)`.
 * - It does not fire with zero zones: no schedule ids exist, nothing collides,
 *   and v0.7.1 accepted the config.
 *
 * Every caller runs buildDesired inside try/catch that renders the message as
 * a panel error, so the card keeps rendering.
 */
/**
 * A season's name must be a string (item 41). Measured against v0.7.2 twice:
 * a missing, null or numeric name died as a raw TypeError from inside the
 * seasonMap template builders (automation-payloads and its executor twin) -
 * "Cannot read properties of undefined (reading 'replace')" surfaced as the
 * dry-run error. Every refused shape here already threw there, so this guard
 * is message-only: no config that provisioned changes behaviour. The empty
 * string is NOT refused - `name: ''` provisioned and converged at v0.7.2, and
 * refusing a working install is the breaking change R3 forbids. Guarded once
 * at the shared input rather than patched in two generators, because those two
 * hand-built maps drifting apart is finding NEW-3's whole genre.
 */
function assertSeasonNames(seasons: ProvisionSeason[]): void {
  seasons.forEach((s, i) => {
    if (typeof s?.name === 'string') return;
    const key = s?.key != null ? ` (key: ${String(s.key)})` : '';
    throw new Error(
      `Season ${i + 1}${key} has no name. Every season needs a display name - ` +
        `add \`name: ...\` to it, or configure the card with the visual editor, which requires one.`,
    );
  });
}

function assertUniqueSeasonKeys(seasons: ProvisionSeason[], zoneCount: number): void {
  if (zoneCount === 0) return;
  const groups = new Map<string, Array<{ s: ProvisionSeason; i: number }>>();
  seasons.forEach((s, i) => {
    const k = String(s?.key);
    const g = groups.get(k) ?? [];
    g.push({ s, i });
    groups.set(k, g);
  });
  for (const [key, group] of groups) {
    if (group.length < 2) continue;
    const allMissing = group.every(({ s }) => s?.key == null || String(s.key).trim() === '');
    if (allMissing) {
      const [first] = group;
      const named = typeof first!.s?.name === 'string' && first!.s.name.trim();
      const which = named ? `"${first!.s.name}"` : `at position ${first!.i + 1}`;
      const suggestion =
        (named ? first!.s.name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '') : '') ||
        `season_${first!.i + 1}`;
      throw new Error(
        `${group.length} seasons are missing their required "key", so they would all resolve to the ` +
          `same schedule entity names and collide. The key is the permanent id used in entity names; ` +
          `the display name is only a label and can be renamed freely. ` +
          `Give each season its own key - start with \`key: ${suggestion}\` on season ${which} - or ` +
          `configure the card with the visual editor, which fills keys in for you.`,
      );
    }
    throw new Error(
      `${group.length} seasons share the key "${key}", so their schedule entity names collide. ` +
        `The key is the permanent id used in entity names and must be unique per season; ` +
        `the display name is only a label and can be renamed freely.`,
    );
  }
}

/**
 * Two seasons with the same display name build a season select with duplicate
 * options (which Home Assistant rejects, aborting Apply into rollback) and a
 * name->key map in which the second season is unreachable. Never provisioned,
 * so refusing it is message-only (0.7.7 review, engine-b L1).
 */
function assertUniqueSeasonNames(seasons: ProvisionSeason[], zoneCount: number): void {
  if (zoneCount === 0) return;
  const seen = new Map<string, number>();
  seasons.forEach((s, i) => {
    if (typeof s?.name !== 'string') return;
    const first = seen.get(s.name);
    if (first !== undefined) {
      throw new Error(
        `Seasons ${first + 1} and ${i + 1} share the display name "${s.name}". Season names are the ` +
          `options of the season selector and must be unique - rename one of them (keys can stay as they are).`,
      );
    }
    seen.set(s.name, i);
  });
}

/**
 * Every generated entity id must be one Home Assistant can create verbatim.
 * A season key with a space or a capital, or a prefix with a capital, builds
 * an id HA's own slugify would rewrite; the executor then aborts on the id
 * mismatch after creating and deleting a stray item. Refusing it here names
 * the offending value instead (0.7.7 review, engine-a L3). Never provisioned,
 * so message-only.
 */
function assertCreatableIds(out: DesiredObject[], input: ProvisionInput): void {
  const valid = /^[a-z][a-z0-9_]*\.[a-z0-9_]+$/;
  for (const o of out) {
    if (o.id.startsWith('automation:') || valid.test(o.id)) continue;
    const badKey = input.seasons.find((s) => s?.key != null && !/^[a-z0-9_]+$/.test(String(s.key)));
    const hint = !/^[a-z0-9_]+$/.test(input.prefix)
      ? `The prefix "${input.prefix}" must use only lowercase letters, digits and underscores.`
      : badKey
        ? `The season key "${String(badKey.key)}" must use only lowercase letters, digits and underscores ` +
          `(the display name can stay as it is).`
        : `Use only lowercase letters, digits and underscores in the prefix and season keys.`;
    throw new Error(`"${o.id}" is not an entity id Home Assistant can create. ${hint}`);
  }
}

/** Thermostats picked in more than one zone: with both zones on, two schedules set one thermostat. */
export function sharedThermostats(zones: ReadonlyArray<{ name: string; entity: string }>): Array<{ entity: string; zones: string[] }> {
  const by = new Map<string, string[]>();
  for (const z of zones) if (z.entity) by.set(z.entity, [...(by.get(z.entity) ?? []), z.name]);
  return [...by].filter(([, names]) => names.length > 1).map(([entity, names]) => ({ entity, zones: names }));
}

export function sharedThermostatText(s: { entity: string; zones: string[] }): string {
  return `${s.zones.join(' and ')} use the same thermostat (${s.entity}). Turn Card control on for one of them only, or their schedules will fight.`;
}

export function buildDesired(input: ProvisionInput): DesiredObject[] {
  const unnamed = input.zones.find((z) => !z.slug);
  if (unnamed) throw new Error(`Zone "${unnamed.name}" needs at least one letter or digit (a-z, 0-9) in its name. Rename it in the card editor.`);
  assertSeasonNames(input.seasons);
  assertUniqueSeasonKeys(input.seasons, input.zones.length);
  assertUniqueSeasonNames(input.seasons, input.zones.length);
  const out: DesiredObject[] = [];
  const p = input.prefix;
  // Display names are PREFIX-DERIVED so two card instances never share a name.
  // Shared names collide in HA's name->object_id slugification and made the
  // QA install rename the production daily-mean sensor (S12c incident).
  // For the default prefix 'climate' this yields the historical 'Climate ...'.
  const label = p.charAt(0).toUpperCase() + p.slice(1);
  // Item 63 objects exist exactly when off-peak comfort is configured, so
  // every other install keeps its inventory byte-identical.
  const zoneHoliday = resolveOffPeak(input.features) !== null;

  for (const z of input.zones) {
    if (input.features.fan_timer) {
      out.push({
        id: zoneEntityId('fan_timer', p, z.slug),
        kind: 'helper',
        spec: { name: `${label} ${z.name} fan`, restore: true },
      });
    }
    out.push({
      id: zoneEntityId('running_sensor', p, z.slug),
      kind: 'template_sensor',
      spec: { name: `${label} ${z.name} running` },
      // `power` is creation-only meta (item 29): the executor emits the
      // power-OR-delta template instead of the hvac_action one. Never in
      // `spec` - template bodies are neither compared nor overwritten, so an
      // existing sensor keeps its template until deliberately recreated.
      meta: {
        source: 'hvac_action',
        ...(z.power ? { power: z.power } : {}),
        // Item 66: per-zone overrides and the trend window bake into the
        // creation template (the window converts the change sensor to °/h).
        ...(z.power && z.running ? { running: z.running } : {}),
        ...(z.power ? { trend_minutes: input.features.run_trend_minutes ?? DEFAULT_TREND_MINUTES } : {}),
      },
    });
    // Item 66, power zones only: a template sensor mirroring the thermostat's
    // own reading (HA's helper flows take sensor sources, not a climate
    // attribute - QA reviewer A, M3) and a `statistics` helper over it whose
    // state is the CHANGE in degrees across the trend window. The running
    // sensor's delta branch ANDs it in: "cool, room past setpoint AND
    // falling" - an idle compressor with a stuck room no longer counts as
    // runtime (50 min over-count measured live 2026-09-07).
    if (z.power) {
      out.push({
        id: zoneEntityId('room_temp', p, z.slug),
        kind: 'template_sensor',
        spec: { name: `${label} ${z.name} room temp` },
        meta: { model: 'room_temp', source: z.climate ?? `climate.${z.slug}` },
      });
      out.push({
        id: zoneEntityId('room_trend', p, z.slug),
        kind: 'stats_sensor',
        spec: { name: `${label} ${z.name} room trend` },
        meta: { model: 'statistics_change', minutes: input.features.run_trend_minutes ?? DEFAULT_TREND_MINUTES },
      });
    }
    out.push({
      id: zoneEntityId('runtime_today', p, z.slug),
      kind: 'stats_sensor',
      spec: { name: `${label} ${z.name} runtime today` },
      meta: { model: 'history_stats' },
    });
    // LTS mirror (backlog item 42). history_stats sensors expose no
    // state_class, so HA generates no long-term statistics for them - the live
    // 0.7.2 bug. This template sensor mirrors runtime_today's value WITH
    // `state_class: measurement`, so hourly statistics accrue from the day it
    // is created; a day's runtime is that day's LTS max (the sensor climbs
    // 0 -> N and resets at midnight). The 30-day/seasonal card view reads it
    // later (item 42b) at zero recorder cost.
    out.push({
      id: zoneEntityId('runtime_mirror', p, z.slug),
      kind: 'template_sensor',
      spec: { name: `${label} ${z.name} runtime mirror` },
      meta: { model: 'runtime_mirror' },
    });
    // Engine v2 (2026-09-26): the zone's runtime model - exponentially weighted
    // least-squares sums, residual scale, CUSUM and last night's verdict as one
    // JSON blob (input_text, 255 cap). Written nightly by the learning
    // automation, read by the alert automation, the expected-runtime template
    // and the card. Replaces the k helper; `expected_runtime` (k x CDD) is
    // replaced by `runtime_expected` because template bodies are compared on
    // name only, so a new formula needs a new id.
    out.push({
      id: zoneEntityId('runtime_model', p, z.slug),
      kind: 'helper',
      spec: { name: `${label} ${z.name} runtime model`, max: 255 },
    });
    out.push({
      id: zoneEntityId('runtime_expected', p, z.slug),
      kind: 'template_sensor',
      spec: { name: `${label} ${z.name} expected runtime` },
      meta: { model: 'runtime_expected' },
    });
    out.push({
      id: zoneEntityId('applied_block_marker', p, z.slug),
      kind: 'helper',
      // Backlog 55: the cap is part of the spec so pre-0.7.7 helpers (HA default
      // 100) plan one Update each and self-heal; the composed marker needs it.
      spec: { name: `${label} ${z.name} applied block`, max: 255 },
    });
    // CONTRACT §7c: spec is config-only (name) - NEVER state/initial. Reconfiguration
    // must be unable to flip a user's enable choice; creation defaults to off.
    out.push({
      id: zoneEntityId('zone_enabled', p, z.slug),
      kind: 'helper',
      spec: { name: `${label} ${z.name} enabled` },
    });
    if (input.features.steering) {
      out.push({
        id: zoneEntityId('target_room_select', p, z.slug),
        kind: 'helper',
        // Options derive from the zone's configured room sensors (spec §6):
        // "Thermostat" = not steering; a room label = steer to that room.
        spec: { name: `${label} ${z.name} target room`, options: ['Thermostat', ...(z.rooms ?? []).map((r) => r.label)] },
      });
      out.push({
        id: zoneEntityId('sensor_schedule', p, z.slug),
        kind: 'schedule',
        spec: { name: `${label} ${z.name} sensor schedule` },
      });
      // Only zones with rooms get a room-control automation, so only they
      // need its memory and its hold.
      if (z.rooms?.length) {
        out.push({ id: zoneEntityId('room_state', p, z.slug), kind: 'helper', spec: { name: `${label} ${z.name} room state`, max: 255 } });
        out.push({ id: zoneEntityId('room_hold', p, z.slug), kind: 'helper', spec: { name: `${label} ${z.name} room hold`, max: 255 } });
      }
    }
    // Contract v2: one schedule per mode the zone is scheduled in (none for
    // `modes: []`). The seed is migrated from the zone's old season schedule
    // when there was one, else the default one-block day.
    for (const m of zoneModes(z)) {
      const seeded = input.seedWeeks?.[z.slug];
      const set = input.schedules[z.slug]?.[m];
      // No migrated week and no wizard set: the default seed (creation-only,
      // so it never moves a plan once the schedule exists).
      const week = seeded?.[m] ?? weeklySpec(set ?? defaultModeScheduleSet(m, input.units ?? 'F'));
      out.push({
        id: zoneScheduleId(p, z.slug, m),
        kind: 'schedule',
        spec: { name: `${label} ${z.name} ${MODE_LABELS[m]}` },
        meta: { week },
      });
      // Item 63: the off-peak HOLIDAY twin, only on installs with off-peak
      // configured. Seeded from the old season twin when there was one (a
      // Custom twin survives), else as a copy of the seed week (= "Weekday
      // rows"); the card re-syncs derived twins after Apply and on every Save.
      if (zoneHoliday) {
        out.push({
          id: zoneHolidayScheduleId(p, z.slug, m),
          kind: 'schedule',
          spec: { name: `${label} ${z.name} ${MODE_LABELS[m]} holiday` },
          meta: { week: seeded?.[`${m}_holiday`] ?? week },
        });
      }
    }
    if (zoneHoliday) {
      // Which rows this zone follows on an off-peak day (item 63). Options are
      // fixed (src/lib/holiday.ts); HA selects options[0] = "Weekday rows" at
      // creation, which is exactly today's behaviour - born as no change.
      out.push({
        id: zoneEntityId('holiday_source', p, z.slug),
        kind: 'helper',
        spec: { name: `${label} ${z.name} holiday source`, options: [...HOLIDAY_SOURCES] },
      });
    }
  }

  // Contract v2: the season select, its mode and its two day settings are no
  // longer desired; an existing install plans their Deletes (names kept in
  // naming.ts so they still parse).
  // `seed` is the default VALUE the executor sets once at creation via
  // input_number.set_value. It is deliberately NOT HA's `initial` config field:
  // a configured `initial` resets the helper's state on EVERY HA restart,
  // silently reverting user-tuned values (QA-R finding B1-5).
  for (const n of numberHelpers(input.units ?? 'F')) {
    out.push({
      id: globalEntityId(n.cls, p),
      kind: 'helper',
      spec: {
        name: `${label} ${n.cls.replace(/_/g, ' ')}`,
        min: n.min,
        max: n.max,
        step: n.step,
        ...(n.unit ? { unit: n.unit } : {}),
      },
      meta: { seed: n.initial },
    });
  }
  if (input.features.steering) {
    for (const n of steeringNumbers(input.units ?? 'F')) {
      out.push({
        id: globalEntityId(n.cls, p),
        kind: 'helper',
        spec: { name: `${label} ${n.cls.replace(/_/g, ' ')}`, min: n.min, max: n.max, step: n.step },
        meta: { seed: n.initial },
      });
    }
  }
  // Item 66: the running-detection tunables exist exactly when a zone has a
  // power sensor (the only template that reads them), so every other install
  // keeps its inventory byte-identical.
  if (input.zones.some((z) => z.power)) {
    for (const n of RUNNING_NUMBERS) {
      out.push({
        id: globalEntityId(n.cls, p),
        kind: 'helper',
        spec: { name: `${label} ${n.cls.replace(/_/g, ' ')}`, min: n.min, max: n.max, step: n.step, unit: n.unit },
        meta: { seed: n.initial },
      });
    }
  }
  // Off-peak (item 7): the pause helper exists ONLY when the feature is
  // configured, so unconfigured installs keep their exact inventory. It holds
  // an ISO INSTANT ("off-peak paused for this day") and seeds nothing -
  // unknown/empty never equals today, which means not paused.
  // 0.7.12: the comfort offset helper (`off_peak_offset`) is no longer
  // desired, and nothing reads an offset any more. On an install that still
  // has the helper the next Apply plans its Delete (managed and snapshot-
  // logged; the signature/pristine gate applies to automations only) - the
  // class stays in naming.ts so the registry reader still recognises it as
  // ours rather than orphaning it.
  const offPeak = resolveOffPeak(input.features);
  if (offPeak) {
    out.push({
      id: globalEntityId('off_peak_paused_on', p),
      kind: 'helper',
      spec: { name: `${label} off peak paused on`, max: 255 },
    });
  }
  // Contract v2: the next-block sensor is retired (its creation-only body read
  // the season select); an existing one plans its Delete.
  // Outdoor temperature chain feeding CDD learning (QA-R gap G1). The pair is
  // ALWAYS desired so an already-provisioned one is never planned for delete;
  // without a weather entity it is marked conditional (item 37): kept and
  // compared when present, but never planned as a Create the executor would
  // only skip - that mismatch left weather-less installs permanently short of
  // all-Unchanged.
  const outdoorConditional = input.weather_entity ? {} : { conditional: true };
  out.push({
    id: globalEntityId('outdoor_temp_sensor', p),
    kind: 'template_sensor',
    spec: { name: `${label} outdoor temp` },
    meta: { source: 'weather' },
    ...outdoorConditional,
  });
  out.push({
    id: globalEntityId('outdoor_daily_mean', p),
    kind: 'stats_sensor',
    spec: { name: `${label} outdoor daily mean` },
    meta: { model: 'statistics_mean' },
    ...outdoorConditional,
  });
  out.push({
    id: globalEntityId('theme', p),
    kind: 'helper',
    // Backlog 55: 255 so a 12-token custom theme (102 chars) can be saved.
    spec: { name: `${label} theme`, max: 255 },
  });

  // Signatures of the current-generation automation payloads. A live automation
  // whose embedded signature differs is stale (zones/seasons/generator changed)
  // and gets an Update; the executor then regenerates it only when its content
  // still matches its own signature (i.e. never hand-edited).
  const zoneRefs = input.zones.map((z) => ({ ...z, climate: z.climate ?? `climate.${z.slug}` }));
  const sigs = automationSignatures(
    p,
    zoneRefs,
    input.features.fan_guard,
    resolveEcoPreset(input.features),
    offPeak?.entity ?? null,
    input.features.steering,
    input.units ?? 'F',
  );
  const auto = (key: string, zoneName?: string): DesiredObject => {
    const uid = automationUniqueId(p, zoneName ? `${key}_${zoneName.toLowerCase()}` : key);
    return {
      id: `automation:${uid}`,
      kind: 'automation',
      spec: { alias: automationAlias(p, key, zoneName), sig: sigs[uid] ?? AUTOMATION_REVISION },
    };
  };
  out.push(auto('engine'));
  out.push(auto('watchdog'));
  out.push(auto('runtime_learning'));
  // season_recommender deferred to a post-v1 release: it needs per-season
  // forecast-threshold helpers that are not yet in the contract.
  if (input.features.anomaly_alerts) out.push(auto('runtime_alert'));
  if (input.features.fan_timer) {
    for (const z of input.zones) {
      const uid = automationUniqueId(p, `fan_timer_${z.slug}`);
      out.push({
        id: `automation:${uid}`,
        kind: 'automation',
        spec: { alias: automationAlias(p, 'fan_timer', z.name), sig: sigs[uid] ?? AUTOMATION_REVISION },
      });
    }
  }
  // Room control: one automation per zone with room sensors, desired exactly
  // when the feature is on - absent (never a phantom Create) everywhere else.
  if (input.features.steering) {
    for (const z of input.zones.filter((z) => z.rooms?.length)) {
      const uid = automationUniqueId(p, `room_${z.slug}`);
      out.push({
        id: `automation:${uid}`,
        kind: 'automation',
        spec: { alias: automationAlias(p, 'room_control', z.name), sig: sigs[uid] ?? AUTOMATION_REVISION },
      });
    }
  }

  // Guard against compound id collisions the reserved-slug check cannot see
  // (e.g. zones 'up'/'up_late' with seasons 'late_summer'/'summer' both
  // resolving to schedule.<p>_up_late_summer) - QA-R finding A2-8.
  const seen = new Set<string>();
  // Item 43 is MESSAGE-ONLY here, deliberately: this guard already refused
  // every actually-colliding config at v0.7.6 (the 0.7.7 QA sweep executed
  // that against a pinned worktree), and a reserved slug that produces no id
  // collision provisioned and converged before - refusing it would be the
  // breaking change R3 forbids (docs/config-compatibility.md). So a reserved
  // NAME is prevented at the editor for new configs, and here we only make
  // the collision message actionable when a season key sits on a reserved
  // class suffix (e.g. key `sensor_schedule` colliding with the steering
  // daypart schedule) - the generic message sent users hunting zone names.
  const reservedSeason = input.seasons.find((s) => RESERVED_SLUGS.has(String(s?.key)));
  for (const o of out) {
    if (seen.has(o.id)) {
      if (reservedSeason && o.id.endsWith(`_${String(reservedSeason.key)}`)) {
        const k = String(reservedSeason.key);
        const label = typeof reservedSeason.name === 'string' && reservedSeason.name ? reservedSeason.name : k;
        throw new Error(
          `Season "${label}" uses the key "${k}", which is reserved for the card's own objects - ` +
            `"${o.id}" is also one of the card's "${k}" entities. Give the season a different ` +
            `\`key\` (the display name can stay as it is).`,
        );
      }
      throw new Error(
        `Naming collision: two configured objects both resolve to "${o.id}". Rename the conflicting zone or season.`,
      );
    }
    seen.add(o.id);
  }
  assertCreatableIds(out, input);
  return out;
}

/** Deep-equal on JSON-serializable specs (key order independent). */
export function specEqual(a: Record<string, unknown>, b: Record<string, unknown>): boolean {
  return canonicalString(a) === canonicalString(b);
}

export function plan(desired: DesiredObject[], existing: ExistingObject[]): Plan {
  const out: Plan = { create: [], adopt: [], update: [], delete: [], noop: [] };
  const byId = new Map(existing.map((e) => [e.id, e]));
  const desiredIds = new Set(desired.map((d) => d.id));
  // Nothing managed = nothing can be deleted (a first run, or labels that could not be read).
  const anyManaged = existing.some((e) => e.managed);

  for (const d of desired) {
    const e = byId.get(d.id);
    if (!e) {
      // Conditional objects (item 37) are keep-if-present only: absent means
      // nothing to do, never a Create the executor cannot honor. Present ones
      // fall through to the normal adopt/update/noop comparison below, and the
      // delete sweep still never touches them because they stay in desiredIds.
      if (d.conditional) continue;
      out.create.push({ op: 'create', id: d.id, kind: d.kind, spec: d.spec, ...(d.meta ? { meta: d.meta } : {}) });
    } else if (!e.managed) {
      out.adopt.push({ op: 'adopt', id: d.id, kind: d.kind, spec: d.spec });
      // An automation from an older release still reads objects this plan deletes:
      // labelling it is not enough. The executor rewrites it only when untouched.
      if (anyManaged && d.kind === 'automation' && e.spec.sig !== d.spec.sig) out.update.push({ op: 'update', id: d.id, kind: d.kind, spec: d.spec, from: e.spec });
    } else if (!specEqual(e.spec, d.spec)) {
      out.update.push({ op: 'update', id: d.id, kind: d.kind, spec: d.spec, from: e.spec });
    } else {
      out.noop.push({ op: 'noop', id: d.id, kind: d.kind });
    }
  }
  // Iterate the id-keyed map, not the raw list: a registry read that listed
  // one id twice would otherwise plan two deletes, and the second one aborts
  // the executor mid-run (0.7.7 refutation MED-1).
  for (const e of byId.values()) {
    if (e.managed && !desiredIds.has(e.id)) {
      if (e.foreignEntry) {
        out.noop.push({ op: 'noop', id: e.id, kind: e.kind, kept: 'foreign integration' });
      } else {
        out.delete.push({ op: 'delete', id: e.id, kind: e.kind });
      }
    }
  }
  return out;
}

export function actionable(p: Plan): PlanAction[] {
  return [...p.create, ...p.adopt, ...p.update, ...p.delete];
}

/**
 * The identity of a plan for the destructive flows' freshness gate: which ids
 * sit under which operation, order-independent. Apply and teardown re-plan
 * against the LIVE registry immediately before executing and refuse when this
 * differs from the previewed plan - an armed list minutes old is not consent.
 * Lifted out of the card (0.7.7 review, adversary HIGH-3) so the gate has a
 * unit test and a source scan instead of living untested inside two methods.
 */
export function planIdShape(p: Plan): string {
  return JSON.stringify([
    p.create.map((x) => x.id).sort(),
    p.adopt.map((x) => x.id).sort(),
    p.update.map((x) => x.id).sort(),
    p.delete.map((x) => x.id).sort(),
  ]);
}

/** Test/preview simulator: the registry state after executing a plan. */
export function applyPlan(p: Plan, existing: ExistingObject[]): ExistingObject[] {
  const byId = new Map(existing.map((e) => [e.id, { ...e }]));
  for (const a of p.create) byId.set(a.id, { id: a.id, kind: a.kind, spec: a.spec, managed: true });
  for (const a of p.adopt) {
    const e = byId.get(a.id);
    // Adopt only LABELS (matches the executor): the adopted object's own spec
    // is untouched, so a name that differs from the contract legitimately
    // shows as an Update on the next plan and converges on the second apply
    // (scan S13-conformance 5).
    if (e) e.managed = true;
  }
  for (const a of p.update) {
    const e = byId.get(a.id);
    if (e) e.spec = a.spec;
  }
  for (const a of p.delete) byId.delete(a.id);
  return [...byId.values()];
}

/**
 * Seasons assumed when a config omits `seasons:` entirely.
 *
 * Frozen, and every consumer goes through `defaultSeasons()` for its own copy.
 * The code this replaced built a fresh literal per call, so handing out a shared
 * array would have been a new hazard: one in-place sort anywhere - or a test
 * mutating the export - would corrupt every card instance on the page at once.
 * `src/editor.ts` already copies defensively for the same reason.
 */
const DEFAULT_SEASONS_FROZEN: readonly Readonly<ProvisionSeason>[] = Object.freeze([
  Object.freeze({ key: 'summer', name: 'Summer', default_mode: 'cool' as const }),
  Object.freeze({ key: 'winter', name: 'Winter', default_mode: 'heat_cool' as const }),
]);

/** A fresh, independently mutable copy of the default seasons. */
export function defaultSeasons(): ProvisionSeason[] {
  return DEFAULT_SEASONS_FROZEN.map((s) => ({ ...s }));
}

/**
 * Card config -> ProvisionInput. THE single mapping (docs/config-compatibility.md),
 * pure and Lit-free so the engine harness can drive its variant matrix from real
 * configs rather than from a hand-built ProvisionInput that could drift from what
 * the card actually passes.
 *
 * `schedules` is supplied by the caller because the card seeds placeholder weeks
 * from default-schedules.ts, which is a card concern, not a differ one.
 *
 * Note `fan_timer`: an ABSENT list means the feature is ON (the card's historical
 * default of three presets), while an explicitly EMPTY list means off. That
 * distinction is documented in the README and is easy to invert by accident, so
 * it is pinned by tests rather than left to the reader.
 */
export function provisionInputFromConfig(
  config: {
    prefix?: string;
    /** Item 51: 'F' | 'C'; absent = 'F' here (the card injects the HA unit system before calling). */
    units?: unknown;
    zones: Array<{
      entity: string;
      name: string;
      room_sensors?: unknown;
      power_entity?: string;
      guard_entity?: string;
      running?: unknown;
      modes?: unknown;
    }>;
    seasons?: ProvisionSeason[];
    weather_entity?: string;
    features?: {
      fan_timer?: number[];
      anomaly_alerts?: boolean;
      fan_guard?: string;
      eco_preset?: string | false;
      off_peak_entity?: string;
      steering?: boolean;
      run_trend_minutes?: number;
    };
  },
  schedules: ProvisionInput['schedules'],
  slug: (name: string) => string,
): ProvisionInput {
  const steering = config.features?.steering === true;
  return {
    prefix: config.prefix ?? 'climate',
    units: config.units === 'C' ? 'C' : 'F',
    zones: config.zones.map((z) => {
      const power = typeof z.power_entity === 'string' && z.power_entity.trim() ? z.power_entity.trim() : undefined;
      const running = power ? runningOverrides(z.running) : null;
      return {
        slug: slug(z.name),
        name: z.name,
        climate: z.entity,
        // Rooms feed ONLY steering; built exactly when the feature is on so a
        // non-steering config is byte-identical to one that never had sensors.
        ...(steering ? { rooms: steeringRooms(z.room_sensors) } : {}),
        ...(power ? { power } : {}),
        // Item 66: overrides only matter WITH a power sensor; junk is dropped.
        ...(running ? { running } : {}),
        // Item 44: quotes stripped like every entity id that lands in Jinja.
        ...(typeof z.guard_entity === 'string' && z.guard_entity.replace(/['"\\]/g, '').trim()
          ? { guard: z.guard_entity.replace(/['"\\]/g, '').trim() }
          : {}),
        // Contract v2: absent = all three modes; `[]` = no schedules for this zone.
        ...(z.modes === undefined ? {} : { modes: zoneModesFromConfig(z.name, z.modes) }),
      };
    }),
    seasons: config.seasons ?? defaultSeasons(),
    schedules,
    features: {
      fan_timer: (config.features?.fan_timer?.length ?? 3) > 0,
      anomaly_alerts: config.features?.anomaly_alerts ?? true,
      steering,
      fan_guard: config.features?.fan_guard,
      eco_preset: config.features?.eco_preset,
      off_peak_entity: config.features?.off_peak_entity,
      ...(resolveTrendMinutes(config.features?.run_trend_minutes) !== null
        ? { run_trend_minutes: resolveTrendMinutes(config.features?.run_trend_minutes)! }
        : {}),
    },
    weather_entity: config.weather_entity,
  };
}

/**
 * Contract v2: a zone's `modes:` list. Only heat, cool and heat_cool have a
 * schedule (the engine never writes the mode, so `auto`, `dry` or `fan_only`
 * would be a schedule nothing reads). Refused loudly rather than dropped: a
 * silently ignored mode is a zone that silently never runs.
 */
export function zoneModesFromConfig(zoneName: string, raw: unknown): ScheduleMode[] {
  if (!Array.isArray(raw) || raw.some((m) => !(MODE_KEYS as readonly unknown[]).includes(m))) {
    throw new Error(
      `Zone "${zoneName}": modes must be a list of heat, cool and heat_cool (or [] for no schedules); got ${JSON.stringify(raw)}.`,
    );
  }
  return MODE_KEYS.filter((m) => raw.includes(m));
}

/**
 * Item 66: the finite, non-negative subset of a zone's running overrides, or
 * null when nothing usable is set. Zero is allowed (trend_rate 0 = the old
 * behaviour); blanks, junk and negatives are dropped.
 */
export function runningOverrides(raw: unknown): { power_w?: number; delta_deg?: number; trend_rate?: number } | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  const out: { power_w?: number; delta_deg?: number; trend_rate?: number } = {};
  for (const k of ['power_w', 'delta_deg', 'trend_rate'] as const) {
    const v = r[k];
    if (v === undefined || v === null || v === '') continue;
    const n = Number(v);
    if (Number.isFinite(n) && n >= 0) out[k] = n;
  }
  return Object.keys(out).length ? out : null;
}

/** Item 66: the trend window in whole minutes (1-240), or null for absent/junk = the default. */
export function resolveTrendMinutes(raw: unknown): number | null {
  const n = Number(raw);
  if (raw === undefined || raw === null || raw === '' || !Number.isFinite(n)) return null;
  return Math.round(Math.min(240, Math.max(1, n)));
}

export const DEFAULT_TREND_MINUTES = 15;
