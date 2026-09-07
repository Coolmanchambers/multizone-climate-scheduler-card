// The ONLY module allowed to interpret HA entity shapes (CONTRACT / plan risk #1).
import type { HassLike } from './ha-types';
import { DEFAULT_STALE_HOURS } from './types';

export interface ClimateSummary {
  available: boolean;
  mode: string; // hvac state: cool/heat/heat_cool/off
  action: string; // hvac_action: cooling/heating/idle/off
  setpoint: number | null; // single-target modes
  targetLow: number | null;
  targetHigh: number | null;
  inside: number | null;
  humidity: number | null;
}

export function climateSummary(hass: HassLike, entityId: string): ClimateSummary {
  const e = hass.states[entityId];
  if (!e || e.state === 'unavailable' || e.state === 'unknown') {
    return {
      available: false,
      mode: 'unavailable',
      action: '',
      setpoint: null,
      targetLow: null,
      targetHigh: null,
      inside: null,
      humidity: null,
    };
  }
  const a = e.attributes;
  const num = (v: unknown): number | null => (typeof v === 'number' ? v : null);
  return {
    available: true,
    mode: e.state,
    action: typeof a.hvac_action === 'string' ? a.hvac_action : '',
    setpoint: num(a.temperature),
    targetLow: num(a.target_temp_low),
    targetHigh: num(a.target_temp_high),
    inside: num(a.current_temperature),
    humidity: num(a.current_humidity),
  };
}

/**
 * Item 66: why a power zone's running sensor is on, and whether its power
 * feed has gone quiet. Mirrors the provisioned template's three branches with
 * the same helper reads (or the zone's overrides) so the card can say WHICH
 * one holds the sensor on; `stale` is the minutes since the power entity last
 * reported when that is longer than the trend window while the thermostat is
 * not off - the feed that stalls for hours on some clouds. Reads only; a
 * missing entity yields null / no reason.
 */
export interface RunningExplain {
  reason: 'power' | 'cooling' | 'heating' | 'hvac_action' | null;
  /** watts read from the power entity (scaled from kW), when readable */
  watts: number | null;
  /** minutes since the power entity last reported, when past the window */
  staleMinutes: number | null;
}

export function runningExplain(
  hass: HassLike,
  opts: {
    running: string;
    climate: string;
    power?: string;
    /** the statistics CHANGE sensor over the trend window (degrees) */
    trend?: string;
    thresholds: { powerW: number; deltaDeg: number; trendRate: number };
    windowMinutes: number;
    /** the window the trend sensor was created with (converts change to °/h); defaults to windowMinutes */
    windowMinutesForRate?: number;
    nowMs?: number;
  },
): RunningExplain {
  const now = opts.nowMs ?? Date.now();
  const on = hass.states[opts.running]?.state === 'on';
  const climate = hass.states[opts.climate];
  const pw = opts.power ? hass.states[opts.power] : undefined;
  let watts: number | null = null;
  if (pw) {
    const n = Number(pw.state);
    if (Number.isFinite(n)) watts = /^kw$/i.test(String(pw.attributes.unit_of_measurement ?? '').trim()) ? n * 1000 : n;
  }
  let staleMinutes: number | null = null;
  if (pw && climate && climate.state !== 'off' && climate.state !== 'unavailable') {
    const t = Date.parse(String(pw.last_reported ?? pw.last_updated ?? ''));
    if (Number.isFinite(t)) {
      const mins = (now - t) / 60_000;
      if (mins > opts.windowMinutes) staleMinutes = Math.floor(mins);
    }
  }
  if (!on || !climate) return { reason: null, watts, staleMinutes };
  if (!opts.power) return { reason: 'hvac_action', watts, staleMinutes };
  if (watts !== null && watts > opts.thresholds.powerW) return { reason: 'power', watts, staleMinutes };
  const cur = Number(climate.attributes.current_temperature);
  const set = Number(climate.attributes.temperature);
  // The trend sensor's state is the change in degrees over its window;
  // the rate is that per hour (a missing sensor reads 0 = not moving).
  const change = opts.trend ? Number(hass.states[opts.trend]?.state) : NaN;
  const rate = (Number.isFinite(change) ? change : 0) * (60 / (opts.windowMinutesForRate ?? opts.windowMinutes));
  if (climate.state === 'cool' && Number.isFinite(cur) && Number.isFinite(set) && cur - set >= opts.thresholds.deltaDeg && rate <= -opts.thresholds.trendRate) {
    return { reason: 'cooling', watts, staleMinutes };
  }
  if (climate.state === 'heat' && Number.isFinite(cur) && Number.isFinite(set) && set - cur >= opts.thresholds.deltaDeg && rate >= opts.thresholds.trendRate) {
    return { reason: 'heating', watts, staleMinutes };
  }
  // On, but no branch we can see holds it (a template older than item 66, or
  // a reading changed between the sensor's update and ours).
  return { reason: null, watts, staleMinutes };
}

