// Naming contract (CONTRACT.md §4-§7b): pure functions, no Lit/hass imports.
// Every provisioned object's entity_id is generated AND parsed here - nothing else
// in the codebase may hand-assemble an id.

export type ZoneClass =
  | 'fan_timer'
  | 'room_override_timer'
  | 'running_sensor'
  | 'runtime_today'
  | 'runtime_mirror'
  | 'expected_runtime'
  | 'runtime_expected'
  | 'runtime_model'
  | 'target_room_select'
  | 'steer_target'
  | 'sensor_schedule'
  | 'room_state'
  | 'room_hold'
  | 'applied_block_marker'
  | 'zone_enabled'
  | 'k_factor'
  | 'holiday_source'
  | 'room_temp'
  | 'room_trend';

export type GlobalClass =
  | 'season_select'
  | 'season_mode'
  | 'season_confirm_days'
  | 'season_dwell_days'
  | 'dev_green_max'
  | 'dev_amber_max'
  | 'runtime_alert_margin'
  | 'runtime_alert_days'
  | 'runtime_learn_days'
  | 'cdd_base'
  | 'override_minutes'
  | 'steer_min_setpoint'
  | 'steer_max_setpoint'
  | 'steer_max_offset'
  | 'off_peak_offset'
  | 'off_peak_paused_on'
  | 'run_power_w'
  | 'run_delta_deg'
  | 'run_trend_rate'
  | 'next_block_sensor'
  | 'outdoor_temp_sensor'
  | 'outdoor_daily_mean'
  | 'theme';

export type ObjectClass = ZoneClass | GlobalClass | 'zone_schedule' | 'zone_holiday_schedule';

export interface ParsedId {
  cls: ObjectClass;
  zone?: string;
  season?: string;
}

const ZONE_CLASS_DEFS: Record<ZoneClass, { domain: string; suffix: string }> = {
  fan_timer: { domain: 'timer', suffix: 'fan' },
  room_override_timer: { domain: 'timer', suffix: 'room_override' },
  running_sensor: { domain: 'binary_sensor', suffix: 'running' },
  runtime_today: { domain: 'sensor', suffix: 'runtime_today' },
  runtime_mirror: { domain: 'sensor', suffix: 'runtime_mirror' },
  // Retired by the runtime anomaly engine v2 (no longer desired); kept so the
  // registry reader still recognises it on older installs and Apply plans its Delete.
  expected_runtime: { domain: 'sensor', suffix: 'expected_runtime' },
  // Engine v2: the zone's runtime model (JSON blob, input_text) and the
  // expectation it predicts for today.
  runtime_expected: { domain: 'sensor', suffix: 'runtime_expected' },
  runtime_model: { domain: 'input_text', suffix: 'runtime_model' },
  target_room_select: { domain: 'input_select', suffix: 'target_room' },
  steer_target: { domain: 'input_number', suffix: 'steer_target' },
  sensor_schedule: { domain: 'schedule', suffix: 'sensor_schedule' },
  // Room control (zones with room sensors): what the automation remembers,
  // and the card's +/- hold.
  room_state: { domain: 'input_text', suffix: 'room_state' },
  room_hold: { domain: 'input_text', suffix: 'room_hold' },
  applied_block_marker: { domain: 'input_text', suffix: 'applied_block' },
  zone_enabled: { domain: 'input_boolean', suffix: 'enabled' },
  // Retired by engine v2 (see expected_runtime).
  k_factor: { domain: 'input_number', suffix: 'k' },
  // Item 63: which rows an off-peak holiday follows, per zone (options in
  // src/lib/holiday.ts). Provisioned only with features.off_peak_entity.
  holiday_source: { domain: 'input_select', suffix: 'holiday_source' },
  // Item 66 (power zones only): a template sensor mirroring the thermostat's
  // current temperature (HA's helper flows accept sensor sources, not a
  // climate attribute) and a `statistics` helper reporting its CHANGE over
  // the trend window - the running sensor's delta branch requires the room
  // to be moving the right way.
  room_temp: { domain: 'sensor', suffix: 'room_temp' },
  room_trend: { domain: 'sensor', suffix: 'room_trend' },
};