export function fanTimerActive(hass: HassLike, timerEntityId: string): boolean {
  return hass.states[timerEntityId]?.state === 'active';
}

export function entityExists(hass: HassLike, entityId: string): boolean {
  return hass.states[entityId] !== undefined;
}

export function hvacModes(hass: HassLike, entityId: string): string[] {
  const m = hass.states[entityId]?.attributes.hvac_modes;
  return Array.isArray(m) ? m.filter((x): x is string => typeof x === 'string') : [];
}

export function ecoSupported(hass: HassLike, entityId: string, preset = 'eco'): boolean {
  const p = hass.states[entityId]?.attributes.preset_modes;
  return Array.isArray(p) && p.includes(preset);
}

export function ecoActive(hass: HassLike, entityId: string, preset = 'eco'): boolean {
  return hass.states[entityId]?.attributes.preset_mode === preset;
}

export function numberHelperValue(hass: HassLike, entityId: string): number | null {
  const e = hass.states[entityId];
  if (!e) return null;
  const v = Number(e.state);
  return Number.isFinite(v) ? v : null;
}

export interface RoomReading {
  entityId: string;
  name: string;
  temp: number | null;
  /** sensor has not reported recently - show the reading as untrustworthy */
  stale?: boolean;
  /**
   * ms since the device last actually spoke - present ONLY when a `last_seen`
   * companion is configured and usable (item 36). `last_reported` is never
   * surfaced here: it is trustworthy enough to WITHHOLD a reading, not to
   * ASSERT a time (a restart replays retained MQTT and refreshes it for a
   * dead device). A gate that fails to flag is a lesser sin than a label
   * that lies.
   */
  ageMs?: number;
}

/**
 * A room sensor that has not reported for this long is treated as stale. Room
 * sensors normally report every few minutes; a frozen one keeps publishing its
 * last value, so the card would otherwise show a confident, wrong number (seen
 * live: a Zigbee sensor pinned at one value for 17 hours).
 *
 * Staleness is measured from `last_reported`, which advances on every report
 * even when the value is unchanged. `last_updated` only moves when the value
 * changes, so using it would flag a healthy but steady sensor as stale. Cores
 * without `last_reported` fall back to `last_updated` - a heuristic that can
 * over-report staleness on coarse sensors, so it is only used when the better
 * field is missing.
 */
export const ROOM_STALE_MS = DEFAULT_STALE_HOURS * 60 * 60 * 1000;

/**
 * A server-side "now" for staleness: the newest report timestamp across the
 * given entities. Comparing HA timestamps against the BROWSER clock would let a
 * drifted wall tablet mark every sensor stale (or hide a dead one); comparing
 * them against HA's own freshest report is drift-immune. Falls back to the
 * browser clock when nothing carries a timestamp.
 */
export function reportReference(hass: HassLike, entityIds: string[]): number {
  let newest = 0;
  for (const id of entityIds) {
    const e = hass.states[id];
    const raw = e?.last_reported ?? e?.last_updated;
    const t = raw ? Date.parse(raw) : NaN;
    if (Number.isFinite(t) && t > newest) newest = t;
  }
  return newest > 0 ? newest : Date.now();
}

export interface RoomReadingOptions {
  /** stale threshold override, ms (item 12); defaults to ROOM_STALE_MS */
  staleMs?: number;
  /**
   * timestamp companion entity (item 36). When usable it is ADDITIONAL
   * evidence for the stale gate, not a substitute: a stale companion marks the
   * row stale even when a restart's retained-MQTT replay refreshed
   * `last_reported` (the blind spot this closes), and a stale `last_reported`
   * still marks it stale even when the companion is fresh - the radio link
   * being alive does not prove the temperature feed is (QA finding, 2026-08-30:
   * a renamed topic or disabled entity freezes the value while the device keeps
   * answering). Missing/unavailable/unparseable falls back silently.
   */
  lastSeenEntity?: string;
}

/**
 * Only an ISO-8601 timestamp WITH an explicit offset is trusted from a
 * companion. `Date.parse` is far too permissive for a safety gate: "45" parses
 * as the year 2045, "72.5" as May 1972, and an offset-less string parses in
 * the BROWSER's timezone - the exact drift-dependence `reportReference` exists
 * to remove. Real HA timestamp entities always carry the offset; anything else
 * degrades silently (item 36 rule 6). QA-confirmed 3x, 2026-08-30.
 */
const ISO_WITH_OFFSET = /^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}(:\d{2}(\.\d+)?)?([Zz]|[+-]\d{2}:?\d{2})$/;

/**
 * A companion claiming to have reported further than this into the future is a
 * broken source (wrong clock, wrong entity), not a fresh device: fall back
 * rather than clamp it into a permanent "now" label. Small skews inside the
 * slack still clamp to 0 - a device can legitimately outrun the reference by
 * one report.
 */
const FUTURE_SLACK_MS = 5 * 60 * 1000;

export function roomReading(
  hass: HassLike,
  entityId: string,
  now = Date.now(),
  opts?: RoomReadingOptions,
): RoomReading {
  const e = hass.states[entityId];
  const name =
    typeof e?.attributes.friendly_name === 'string'
      ? e.attributes.friendly_name.replace(/ (Temperature|temperature)$/, '')
      : entityId.split('.')[1] ?? entityId;
  const v = e ? Number(e.state) : NaN;
  const staleMs = opts?.staleMs ?? ROOM_STALE_MS;
  const companion = opts?.lastSeenEntity ? hass.states[opts.lastSeenEntity] : undefined;
  // Shape-validated BEFORE parsing (see ISO_WITH_OFFSET above): every unusable
  // companion shape lands in the same silent fallback (item 36 rule 6).
  const rawCompanionTs =
    companion?.state && ISO_WITH_OFFSET.test(companion.state) ? Date.parse(companion.state) : NaN;
  const companionTs =
    Number.isFinite(rawCompanionTs) && rawCompanionTs - now <= FUTURE_SLACK_MS
      ? rawCompanionTs
      : NaN;
  let ageMs: number | undefined;
  if (Number.isFinite(companionTs)) {
    // Clamped: the companion's own report can outrun the server-now reference
    // by a beat; "just now" is truthful, a negative age is nonsense.
    ageMs = Math.max(0, now - companionTs);
  }
  const reported = e?.last_reported ?? e?.last_updated;
  const reportedTs = reported ? Date.parse(reported) : NaN;
  // A future timestamp means clock disagreement, never staleness. The two
  // sources are OR'd, never substituted - see RoomReadingOptions.
  const stale =
    (Number.isFinite(companionTs) && now - companionTs > staleMs) ||
    (Number.isFinite(reportedTs) && now - reportedTs > staleMs);
  return {
    entityId,
    name,
    temp: Number.isFinite(v) ? v : null,
    stale,
    ...(ageMs !== undefined ? { ageMs } : {}),
  };
}

export function setHvacMode(hass: HassLike, entityId: string, mode: string): Promise<unknown> {
  return hass.callService('climate', 'set_hvac_mode', { entity_id: entityId, hvac_mode: mode });
}

export function setEco(hass: HassLike, entityId: string, on: boolean, preset = 'eco'): Promise<unknown> {
  return hass.callService('climate', 'set_preset_mode', {
    entity_id: entityId,
    preset_mode: on ? preset : 'none',
  });
}

export function supportsFanOn(hass: HassLike, climateEntityId: string): boolean {
  const m = hass.states[climateEntityId]?.attributes.fan_modes;
  return Array.isArray(m) && m.includes('on');
}

/** Turn the fan on (when the unit supports plain on/off) and start the timer. */
export async function startFanTimer(
  hass: HassLike,
  climateEntityId: string,
  timerEntityId: string,
  minutes: number,
): Promise<void> {
  if (supportsFanOn(hass, climateEntityId)) {
    await hass.callService('climate', 'set_fan_mode', {
      entity_id: climateEntityId,
      fan_mode: 'on',
    });
  }
  const mm = String(minutes % 60).padStart(2, '0');
  const hh = String(Math.floor(minutes / 60)).padStart(2, '0');
  await hass.callService('timer', 'start', {
    entity_id: timerEntityId,
    duration: `${hh}:${mm}:00`,
  });
}