const GLOBAL_CLASS_DEFS: Record<GlobalClass, { domain: string; suffix: string }> = {
  season_select: { domain: 'input_select', suffix: 'season' },
  season_mode: { domain: 'input_select', suffix: 'season_mode' },
  season_confirm_days: { domain: 'input_number', suffix: 'season_confirm_days' },
  season_dwell_days: { domain: 'input_number', suffix: 'season_dwell_days' },
  dev_green_max: { domain: 'input_number', suffix: 'dev_green_max' },
  dev_amber_max: { domain: 'input_number', suffix: 'dev_amber_max' },
  runtime_alert_margin: { domain: 'input_number', suffix: 'runtime_alert_margin' },
  runtime_alert_days: { domain: 'input_number', suffix: 'runtime_alert_days' },
  runtime_learn_days: { domain: 'input_number', suffix: 'runtime_learn_days' },
  // Retired by engine v2: the fit learns its own baseline, no degree-day base.
  cdd_base: { domain: 'input_number', suffix: 'cdd_base' },
  override_minutes: { domain: 'input_number', suffix: 'override_minutes' },
  steer_min_setpoint: { domain: 'input_number', suffix: 'steer_min_setpoint' },
  steer_max_setpoint: { domain: 'input_number', suffix: 'steer_max_setpoint' },
  steer_max_offset: { domain: 'input_number', suffix: 'steer_max_offset' },
  // Retired in 0.7.12 (no longer desired); kept so the registry reader still
  // recognises the helper on older installs and Apply plans its Delete.
  off_peak_offset: { domain: 'input_number', suffix: 'off_peak_offset' },
  off_peak_paused_on: { domain: 'input_text', suffix: 'off_peak_paused_on' },
  // Item 66: running-detection tunables (power zones only). W, degrees, °/h.
  run_power_w: { domain: 'input_number', suffix: 'run_power_w' },
  run_delta_deg: { domain: 'input_number', suffix: 'run_delta_deg' },
  run_trend_rate: { domain: 'input_number', suffix: 'run_trend_rate' },
  next_block_sensor: { domain: 'sensor', suffix: 'next_block' },
  outdoor_temp_sensor: { domain: 'sensor', suffix: 'outdoor_temp' },
  outdoor_daily_mean: { domain: 'sensor', suffix: 'outdoor_daily_mean' },
  theme: { domain: 'input_text', suffix: 'theme' },
};

// Suffixes that may never be used as a season key or collide with a zone-class
// suffix; the wizard validates user-chosen zone/season names against these.
export const RESERVED_SLUGS: ReadonlySet<string> = new Set([
  ...Object.values(ZONE_CLASS_DEFS).map((d) => d.suffix),
  ...Object.values(GLOBAL_CLASS_DEFS).map((d) => d.suffix),
]);

export function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');
}

export function zoneEntityId(cls: ZoneClass, prefix: string, zone: string): string {
  const def = ZONE_CLASS_DEFS[cls];
  return `${def.domain}.${prefix}_${zone}_${def.suffix}`;
}

export function zoneScheduleId(prefix: string, zone: string, season: string): string {
  return `schedule.${prefix}_${zone}_${season}`;
}

/**
 * Contract v2: the thermostat modes a zone can have a schedule for. The key is
 * the id tail (`schedule.<prefix>_<zone>_<mode>`) and equals the climate
 * entity's state in that mode, so the live mode names its schedule.
 */
export const MODE_KEYS = ['heat', 'cool', 'heat_cool'] as const;
export type ScheduleMode = (typeof MODE_KEYS)[number];

/** Display names; each slugs to its key, so the schedule id follows from the name. */
export const MODE_LABELS: Record<ScheduleMode, string> = { heat: 'Heat', cool: 'Cool', heat_cool: 'Heat Cool' };