/**
 * Clamp a target setpoint to the entity's min/max ONLY when those bounds are
 * plausible for the current setpoint's unit. Real-world quirk this guards:
 * SmartThings mini-splits report min_temp/max_temp in Celsius (7/35) while
 * temperatures are Fahrenheit - naive clamping would slam 78°F down to 35.
 */
export function clampSetpoint(
  target: number,
  current: number | null,
  min: unknown,
  max: unknown,
): number {
  const lo = typeof min === 'number' ? min : null;
  const hi = typeof max === 'number' ? max : null;
  const boundsPlausible =
    lo != null && hi != null && lo < hi && current != null && current >= lo && current <= hi;
  if (!boundsPlausible) return target;
  return Math.min(hi, Math.max(lo, target));
}

export interface ScheduleConfig {
  id: string;
  name?: string;
  week: Record<string, unknown>;
}

const DAY_KEYS = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

export async function fetchScheduleConfig(
  hass: HassLike,
  scheduleEntityId: string,
): Promise<ScheduleConfig | null> {
  if (!hass.callWS) return null;
  const objectId = scheduleEntityId.split('.')[1];
  try {
    const items = (await hass.callWS({ type: 'schedule/list' })) as Array<
      Record<string, unknown>
    >;
    const item = items.find((i) => i.id === objectId);
    if (!item) return null;
    const week: Record<string, unknown> = {};
    for (const d of DAY_KEYS) if (item[d]) week[d] = item[d];
    return { id: String(item.id), name: typeof item.name === 'string' ? item.name : undefined, week };
  } catch {
    return null;
  }
}

export function updateScheduleWeek(
  hass: HassLike,
  scheduleEntityId: string,
  week: Record<string, unknown>,
  name: string,
): Promise<unknown> {
  if (!hass.callWS) return Promise.reject(new Error('callWS unavailable'));
  const objectId = scheduleEntityId.split('.')[1];
  // schedule/update validates `name` as required - omitting it 400s.
  const payload: Record<string, unknown> = {
    type: 'schedule/update',
    schedule_id: objectId,
    name,
  };
  for (const d of DAY_KEYS) payload[d] = (week as Record<string, unknown>)[d] ?? [];
  return hass.callWS(payload);
}

export function setNumberHelper(
  hass: HassLike,
  entityId: string,
  value: number,
): Promise<unknown> {
  return hass.callService('input_number', 'set_value', { entity_id: entityId, value });
}

export function selectOption(
  hass: HassLike,
  entityId: string,
  option: string,
): Promise<unknown> {
  return hass.callService('input_select', 'select_option', { entity_id: entityId, option });
}

/**
 * Enable/disable a zone's scheduling. On ENABLE the applied-block marker is
 * cleared so the engine re-asserts the current block at the next trigger -
 * without this, a stale marker matching the current block name would leave the
 * external app's setpoints in place indefinitely.
 */
export async function setZoneEnabled(
  hass: HassLike,
  enableEntityId: string,
  markerEntityId: string,
  on: boolean,
): Promise<void> {
  // Clear the marker BEFORE enabling - the engine triggers instantly on the
  // enable edge, and clearing afterwards races it (stale marker = skipped
  // resume until the next tick).
  if (on) {
    try {
      await hass.callService('input_text', 'set_value', { entity_id: markerEntityId, value: '' });
    } catch {
      // A missing marker (partial provisioning) must not block the toggle
      // (QA-R C1-8); with no marker the engine treats the block as unapplied
      // and re-asserts anyway.
    }
  }
  await hass.callService('input_boolean', on ? 'turn_on' : 'turn_off', {
    entity_id: enableEntityId,
  });
}

/**
 * A recorder read that either succeeded (possibly with nothing in it) or did
 * not happen at all.
 *
 * These used to return a bare array, so a failed query and a genuinely empty
 * history were the same value - and the card rendered both as "History accrues
 * daily...", telling the user to wait for data that was never coming. Empty and
 * broken are different facts and the caller has to be able to tell them apart.
 */
export type RecorderResult<T> = { ok: true; rows: T[] } | { ok: false; error: string };

import { dailyRuntimeFromHistory, type DailyRuntimeDay, type HistoryPoint } from './lib/segments';

interface WsHistoryRow {
  s?: string;
  lu?: number;
  a?: Record<string, unknown>;
}

/** Normalize a history/history_during_period row list to HistoryPoints. */
export function wsHistoryToPoints(
  rows: WsHistoryRow[],
  attribute?: string,
): HistoryPoint[] {
  const out: HistoryPoint[] = [];
  for (const r of rows) {
    if (typeof r.lu !== 'number') continue;
    const t = r.lu * 1000;
    if (attribute) {
      const v = r.a?.[attribute];
      if (v == null) continue;
      out.push({ t, state: String(v) });
    } else if (typeof r.s === 'string') {
      out.push({ t, state: r.s });
    }
  }
  return out;
}

/**
 * Raw history for one day. minimal (state-only) for binary sensors; full rows
 * (attributes) only when `attribute` is requested - the plan's history-volume
 * mitigation: attribute-bearing queries are per-tapped-day only.
 */
export async function fetchDayHistory(
  hass: HassLike,
  entityId: string,
  dayStart: number,
  dayEnd: number,
  attribute?: string,
): Promise<RecorderResult<HistoryPoint>> {
  if (!hass.callWS) {
    return { ok: false, error: 'This Home Assistant connection cannot read history.' };
  }
  try {
    const res = (await hass.callWS({
      type: 'history/history_during_period',
      start_time: new Date(dayStart).toISOString(),
      end_time: new Date(dayEnd).toISOString(),
      entity_ids: [entityId],
      minimal_response: !attribute,
      no_attributes: !attribute,
      significant_changes_only: false,
    })) as Record<string, WsHistoryRow[]>;
    return { ok: true, rows: wsHistoryToPoints(res?.[entityId] ?? [], attribute) };
  } catch (e) {
    return { ok: false, error: errorText(e) };
  }
}

/**
 * Daily runtime for the last `days` days, summed from the running sensor's raw
 * recorder history.
 *
 * This REPLACES a long-term-statistics query that could never return rows: the
 * runtime sensors are created through HA's history_stats config flow, that flow
 * exposes no `state_class` field, and HA only generates long-term statistics
 * for sensors that declare one. The statistics existed on no install, ever, so
 * the multi-day views sat on their empty state permanently - the live bug
 * behind 0.7.2. Raw history is bounded by the recorder's purge window (10 days
 * by default), which is why every returned day carries its coverage.
 */
export async function fetchDailyRuntimeFromHistory(
  hass: HassLike,
  runningSensorId: string,
  days: number,
  // Injectable for tests ONLY. The default is the real clock; the card never
  // passes this. Without it, a test asserting today's sum depends on the
  // wall-clock at run time - which failed the v0.7.3 release CI at 01:22 UTC,
  // when "today so far" was genuinely 22 minutes long. The clamp itself is
  // correct product behaviour; the test needed a fixed clock.
  nowMs: number = Date.now(),
): Promise<RecorderResult<DailyRuntimeDay>> {
  if (!hass.callWS) {
    return { ok: false, error: 'This Home Assistant connection cannot read history.' };
  }
  // Item 64: days are the SERVER's calendar days (hass.config.time_zone), the
  // same cut the 30-day view uses, so a cross-zone viewer sees one answer.
  const bounds = serverDayBounds(nowMs, days, hass.config?.time_zone);
  const start = bounds[0]!.start;
  try {
    const res = (await hass.callWS({
      type: 'history/history_during_period',
      start_time: new Date(start).toISOString(),
      end_time: new Date(nowMs).toISOString(),
      entity_ids: [runningSensorId],
      minimal_response: true,
      no_attributes: true,
      significant_changes_only: false,
    })) as Record<string, WsHistoryRow[]>;
    const points = wsHistoryToPoints(res?.[runningSensorId] ?? []);
    return { ok: true, rows: dailyRuntimeFromHistory(points, days, nowMs, 'on', bounds) };
  } catch (e) {
    return { ok: false, error: errorText(e) };
  }
}

import { ltsWindowStart, normalizeHourlyLtsRows, serverDayBounds } from './lib/runtime-lts';
import type { LtsDay } from './lib/runtime-lts';

/**
 * A long-term-statistics read. `statsKnown` is whether Home Assistant holds
 * ANY statistics for the sensor - the proof that the source exists. Without it
 * an empty answer cannot be told apart from "this sensor never had a
 * state_class", which is exactly how the 0.7.2 "statistics build up as days
 * accumulate" message lied for months.
 */
export type LtsResult =
  | { ok: true; rows: LtsDay[]; statsKnown: boolean }
  | { ok: false; error: string };