/** The modes a zone is scheduled in (absent = all), in MODE_KEYS order. */
export function zoneModes(z: { modes?: readonly string[] }): ScheduleMode[] {
  return MODE_KEYS.filter((m) => !z.modes || z.modes.includes(m));
}

/** Suffix that turns a zone x season schedule id into its holiday twin (item 63). */
export const HOLIDAY_SUFFIX = '_holiday';

/**
 * The off-peak holiday schedule for a zone x season (item 63): the rows the
 * engine reads instead of the season schedule on an off-peak day when the
 * zone's holiday_source is not the default. Card-synced mirror or Custom.
 */
export function zoneHolidayScheduleId(prefix: string, zone: string, season: string): string {
  return `${zoneScheduleId(prefix, zone, season)}${HOLIDAY_SUFFIX}`;
}

/**
 * Which season key the schedule drawer should look under, given the display
 * name the season selector is currently holding.
 *
 * The selector's options are season NAMES; every provisioned schedule id
 * carries the season KEY. Resolving one to the other has to reproduce what the
 * id template did, and the template embeds `String(key)` - so a season with a
 * missing key provisioned `..._undefined` and one with a null key provisioned
 * `..._null`. Those installs are ones this card deliberately keeps provisioning
 * (round 3, option c), so their schedule row has to find them.
 *
 * Measured before this existed: a single keyless season named "Summer"
 * provisioned `schedule.<prefix>_<zone>_undefined` while the card looked for
 * `..._summer`, leaving the row permanently dead on an install that otherwise
 * converges to all-Unchanged.
 *
 * The name-slug fallback is kept for the case it was actually written for: a
 * selector holding a name that matches no configured season.
 */
export function resolveSeasonKey(
  seasons: ReadonlyArray<{ name?: unknown; key?: unknown }> | undefined,
  selectState: string,
): string {
  const match = seasons?.find((s) => s?.name === selectState);
  return match ? String(match.key) : slugify(selectState);
}

export function globalEntityId(cls: GlobalClass, prefix: string): string {
  const def = GLOBAL_CLASS_DEFS[cls];
  return `${def.domain}.${prefix}_${def.suffix}`;
}

export function automationUniqueId(prefix: string, key: string): string {
  return `${prefix}_mzcs_${key}`;
}

/**
 * entity_id HA derives for a generated automation, from its alias. Callers must
 * use this rather than assembling the id: a hand-built id silently diverges
 * from the aliases the executor labels and the card watches (live QA).
 */
export function automationEntityId(prefix: string, key: string, zoneName?: string): string {
  const slug = automationAlias(prefix, key, zoneName)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');
  return `automation.${slug}`;
}

/**
 * Aliases are PREFIX-SCOPED: a second card instance (different prefix) on the
 * same HA must not collide friendly names, and the watchdog derives its target
 * engine entity_id from the alias - an unscoped alias would make every
 * instance's watchdog watch the first instance's engine. For the default
 * prefix 'climate' the output matches the historical 'Climate: ...' aliases.
 */
export function automationAlias(prefix: string, key: string, zoneName?: string): string {
  const label = prefix.charAt(0).toUpperCase() + prefix.slice(1);
  const names: Record<string, string> = {
    engine: `${label}: schedule engine`,
    fan_timer: `${label}: ${zoneName ?? '?'} fan timer finished`,
    season_recommender: `${label}: season recommender`,
    runtime_alert: `${label}: runtime anomaly alert`,
    runtime_learning: `${label}: runtime learning`,
    watchdog: `${label}: engine watchdog`,
    room_control: `${label}: ${zoneName ?? '?'} room control`,
  };
  return names[key] ?? `${label}: ${key}`;
}

// Hoisted once: parseEntityId runs per entity across full hass.states scans
// (~3,400 entities live), and per-call Object.entries allocation adds up.
const GLOBAL_CLASS_ENTRIES = Object.entries(GLOBAL_CLASS_DEFS) as Array<
  [GlobalClass, { domain: string; suffix: string }]