/**
 * Daily runtime for the last `days` FINISHED days from the runtime MIRROR's
 * long-term statistics (backlog 42b). Day = that day's statistics max, because
 * the mirror copies runtime_today, which climbs from 0 at midnight - read as
 * HOURLY buckets with the first hour of each day left out, because that
 * bucket carries the previous day's total across midnight (backlog 59; see
 * normalizeHourlyLtsRows). ~24 rows per day, ~770 per 30-day window. The
 * running day is excluded (it is "so far"; the drawer header shows it live),
 * so one extra day is requested and the result is capped at `days` - asking
 * for exactly `days` days could only ever yield `days - 1` finished ones
 * (QA 2026-09-05).
 */
export async function fetchDailyRuntimeFromStatistics(
  hass: HassLike,
  mirrorSensorId: string,
  days: number,
  // Injectable for tests ONLY (see fetchDailyRuntimeFromHistory).
  nowMs: number = Date.now(),
): Promise<LtsResult> {
  if (!hass.callWS) {
    return { ok: false, error: 'This Home Assistant connection cannot read statistics.' };
  }
  let metaError: string | undefined;
  let statsKnown = false;
  try {
    const meta = (await hass.callWS({
      type: 'recorder/get_statistics_metadata',
      statistic_ids: [mirrorSensorId],
    })) as unknown;
    statsKnown = Array.isArray(meta) && meta.length > 0;
  } catch (e) {
    metaError = errorText(e);
  }
  try {
    const res = (await hass.callWS({
      type: 'recorder/statistics_during_period',
      // Two extra buckets: one for the running day, one because the window
      // start is the BROWSER's local midnight while HA buckets in its own zone
      // - a server whose midnight precedes the browser's has its oldest wanted
      // bucket start before the window (QA 2026-09-05 round 2: 29 days).
      start_time: new Date(ltsWindowStart(nowMs, days + 2)).toISOString(),
      statistic_ids: [mirrorSensorId],
      period: 'hour',
      types: ['max'],
    })) as Record<string, Array<{ start?: number | string | null; end?: number | string | null; max?: number | null }>> | null;
    // Days and the carry bucket are judged in the SERVER's zone (backlog 59).
    const rows = normalizeHourlyLtsRows(res?.[mirrorSensorId] ?? [], nowMs, hass.config?.time_zone).slice(-days);
    if (rows.length > 0) statsKnown = true;
    if (metaError !== undefined && rows.length === 0) {
      // Neither proof arrived: unknown, not empty.
      return { ok: false, error: metaError };
    }
    return { ok: true, rows, statsKnown };
  } catch (e) {
    return { ok: false, error: errorText(e) };
  }
}

/**
 * Home Assistant rejects a websocket command with whatever it likes: an Error,
 * an object carrying `message` or `code`, or - when a sleeping tablet drops its
 * socket - a bare numeric code. The old fallback was `JSON.stringify`, which
 * returns the VALUE `undefined` for `undefined` input despite this function's
 * `: string` type. A falsy "error" then read as "no error", and a failed history
 * read rendered as "no data yet" - the defect the failure path exists to
 * prevent. Every branch here returns a non-empty, readable string (QA R5).
 */
export function errorText(e: unknown): string {
  try {
    return errorTextInner(e);
  } catch {
    // This runs inside catch blocks; if IT throws, the rejection escapes and
    // the caller's failure handling never runs. A hostile object (a throwing
    // getter, a Proxy) must degrade, not propagate.
    return 'Home Assistant gave no reason.';
  }
}

function errorTextInner(e: unknown): string {
  if (e instanceof Error && e.message) return e.message;
  if (e && typeof e === 'object') {
    const o = e as { message?: unknown; code?: unknown };
    if (typeof o.message === 'string' && o.message) return o.message;
    if (o.message != null && String(o.message)) return String(o.message);
    if (o.code != null) return describeCode(o.code);
  }
  if (typeof e === 'number' || typeof e === 'string') {
    const asText = String(e);
    if (asText) return describeCode(e);
  }
  return 'Home Assistant gave no reason.';
}

/**
 * HA's own numeric/string websocket codes mean nothing to a user, and printing
 * a bare "3" reads like a bug in the card rather than a dropped connection.
 */
function describeCode(code: unknown): string {
  const raw = String(code);
  if (/connection|closed|lost|3/i.test(raw)) {
    return `The connection to Home Assistant dropped (${raw}).`;
  }
  return `Home Assistant reported error ${raw}.`;
}