>;
const ZONE_CLASS_ENTRIES = Object.entries(ZONE_CLASS_DEFS) as Array<
  [ZoneClass, { domain: string; suffix: string }]
>;

/**
 * Parse an entity_id back to its object class. Requires the configured zone slugs
 * and season keys, since zone slugs may contain underscores. Returns null for
 * anything that is not an MZCS-provisioned id under this prefix.
 */
export function parseEntityId(
  entityId: string,
  prefix: string,
  zones: string[],
  seasons: string[],
): ParsedId | null {
  const dot = entityId.indexOf('.');
  if (dot < 0) return null;
  const domain = entityId.slice(0, dot);
  const object = entityId.slice(dot + 1);
  if (object !== prefix && !object.startsWith(`${prefix}_`)) return null;
  const rest = object.slice(prefix.length + 1);

  for (const [cls, def] of GLOBAL_CLASS_ENTRIES) {
    if (domain === def.domain && rest === def.suffix) return { cls };
  }

  // Zone-scoped: match longest zone slug first, so a zone whose slug prefixes
  // another ("office" vs "office_annex") cannot swallow the longer one's ids.
  const sortedZones = [...zones].sort((a, b) => b.length - a.length);
  for (const zone of sortedZones) {
    if (rest !== zone && !rest.startsWith(`${zone}_`)) continue;
    const tail = rest.slice(zone.length + 1);
    for (const [cls, def] of ZONE_CLASS_ENTRIES) {
      if (domain === def.domain && tail === def.suffix) return { cls, zone };
    }
    if (domain === 'schedule' && seasons.includes(tail)) {
      return { cls: 'zone_schedule', zone, season: tail };
    }
    // Item 63: `<zone>_<season>_holiday`. Checked AFTER the plain season match
    // so a season literally keyed `x_holiday` beside a season `x` is still the
    // collision buildDesired refuses, never a silent reclassification.
    if (domain === 'schedule' && tail.endsWith(HOLIDAY_SUFFIX)) {
      const season = tail.slice(0, -HOLIDAY_SUFFIX.length);
      if (seasons.includes(season)) return { cls: 'zone_holiday_schedule', zone, season };
    }
  }
  return null;
}

/**
 * Whether a season key is already baked into ANY schedule entity under this
 * prefix (`schedule.<prefix>_<anything>_<key>`), so the editor must freeze it.
 *
 * Probing with the CURRENT config's zone names missed after a zone rename:
 * on a single-zone install the rename made every probe miss, the key
 * unfroze, a season rename re-derived it, and the next dry-run planned the
 * real season schedules for deletion (backlog 49). Matching on the suffix
 * alone over-freezes at worst (`_summer` also matches `_late_summer`) - the
 * safe direction: a frozen key can never delete anything.
 */
export function seasonKeyProvisioned(stateIds: Iterable<string>, prefix: string, key: string): boolean {
  if (!key) return false;
  const head = `schedule.${prefix}_`;
  const tail = `_${key}`;
  for (const id of stateIds) {
    if (id.startsWith(head) && id.endsWith(tail) && id.length > head.length + tail.length) return true;
  }
  return false;
}

/**
 * beta.8: whether Apply has set this zone up: its switch, its marker or any mode
 * schedule (or holiday twin) exists. Several ids, so one deleted helper does not
 * hide a zone whose schedules are still there.
 */
export function zoneIsSetUp(stateIds: Iterable<string>, prefix: string, slug: string): boolean {
  if (!slug) return false;
  const ids = new Set(stateIds);
  return (
    ids.has(zoneEntityId('zone_enabled', prefix, slug)) ||
    ids.has(zoneEntityId('applied_block_marker', prefix, slug)) ||
    MODE_KEYS.some((m) => ids.has(zoneScheduleId(prefix, slug, m)) || ids.has(zoneHolidayScheduleId(prefix, slug, m)))
  );
}