/** Clear the zone's applied-block marker and re-trigger the engine (Apply now). */
export async function applyScheduleNow(
  hass: HassLike,
  markerEntityId: string,
  engineAutomationEntityId: string,
): Promise<void> {
  await hass.callService('input_text', 'set_value', {
    entity_id: markerEntityId,
    value: '',
  });
  await hass.callService('automation', 'trigger', {
    entity_id: engineAutomationEntityId,
  });
}

export function setTemperature(
  hass: HassLike,
  entityId: string,
  temp: number,
): Promise<unknown> {
  return hass.callService('climate', 'set_temperature', {
    entity_id: entityId,
    temperature: temp,
  });
}

/* ------------------------------------------------------------------ *
 * Competing-writer scan (backlog item 33)
 * ------------------------------------------------------------------ */

import {
  isOwnAutomation,
  summarizeScan,
  type ScanResult,
  type WriterSource,
  type ZoneRef,
} from './lib/competing-writers';

/**
 * Upper bound on configs fetched in one scan. Not a performance tuning knob: a
 * pathological instance must degrade honestly (the result says coverage was
 * capped) rather than hang the browser mid-setup.
 */
export const WRITER_SCAN_CAP = 500;

/** Parallel REST reads. High enough to stay quick, low enough not to flood the session. */
const WRITER_SCAN_CONCURRENCY = 6;

interface RegistryEntry {
  /** the registry uuid - modern device actions target entities BY this (QA S1) */
  id?: string;
  area_id?: string | null;
  device_id?: string | null;
  labels?: string[];
}

async function mapLimit<T, R>(
  items: T[],
  limit: number,
  fn: (item: T) => Promise<R>,
): Promise<R[]> {
  const out: R[] = new Array(items.length);
  let next = 0;
  const worker = async (): Promise<void> => {
    for (;;) {
      const i = next++;
      if (i >= items.length) return;
      out[i] = await fn(items[i]!);
    }
  };
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return out;
}

/**
 * Registry rows for specific entities: the area, device and labels the card
 * needs to answer "does this target reach a managed zone?".
 *
 * Unlike the label read in registry-read.ts, a failure here is FATAL to its
 * caller and must not be swallowed. Without labels the scan cannot recognise
 * this card's own automations, and it would then report the engine's own
 * setpoint writes as conflicts - a scan that cries wolf about itself.
 */
async function fetchRegistryEntries(
  hass: HassLike,
  entityIds: string[],
): Promise<Map<string, RegistryEntry>> {
  const out = new Map<string, RegistryEntry>();
  if (entityIds.length === 0) return out;
  if (!hass.callWS) {
    // Returning an empty map here contradicted this function's own contract
    // and made the scan accuse the card's OWN engine (QA P4): with no labels,
    // isOwnAutomation fails for every own automation and their setpoint writes
    // are reported as conflicts the user is told to turn off.
    throw new Error(
      'This Home Assistant connection cannot read the entity registry, so the conflict check could not run.',
    );
  }
  const res = (await hass.callWS({
    type: 'config/entity_registry/get_entries',
    entity_ids: entityIds,
  })) as Record<string, RegistryEntry | null>;
  for (const [id, entry] of Object.entries(res ?? {})) if (entry) out.set(id, entry);
  return out;
}

/**
 * Zone rows for the matcher. An entity's effective area is its own when it has
 * one and its device's otherwise - the same rule the Home Assistant frontend
 * applies. Without the device fallback, an automation targeting the area a
 * thermostat sits in would not match, and the user would be told they are clear.
 */
async function fetchZoneRefs(
  hass: HassLike,
  zones: Array<{ entity: string; name: string }>,
  entries: Map<string, RegistryEntry>,
): Promise<{ refs: ZoneRef[]; degraded: boolean }> {
  const needDeviceArea = zones.some((z) => {
    const e = entries.get(z.entity);
    return !!e && !e.area_id && !!e.device_id;
  });
  let degraded = false;
  let deviceAreas = new Map<string, string | null>();
  if (needDeviceArea && hass.callWS) {
    try {
      const devices = (await hass.callWS({ type: 'config/device_registry/list' })) as Array<{
        id?: string;
        area_id?: string | null;
      }>;
      for (const d of devices ?? []) if (d?.id) deviceAreas.set(d.id, d.area_id ?? null);
    } catch {
      // Area inheritance is a widening of the match, so losing it cannot create
      // a false alarm - but lost coverage IS the false-all-clear direction, so
      // it is DISCLOSED via the degraded flag, never silent (QA P5).
      deviceAreas = new Map();
      degraded = true;
    }
  }
  const refs = zones.map((z) => {
    const e = entries.get(z.entity);
    const areaId = e?.area_id ?? (e?.device_id ? deviceAreas.get(e.device_id) ?? null : null);
    return {
      entityId: z.entity,
      name: z.name,
      areaId,
      deviceId: e?.device_id ?? null,
      registryId: e?.id ?? null,
      labels: e?.labels ?? [],
    };
  });
  return { refs, degraded };
}

interface Candidate {
  entityId: string;
  name: string;
  kind: 'automation' | 'script';
  /** REST path for the stored config, or null when there is nothing to fetch */
  path: string | null;
}

/**
 * Scan every automation and script in the instance for anything that writes to
 * a managed zone's thermostat.
 *
 * A full sweep, deliberately, rather than a `search/related` prefilter. The
 * prefilter is faster but its failure mode is a FALSE ALL-CLEAR - it is
 * unverified on this project, and whether it expands area targets in the needed
 * direction is unknown. A slow correct answer beats a fast one that might tell a
 * user their thermostats are uncontested when they are not.
 *
 * Read-only. Never called from the render path.
 */
export async function scanCompetingWriters(
  hass: HassLike,
  prefix: string,
  ownLabel: string,
  zones: Array<{ entity: string; name: string }>,
): Promise<ScanResult> {
  if (!hass.callApi) {
    throw new Error(
      'This Home Assistant connection cannot read automation configurations, so the conflict check could not run.',
    );
  }
  const candidates: Candidate[] = [];
  const automationConfigIds = new Map<string, unknown>();
  for (const entityId in hass.states) {
    const st = hass.states[entityId];
    if (!st) continue;
    const name = String(st.attributes.friendly_name ?? entityId);
    if (entityId.startsWith('automation.')) {
      const cfgId = st.attributes.id;
      automationConfigIds.set(entityId, cfgId);
      candidates.push({
        entityId,
        name,
        kind: 'automation',
        // A YAML automation with no id has no config API entry at all. It is
        // counted as unreadable rather than quietly treated as clean.
        path: typeof cfgId === 'string' && cfgId ? `config/automation/config/${cfgId}` : null,
      });
    } else if (entityId.startsWith('script.')) {
      const objectId = entityId.slice('script.'.length);
      candidates.push({
        entityId,
        name,
        kind: 'script',
        path: objectId ? `config/script/config/${objectId}` : null,
      });
    }
  }

  const entries = await fetchRegistryEntries(hass, [
    ...zones.map((z) => z.entity),
    ...candidates.filter((c) => c.kind === 'automation').map((c) => c.entityId),
  ]);
  const { refs: zoneRefs, degraded } = await fetchZoneRefs(hass, zones, entries);

  let skippedOwn = 0;
  const mine: Candidate[] = [];
  for (const c of candidates) {
    if (
      c.kind === 'automation' &&
      isOwnAutomation(
        automationConfigIds.get(c.entityId),
        entries.get(c.entityId)?.labels ?? [],
        prefix,
        ownLabel,
      )
    ) {
      skippedOwn++;
      continue;
    }
    mine.push(c);
  }

  const capped = mine.length > WRITER_SCAN_CAP;
  const scanning = capped ? mine.slice(0, WRITER_SCAN_CAP) : mine;

  let unreadable = 0;
  const fetched = await mapLimit(scanning, WRITER_SCAN_CONCURRENCY, async (c) => {
    if (!c.path) return null;
    try {
      const config = await hass.callApi!('GET', c.path);
      const state = hass.states[c.entityId]?.state;
      // Off AUTOMATIONS stay findings - one toggle re-arms them - but the row
      // says "currently off" so the disable-then-rescan workflow is honest
      // about why the row is still there (QA P3). Scripts are exempt: a
      // script's state is 'off' whenever it is merely idle, not disabled, so
      // deriving enabled from it would mark every script "currently off".
      const enabled =
        c.kind === 'automation' ? (state === 'on' ? true : state === 'off' ? false : undefined) : undefined;
      return { id: c.entityId, name: c.name, kind: c.kind, enabled, config } as WriterSource;
    } catch {
      return null;
    }
  });
  const sources: WriterSource[] = [];
  for (const f of fetched) {
    if (f) sources.push(f);
    else unreadable++;
  }

  return summarizeScan(sources, zoneRefs, { unreadable, skippedOwn, capped, degraded });
}
