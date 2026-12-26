// Automation config generators (S12b). Parametric reproductions of the
// automations proven live in S6-S11, built from CONTRACT names for any
// prefix/zone set. Pure functions - the executor POSTs these payloads.

import {
  zoneEntityId,
  zoneScheduleId,
  zoneHolidayScheduleId,
  globalEntityId,
  automationUniqueId,
  automationAlias,
  zoneModes,
} from './naming';
import { ROOM_OFFLINE, ROOM_PACE_S, ROOM_RETRIES, ROOM_HOLD_MAX_S, roomLimits } from './room-control';
import type { ProvisionZone, ProvisionSeason } from './provisioning';
import type { TemperatureUnits } from '../types';

const MANAGED = 'Managed by Multi-Zone Climate Scheduler Card (mzcs).';

export interface ZoneRef extends ProvisionZone {
  climate: string;
}

/**
 * Canonical (key-order independent) string form of a JSON-serializable value.
 * SHARED by the differ's specEqual and the signature system - if these two
 * canonicalizations ever diverged, phantom Updates or wrongly-"customized"
 * automations would follow (scan S13-C2), so there is exactly one.
 */
export function canonicalString(x: unknown): string {
  if (Array.isArray(x)) return `[${x.map(canonicalString).join(',')}]`;
  if (x !== null && typeof x === 'object') {
    const o = x as Record<string, unknown>;
    return `{${Object.keys(o).sort().map((k) => `${JSON.stringify(k)}:${canonicalString(o[k])}`).join(',')}}`;
  }
  return JSON.stringify(x);
}

/** Deterministic hash of a JSON-serializable config (key-order independent). */
export function canonicalHash(v: unknown): string {
  const s = canonicalString(v);
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
  return h.toString(16).padStart(8, '0');
}

const SIG_RE = /\[mzcs-sig:([0-9a-f]{8})\]/;

/** Extract the embedded signature from an automation description, if present. */
export function parseSignature(description: unknown): string | null {
  const m = typeof description === 'string' ? description.match(SIG_RE) : null;
  return m ? m[1]! : null;
}

/**
 * Hash of an automation config with only the [mzcs-sig:...] token stripped from
 * the description. Description-only hand edits (user notes) therefore count as
 * customization too - an automation whose content hash equals its embedded
 * signature has never been touched since the generator wrote it.
 */
export function contentHash(config: Record<string, unknown>): string {
  const desc = String(config.description ?? '').replace(SIG_RE, '').trimEnd();
  return canonicalHash({ ...config, description: desc });
}

/** Stamp a generated config with its own content signature. */
function signed(config: Record<string, unknown>): Record<string, unknown> {
  const sig = contentHash(config);
  return { ...config, description: `${String(config.description ?? '')} [mzcs-sig:${sig}]` };
}

/**
 * Current-generation signatures for every managed automation, keyed by unique
 * id. The differ compares these against the signatures embedded in the live
 * automations to detect staleness (zones/seasons/generator changes).
 */
export function automationSignatures(
  prefix: string,
  zones: ZoneRef[],
  fanGuard?: string,
  ecoPreset: string | null = 'eco',
  offPeakEntity: string | null = null,
  steering = false,
  units: TemperatureUnits = 'F',
): Record<string, string> {
  // Each generator returns signed(...), so the payload's own embedded token IS
  // its content hash (contentHash(signed(c)) === contentHash(c) by the SIG_RE
  // strip) - reading it back avoids a second full canonicalization per payload.
  const sigOf = (p: Record<string, unknown>): string => parseSignature(p.description)!;
  const out: Record<string, string> = {
    [automationUniqueId(prefix, 'engine')]: sigOf(
      engineAutomation(prefix, zones, ecoPreset, offPeakEntity, steering),
    ),
    [automationUniqueId(prefix, 'watchdog')]: sigOf(watchdogAutomation(prefix)),
    [automationUniqueId(prefix, 'runtime_learning')]: sigOf(learningAutomation(prefix, zones, units)),
    [automationUniqueId(prefix, 'runtime_alert')]: sigOf(runtimeAlertAutomation(prefix, zones)),
  };
  // Signed only when the feature is on: the signature map's key set must
  // mirror what the config can desire (a default install signs no steering).
  if (steering) {
    for (const z of zones.filter((z) => z.rooms?.length)) {
      out[automationUniqueId(prefix, `room_${z.slug}`)] = sigOf(
        roomAutomation(prefix, z, ecoPreset, offPeakEntity, units),
      );
    }
  }
  for (const z of zones) {
    out[automationUniqueId(prefix, `fan_timer_${z.slug}`)] = sigOf(fanAutomation(prefix, z, fanGuard));
  }
  return out;
}

/**
 * Which schedule a zone follows and what the marker records. Contract v2
 * (per-mode schedules): the thermostat's LIVE mode names the schedule
 * (`schedule.<prefix>_<zone>_<mode>`); the engine and the room automations
 * never write the mode (M1). Off-peak installs add the holiday resolution
 * step before the block read (item 63).
 */
interface ScheduleSeam {
  /** Item 63: the schedule-resolution step BEFORE the block read (off-peak
   * only); null otherwise. */
  resolve: Record<string, unknown> | null;
  /** The schedule id expression the block read uses. */
  schedExpr: string;
}

/**
 * The marker's content expression. `sm` is the live mode the schedule was
 * picked by, so a mode change is a new block (and ends a hold), and a block
 * whose content changed re-applies at the next trigger while a manual
 * thermostat change (which touches none of these) still holds until the next
 * block.
 */
const MARKER_BASE = "sm ~ '|' ~ blk ~ '|' ~ blk_mode ~ '|' ~ blk_cool ~ '|' ~ blk_heat";
const MARKER_BASE_EXPR = `{{ ${MARKER_BASE} }}`;

/** The live-mode schedule id for the zone in the current repeat row, shared by
 * every reader so it cannot drift. */
const MODE_SCHED = (prefix: string): string => `'schedule.${prefix}_' ~ repeat.item.zone ~ '_' ~ sm`;

/**
 * The live mode, when the zone has a schedule for it; '' otherwise (off, auto,
 * dry, fan only, unavailable), which reads as no block, so nothing is written.
 */
const LIVE_MODE_STEP = {
  alias: "Which schedule the thermostat's mode follows",
  variables: { sm: "{{ states(repeat.item.climate) if states(repeat.item.climate) in repeat.item.modes else '' }}" },
};

/**
 * The block read, shared by the engine and the room automations. No live-mode
 * schedule, or an `off` row (Nest schedules never switch off; decided
 * 2026-12-12), reads as no block.
 */
function blockReadStep(sched: string): Record<string, unknown> {
  return {
    alias: "Read this zone's active block",
    variables: {
      blk: `{{ state_attr(${sched}, 'block') if sm != '' and state_attr(${sched}, 'mode') != 'off' else none }}`,
      blk_mode: `{{ state_attr(${sched}, 'mode') }}`,
      blk_cool: `{{ state_attr(${sched}, 'cool_temp') }}`,
      blk_heat: `{{ state_attr(${sched}, 'heat_temp') }}`,
    },
  };
}

/**
 * True while the schedule the zone follows is in an Off period: the schedule entity
 * is exactly `off` (never unavailable or missing), or its row's mode is `off`. The
 * applied marker is then forgotten, so an equal block after it applies again. Not in
 * its last 5 minutes, so a gap of a few minutes (rows that end at 23:59) ends nothing.
 */
const offPeriod = (sched: string): string =>
  `sm != '' and (blk_mode == 'off' or is_state(${sched}, 'off')) and (state_attr(${sched}, 'next_event') is none or as_timestamp(state_attr(${sched}, 'next_event')) - as_timestamp(now()) > 300)`;

/** Cleaned entity id for a Jinja string literal (same rule as the eco preset). */
function cleanEntity(id: string | null): string {
  return id === null ? '' : id.replace(/['"\\]/g, '').trim();
}

/**
 * Item 63 - which schedule a zone follows TODAY, resolved per repeat row.
 * Shared VERBATIM by the engine and the room automations so they can never
 * disagree about which block is in force.
 *
 *   op_day  - the off-peak day entity is on and today is not paused (the
 *             same expression the offset used to gate on);
 *   hol_id  - the holiday twin of the zone's live-mode schedule;
 *   hol     - op_day AND the zone's holiday-source select is anything but the
 *             default "Weekday rows" (unknown/unavailable read as default)
 *             AND the holiday schedule has a CURRENT block - an empty Custom
 *             schedule falls back to the normal rows rather than holding;
 *   sched   - the schedule the block read uses.
 *
 * Whatever `sched` resolves to runs AS WRITTEN (maintainer decision
 * 2026-09-07, completed in 0.7.12 when the comfort offset was retired): a
 * zone on the default keeps its normal rows, any other choice runs the
 * holiday twin, and nothing is shifted on top.
 */
export function holidayResolutionStep(prefix: string, entity: string, pausedHelper: string): Record<string, unknown> {
  return {
    alias: "Resolve today's schedule (off-peak holiday source)",
    variables: {
      op_day: `{{ is_state('${entity}', 'on') and ((states('${pausedHelper}') | as_datetime) is none or (states('${pausedHelper}') | as_datetime | as_local).date() != now().date()) }}`,
      hol_id: `{{ ${MODE_SCHED(prefix)} ~ '_holiday' }}`,
      hol: "{{ op_day and states(repeat.item.holiday_source) not in ['Weekday rows', 'unknown', 'unavailable'] and state_attr(hol_id, 'block') is not none }}",
      sched: `{{ hol_id if hol else ${MODE_SCHED(prefix)} }}`,
    },
  };
}

function scheduleSeam(prefix: string, offPeakEntity: string | null): ScheduleSeam {
  // Same quote-stripping the eco preset gets: a stray apostrophe in a
  // hand-edited entity id would terminate the Jinja string literal.
  const entity = cleanEntity(offPeakEntity);
  if (!entity) return { resolve: null, schedExpr: MODE_SCHED(prefix) };
  // The pause helper holds an ISO INSTANT written by the card; the engine
  // derives "paused today" in ITS OWN local day (QA findings C4/E-L4).
  return {
    resolve: holidayResolutionStep(prefix, entity, globalEntityId('off_peak_paused_on', prefix)),
    schedExpr: 'sched',
  };
}

/**
 * Seam 2 - the skip gate, built from an ORDERED term list: enabled, block
 * present, marker differs, standby preset, then one term per configured
 * feature (steering's override timer next; guard/presence terms later). Every
 * feature that stands a zone down joins this list; nothing else may edit the
 * gate. Emitted variants are pinned as EXACT strings across the whole matrix.
 */
function skipGateTemplate(markerExpr: string, presetClause: string, extraTerms: string[]): string {
  const extras = extraTerms.map((t) => ` and ${t}`).join('');
  // The climate-available term (0.7.7 review): HA silently skips a service
  // call to an unavailable entity, and the marker write after it used to
  // record the block as applied anyway - a thermostat that dropped offline
  // across a block transition then kept the old setpoint until the NEXT
  // block, because the safety tick saw an equal marker. Gating here leaves
  // the marker untouched so the tick retries once the thermostat is back.
  return `{{ is_state(repeat.item.enabled, 'on') and blk is not none and states(repeat.item.climate) not in ['unavailable', 'unknown'] and ${markerExpr} != states(repeat.item.marker)${presetClause}${extras} }}`;
}

export function engineAutomation(
  prefix: string,
  zones: ZoneRef[],
  ecoPreset: string | null = 'eco',
  offPeakEntity: string | null = null,
  steering = false,
): Record<string, unknown> {
  const preset = ecoPreset === null ? null : ecoPreset.replace(/['"\\]/g, '').trim() || 'eco';
  const standDown =
    preset === null
      ? ''
      : preset === 'eco'
        ? ' Zones stand down while their Eco preset is active.'
        : ` Zones stand down while their '${preset}' preset is active.`;
  const skipAlias =
    preset === null
      ? 'Skip when zone disabled, already applied, or no block data'
      : preset === 'eco'
        ? 'Skip when zone disabled, already applied, Eco active, or no block data'
        : 'Skip when zone disabled, already applied, standby preset active, or no block data';
  const presetClause = preset === null ? '' : ` and state_attr(repeat.item.climate, 'preset_mode') != '${preset}'`;
  const seam = scheduleSeam(prefix, offPeakEntity);
  const schedules = zones.flatMap((z) => zoneModes(z).map((m) => zoneScheduleId(prefix, z.slug, m)));
  // Item 63: the holiday twins fire the engine too (a holiday block
  // transition must not wait for the 15-minute tick). Off-peak installs only.
  const holidaySchedules = seam.resolve
    ? zones.flatMap((z) => zoneModes(z).map((m) => zoneHolidayScheduleId(prefix, z.slug, m)))
    : [];
  const enables = zones.map((z) => zoneEntityId('zone_enabled', prefix, z.slug));
  const offPeakSentence = seam.resolve
    ? ' On off-peak days (per the configured entity) each zone follows the rows its holiday-source select names, as written: "Weekday rows" keeps its normal rows, any other choice runs its holiday schedule.'
    : '';
  // Zones with room sensors have their own writer (roomAutomation); two
  // controllers on one thermostat would fight.
  const owned = steering ? zones.filter((z) => !z.rooms?.length) : zones;
  const steeringSentence =
    owned.length < zones.length ? ' Zones with room sensors are driven by their own room-control automation; this engine leaves them alone.' : '';
  // Item 44: only installs that configure a guard say so (and gain the term).
  const anyGuard = owned.some((z) => z.guard);
  const guardSentence = anyGuard ? ' A zone stands down while its guard entity is on.' : '';
  const single = (mode: 'heat' | 'cool', temp: string): Record<string, unknown> => ({
    conditions: [{ condition: 'template', value_template: `{{ sm == '${mode}' and ${temp} is not none }}` }],
    sequence: [
      {
        alias: `Apply the ${mode} target (temperature only)`,
        action: 'climate.set_temperature',
        target: { entity_id: '{{ repeat.item.climate }}' },
        data: { temperature: `{{ ${temp} }}` },
      },
    ],
  });
  return signed({
    id: automationUniqueId(prefix, 'engine'),
    alias: automationAlias(prefix, 'engine'),
    description: `${MANAGED} Applies each ENABLED zone's schedule for the mode its thermostat is in (heat, cool or heat_cool) at block transitions and mode changes. It never changes the mode: another mode, or off, writes nothing. Per-zone applied-block markers mean manual changes and external raises HOLD until the next block; the 15-minute tick only recovers missed transitions.${standDown}${offPeakSentence}${steeringSentence}${guardSentence}`,
    mode: 'queued',
    max: 5,
    triggers: [
      { trigger: 'state', entity_id: [...schedules, ...holidaySchedules], alias: 'Any zone schedule changed' },
      // `to: null`: the mode (the climate state) changed, not an attribute.
      ...(owned.length
        ? [{ trigger: 'state', entity_id: owned.map((z) => z.climate), to: null, alias: 'A thermostat changed mode' }]
        : []),
      { trigger: 'homeassistant', event: 'start', alias: 'HA started' },
      { trigger: 'time_pattern', minutes: '/15', alias: 'Safety tick' },
      { trigger: 'state', entity_id: enables, to: 'on', alias: 'Zone re-enabled' },
    ],
    conditions: [],
    actions: [
      {
        alias: 'Apply per zone',
        repeat: {
          for_each: owned.map((z) => ({
            zone: z.slug,
            climate: z.climate,
            marker: zoneEntityId('applied_block_marker', prefix, z.slug),
            enabled: zoneEntityId('zone_enabled', prefix, z.slug),
            modes: zoneModes(z),
            ...(seam.resolve ? { holiday_source: zoneEntityId('holiday_source', prefix, z.slug) } : {}),
            ...(z.guard ? { guard: z.guard } : {}),
          })),
          sequence: [
            LIVE_MODE_STEP,
            ...(seam.resolve ? [seam.resolve] : []),
            blockReadStep(seam.schedExpr),
            {
              alias: 'An Off period ends the block, so an equal one after it applies again',
              if: [
                {
                  condition: 'template',
                  value_template: `{{ is_state(repeat.item.enabled, 'on') and ${offPeriod(seam.schedExpr)} and states(repeat.item.marker) not in ['', 'unknown', 'unavailable'] }}`,
                },
              ],
              then: [{ action: 'input_text.set_value', target: { entity_id: '{{ repeat.item.marker }}' }, data: { value: '' } }],
            },
            { alias: 'Compute the applied-block marker', variables: { mark: MARKER_BASE_EXPR } },
            {
              alias: skipAlias,
              condition: 'template',
              value_template: skipGateTemplate(
                'mark',
                presetClause,
                // Item 44: a configured guard entity holds the zone while it
                // is on. Rows without a guard have no key, so the term is
                // vacuously true for them; emitted only when some zone has one.
                anyGuard ? ["not (repeat.item.guard is defined and is_state(repeat.item.guard, 'on'))"] : [],
              ),
            },
            {
              // The mode is never written (M1). Each branch sends only the
              // temperatures the live mode uses: item 62 found a combined
              // mode + temperature call made a mini-split restore its
              // remembered setpoint.
              alias: "Apply the block's temperatures for the live mode",
              // One zone's service failure must not starve the zones after it
              // in the loop; the marker below still records the attempt so the
              // engine does not retry-spam every trigger.
              continue_on_error: true,
              choose: [
                {
                  conditions: [
                    { condition: 'template', value_template: "{{ sm == 'heat_cool' and blk_cool is not none and blk_heat is not none }}" },
                  ],
                  sequence: [
                    {
                      alias: 'Apply the heat_cool range',
                      action: 'climate.set_temperature',
                      target: { entity_id: '{{ repeat.item.climate }}' },
                      data: { target_temp_high: '{{ blk_cool }}', target_temp_low: '{{ blk_heat }}' },
                    },
                  ],
                },
                single('heat', 'blk_heat'),
                single('cool', 'blk_cool'),
              ],
              default: [],
            },
            {
              alias: 'Record the applied block',
              action: 'input_text.set_value',
              target: { entity_id: '{{ repeat.item.marker }}' },
              data: { value: '{{ mark }}' },
            },
          ],
        },
      },
    ],
  });
}

export function fanAutomation(prefix: string, zone: ZoneRef, guard?: string): Record<string, unknown> {
  return signed({
    id: automationUniqueId(prefix, `fan_timer_${zone.slug}`),
    alias: automationAlias(prefix, 'fan_timer', zone.name),
    description: `${MANAGED} Turns the ${zone.name} fan off when its fan timer ends.`,
    mode: 'single',
    triggers: [
      {
        trigger: 'event',
        event_type: 'timer.finished',
        event_data: { entity_id: zoneEntityId('fan_timer', prefix, zone.slug) },
        alias: `${zone.name} fan timer finished`,
      },
    ],
    conditions: guard
      ? [
          {
            alias: 'Stand down while the fan-guard helper wants the fan running',
            condition: 'state',
            entity_id: guard,
            state: 'off',
          },
        ]
      : [],
    actions: [
      {
        // Item 51: `fan_mode: 'off'` is a Nest spelling; most brands list
        // auto/low/medium/high and reject 'off' (the timer then never ended
        // the fan). Send 'off' when the thermostat lists it, 'auto' when it
        // lists that instead, nothing otherwise - the fan chip only appears
        // on thermostats the card can switch, so this is the matching half.
        alias: `Turn the ${zone.name} fan off`,
        choose: [
          {
            conditions: [
              { condition: 'template', value_template: `{{ 'off' in (state_attr('${cleanEntity(zone.climate)}', 'fan_modes') or []) }}` },
            ],
            sequence: [
              {
                alias: 'Fan mode off',
                action: 'climate.set_fan_mode',
                target: { entity_id: zone.climate },
                data: { fan_mode: 'off' },
              },
            ],
          },
          {
            conditions: [
              { condition: 'template', value_template: `{{ 'auto' in (state_attr('${cleanEntity(zone.climate)}', 'fan_modes') or []) }}` },
            ],
            sequence: [
              {
                alias: 'Fan mode auto (this thermostat has no off)',
                action: 'climate.set_fan_mode',
                target: { entity_id: zone.climate },
                data: { fan_mode: 'auto' },
              },
            ],
          },
        ],
        default: [],
      },
    ],
  });
}

/**
 * The room-control decision in Jinja: reads `inp`, returns {write, cmd, hand,
 * st}. The mirror of decideRoom() in room-control.ts - change one, change the
 * other, and re-run scripts/room-parity.ts. One template on purpose: Home
 * Assistant re-parses every rendered variable, so no half-way values.
 */
export function roomDecisionTemplate(units: TemperatureUnits = 'F'): string {
  const lim = roomLimits(units);
  const half = lim.step / 2;
  const snap = (v: string): string => `((${v}) / ${lim.step} + 0.5) | round(0, 'floor') * ${lim.step}`;
  // Stored numbers keep 1 decimal, and '%g' writes them as JavaScript does (70, not 70.0).
  const tidy = (v: string): string => `(((${v}) * 10 + 0.5) | round(0, 'floor')) / 10`;
  const ref = ROOM_OFFLINE.runningFrom === 'run-start' ? '[seen, run] | max' : 'seen';
  return [
    '{% set s = inp.st %}',
    "{% set running = inp.action in ['heating', 'cooling'] %}",
    "{% set run = (s.get('run') or inp.now) if running else 0 %}",
    "{% set same = s.get('s') == inp.sel %}",
    "{% set seen = inp.seen or (s.get('seen', 0) if same else 0) %}",
    "{% set fb = s.get('fb', 0) if same and s.get('p') == inp.period else 0 %}",
    '{% set ctrl = false %}',
    "{% set x = '' %}",
    '{% if inp.sel >= 0 %}',
    `{% set ref = ${ref} %}`,
    `{% if not seen or inp.now - seen > ${ROOM_OFFLINE.idleMin * 60} or (running and inp.now - ref > ${ROOM_OFFLINE.runningMin * 60}) %}`,
    "{% set x = 'silent' %}{% set fb = fb or inp.now %}",
    "{% elif fb and seen <= fb %}{% set x = 'silent' %}",
    '{% else %}{% set fb = 0 %}',
    `{% if inp.r is none %}{% set x = 'blip' %}{% elif inp.r < ${lim.lo} or inp.r > ${lim.hi} %}{% set x = 'range' %}{% else %}{% set ctrl = true %}{% endif %}`,
    '{% endif %}{% endif %}',
    '{% set base = dict(s, p=inp.period, s=inp.sel, run=run, seen=(seen if inp.sel >= 0 else 0), fb=fb) %}',
    "{% set hold = inp.hold if inp.hold.get('until', 0) > inp.now and not inp.new else {} %}",
    "{% set heat = hold.get('h') if hold.get('h') is not none else inp.blk_h %}",
    "{% set cool = hold.get('c') if hold.get('c') is not none else inp.blk_c %}",
    '{% set m = inp.live_mode %}',
    "{% set t = [] if inp.blk_mode == 'off' else ([heat] if m == 'heat' else ([cool] if m == 'cool' else ([heat, cool] if m == 'heat_cool' else []))) %}",
    "{% set live = [inp.lo, inp.hi] if m == 'heat_cool' else [inp.sp] %}",
    "{% set stop = 'off' if not t else ('nodata' if none in t or none in live or (ctrl and inp.t is none) else " +
      `('gap' if m == 'heat_cool' and cool - heat < ${lim.gap} else '')) %}`,
    "{% set left = not s.get('ok') and s.get('k') and not s.get('k').startswith(m ~ '|') %}",
    '{% set tk = namespace(n=[], s=[]) %}',
    `{% for v in t if v is not none %}{% set w = ${tidy('v')} %}{% set tk.n = tk.n + [w] %}{% set tk.s = tk.s + ['%g' % w] %}{% endfor %}`,
    "{% if stop %}{% set sb = dict(base, c=[], l=[]) if left else base %}{{ dict(write=false, cmd=[], hand=none, st=dict(sb, k=(s.get('k', '') if stop == 'nodata' and not s.get('ok') and not left else ''), x=stop)) }}",
    '{% else %}{% set t = tk.n %}',
    "{% set key = m ~ '|' ~ (tk.s | join('|')) ~ '|' ~ (inp.sel if ctrl else -1) %}",
    "{% set changed = inp.new or s.get('k') != key %}",
    "{% set aim = not inp.new and (s.get('k') or '').startswith(m ~ '|' ~ (tk.s | join('|')) ~ '|') %}",
    "{% set prev = s.get('c', []) %}",
    '{% set acked = namespace(v=prev | length == live | length) %}',
    `{% if acked.v %}{% for v in live %}{% if (v - prev[loop.index0]) | abs >= ${half} %}{% set acked.v = false %}{% endif %}{% endfor %}{% endif %}`,
    "{% set unacked = not s.get('ok') and prev | length > 0 and not acked.v and (not s.get('k') or s.get('k').startswith(m ~ '|')) %}",
    "{% set last = s.get('l', []) %}{% set late = namespace(v=last | length == live | length) %}",
    `{% if late.v %}{% for v in live %}{% if (v - last[loop.index0]) | abs >= ${half} %}{% set late.v = false %}{% endif %}{% endfor %}{% endif %}`,
    `{% set seenat = namespace(v=[]) %}{% for v in live %}{% set seenat.v = seenat.v + [${tidy('v')}] %}{% endfor %}`,
    // Reported less than one device step off the pending command: the thermostat rounded it.
    `{% set tol = [${half}, ([inp.step, 2] | min) - 0.001] | max %}`,
    '{% set near = namespace(v=prev | length == live | length, half=unacked and prev | length == live | length and last | length == live | length, stale=false) %}',
    `{% if near.v and last | length == live | length %}{% for v in live %}{% if (v - last[loop.index0]) | abs < ${half} and (v - prev[loop.index0]) | abs >= ${half} %}{% set near.stale = true %}{% endif %}{% endfor %}{% endif %}`,
    `{% if near.v %}{% for v in live %}{% if (v - prev[loop.index0]) | abs >= tol %}{% set near.v = false %}{% if near.half and (v - last[loop.index0]) | abs >= ${half} %}{% set near.half = false %}{% endif %}{% endif %}{% endfor %}{% endif %}`,
    `{% if unacked and s.get('k') and near.v and (not near.stale or (s.get('n', 0) >= ${ROOM_RETRIES} and inp.now - s.get('at', 0) >= ${ROOM_PACE_S})) %}`,
    '{% set s = dict(s, ok=1, l=[], r=seenat.v) %}{% set base = dict(base, ok=1, l=[], r=seenat.v) %}{% set unacked = false %}{% set last = [] %}{% endif %}',
    "{% set rr = s.get('r', []) %}{% set settled = namespace(v=s.get('ok') and rr | length == live | length) %}",
    `{% if settled.v %}{% for v in live %}{% if (v - rr[loop.index0]) | abs >= ${half} %}{% set settled.v = false %}{% endif %}{% endfor %}{% endif %}`,
    '{% set foreign = prev | length == live | length and not acked.v and not late.v and not settled.v and not (unacked and near.half) %}',
    "{% if foreign and ((s.get('k') and last) if unacked else (s.get('ok') and aim and same)) %}",
    "{{ dict(write=false, cmd=[], hand=dict(h=(none if m == 'cool' else live[0]), c=(none if m == 'heat' else live[-1])), st=dict(base, k=key, c=seenat.v, ok=1, x='hand', l=[], r=[])) }}",
    // A short unreadable reading keeps the last command standing - unless the target moved.
    "{% elif x == 'blip' and aim %}{{ dict(write=false, cmd=[], hand=none, st=dict(dict(base, ok=1, l=[]) if acked.v and not s.get('ok') else base, x=x)) }}",
    // One command at a time: nothing else is sent until it is reported or given up.
    `{% elif unacked and inp.now - s.get('at', 0) < ${ROOM_PACE_S} %}{{ dict(write=false, cmd=[], hand=none, st=dict(base, x=x)) }}`,
    `{% elif unacked and s.get('n', 0) < ${ROOM_RETRIES} and s.get('k') and prev | min >= inp.dmin and prev | max <= inp.dmax %}{{ dict(write=true, cmd=prev, hand=none, st=dict(base, at=inp.now, n=s.get('n', 0) + 1, x=x)) }}`,
    '{% else %}',
    // The helper can only lower the cap, never raise it.
    `{% set cap = [inp.max_bias, ${lim.maxBias}] | min %}`,
    '{% set low = [inp.dmin - (t | min), -cap] | max %}',
    '{% set high = [inp.dmax - (t | max), cap] | min %}',
    "{% if low > high %}{{ dict(write=false, cmd=[], hand=none, st=dict(base, k='', x='limit')) }}",
    '{% else %}',
    '{% set raw = inp.t - inp.r if ctrl else 0 %}',
    '{% set want = [-cap, [cap, raw] | min] | max %}',
    '{% set b = 0 %}',
    `{% if ctrl and changed %}{% set b = ${snap('want')} %}`,
    "{% elif ctrl %}{% set b = s.get('b', 0) %}",
    `{% if (want - b) | abs >= ${0.75 * lim.step} and inp.now - s.get('at', 0) >= ${ROOM_PACE_S} %}{% set b = b + (${lim.step} if want > b else -${lim.step}) %}{% endif %}{% endif %}`,
    `{% set b = ${tidy('[high, [low, b] | max] | min')} %}`,
    '{% set cmd = namespace(v=[], differs=false) %}',
    `{% for v in t %}{% set c = ${snap('v + b')} %}`,
    `{% if c - v > cap + 0.000001 %}{% set c = c - ${lim.step} %}{% elif v - c > cap + 0.000001 %}{% set c = c + ${lim.step} %}{% endif %}`,
    `{% set c = ${tidy('[inp.dmax, [inp.dmin, c] | max] | min')} %}{% set cmd.v = cmd.v + [c] %}`,
    `{% if (live[loop.index0] - c) | abs >= ${half} %}{% set cmd.differs = true %}{% endif %}{% endfor %}`,
    `{% set given = namespace(v=unacked and s.get('n', 0) >= ${ROOM_RETRIES} and cmd.v | length == prev | length) %}`,
    `{% if given.v %}{% for c in cmd.v %}{% if (c - prev[loop.index0]) | abs >= ${half} %}{% set given.v = false %}{% endif %}{% endfor %}{% endif %}`,
    '{% set keep = namespace(v=settled.v and cmd.v | length == prev | length) %}',
    `{% if keep.v %}{% for c in cmd.v %}{% if (c - prev[loop.index0]) | abs >= ${half} %}{% set keep.v = false %}{% endif %}{% endfor %}{% endif %}`,
    "{% set n = s.get('n', 0) %}",
    "{% set at = s.get('at', 0) %}",
    '{% set ok = 0 %}',
    '{% set write = false %}',
    "{% if ctrl and raw | abs > cap %}{% set x = 'capped' %}{% endif %}",
    // Given up on: the same command is not sent a third time.
    "{% if given.v %}{% set x = 'error' %}",
    '{% elif not cmd.differs or keep.v %}{% set ok = 1 %}{% set n = 0 %}',
    '{% else %}{% set write = true %}{% set at = inp.now %}{% set n = 0 %}{% endif %}',
    "{% set l = last if s.get('ok') or x == 'error' else [] %}",
    `{% if write %}{% set l = seenat.v %}{% elif unacked and x != 'error' %}{% set l = prev %}{% endif %}`,
    '{{ dict(write=write, cmd=cmd.v, hand=none, st=dict(base, k=key, b=b, c=cmd.v, ok=ok, at=at, n=n, x=x, l=l, r=(rr if keep.v else []))) }}',
    '{% endif %}{% endif %}{% endif %}',
  ].join('');
}

/** A JSON text helper read as a dict; empty or hand-mangled text is {}. */
const jsonRead = (expr: string): string =>
  `{{ states(${expr}) | from_json(default={}) if states(${expr})[:1] == '{' else {} }}`;

/**
 * Room control: one automation per zone that has room sensors, and the ONLY
 * writer for that zone (the engine leaves it out of its loop). Each run: read
 * the block, stand down if the zone is off/guarded/Eco/offline, end the hold on
 * a block change, follow the sensor period, decide, then write. It never writes
 * the thermostat's mode.
 */
export function roomAutomation(
  prefix: string,
  zone: ZoneRef,
  ecoPreset: string | null = 'eco',
  offPeakEntity: string | null = null,
  units: TemperatureUnits = 'F',
): Record<string, unknown> {
  const preset = ecoPreset === null ? null : ecoPreset.replace(/['"\\]/g, '').trim() || 'eco';
  const lim = roomLimits(units);
  const rooms = zone.rooms ?? [];
  const seam = scheduleSeam(prefix, offPeakEntity);
  const modes = zoneModes(zone);
  const id = (cls: Parameters<typeof zoneEntityId>[0]): string => zoneEntityId(cls, prefix, zone.slug);
  const row = {
    zone: zone.slug,
    climate: zone.climate,
    marker: id('applied_block_marker'),
    enabled: id('zone_enabled'),
    state: id('room_state'),
    hold: id('room_hold'),
    select: id('target_room_select'),
    periods: id('sensor_schedule'),
    rooms: rooms.map((r) => r.entity),
    names: rooms.map((r) => r.label),
    seens: Object.fromEntries(rooms.filter((r) => r.seen).map((r) => [r.entity, r.seen!])),
    modes,
    ...(seam.resolve ? { holiday_source: id('holiday_source') } : {}),
    ...(zone.guard ? { guard: zone.guard } : {}),
  };
  const save = (alias: string, value: string): Record<string, unknown> => ({
    alias,
    if: [{ condition: 'template', value_template: `{{ ${value} | to_json != states(repeat.item.state) }}` }],
    then: [
      {
        action: 'input_text.set_value',
        target: { entity_id: '{{ repeat.item.state }}' },
        data: { value: `{{ ${value} | to_json }}` },
      },
    ],
  });
  const climate = 'repeat.item.climate';
  const attr = (name: string): string => `state_attr(${climate}, '${name}')`;
  const readRoom = '{% set e = repeat.item.rooms[idx] if idx >= 0 else none %}';
  return signed({
    id: automationUniqueId(prefix, `room_${zone.slug}`),
    alias: automationAlias(prefix, 'room_control', zone.name),
    description: `${MANAGED} The only writer for ${zone.name}: applies the scheduled temperatures (never the mode) and steers the thermostat so the selected room reaches the scheduled target (command = target + thermostat reading - room reading, capped). Falls back to the thermostat when the room sensor goes silent (${ROOM_OFFLINE.runningMin} min into a heating or cooling run, ${ROOM_OFFLINE.idleMin} min idle) and returns when it reports again. A change made at the thermostat holds until the block changes (24 hours at most).`,
    mode: 'queued',
    max: 10,
    max_exceeded: 'silent',
    triggers: [
      {
        trigger: 'state',
        entity_id: [
          zone.climate,
          ...rooms.map((r) => r.entity),
          // The temperature can update before its last_seen companion from the same report.
          ...new Set(Object.values(row.seens).filter((e) => !row.rooms.includes(e))),
          row.select,
          row.hold,
          row.periods,
          row.enabled,
          ...(zone.guard ? [zone.guard] : []),
          ...modes.map((m) => zoneScheduleId(prefix, zone.slug, m)),
          ...(seam.resolve ? modes.map((m) => zoneHolidayScheduleId(prefix, zone.slug, m)) : []),
        ],
        alias: 'A room, the thermostat, a schedule or a choice changed',
      },
      { trigger: 'time_pattern', minutes: '/1', alias: 'Silence and pacing tick' },
      { trigger: 'homeassistant', event: 'start', alias: 'HA started' },
    ],
    conditions: [],
    actions: [
      {
        alias: 'This zone',
        repeat: {
          for_each: [row],
          sequence: [
            LIVE_MODE_STEP,
            ...(seam.resolve ? [seam.resolve] : []),
            blockReadStep(seam.schedExpr),
            {
              // From the trigger, not a live read: a queued run may start after the zone is back on.
              alias: 'Switching off forgets the command',
              if: [
                {
                  condition: 'template',
                  value_template:
                    "{{ trigger is defined and trigger.entity_id is defined and trigger.entity_id == repeat.item.enabled and trigger.to_state is not none and trigger.to_state.state == 'off' }}",
                },
              ],
              then: [{ variables: { was: jsonRead('repeat.item.state') } }, save('Forget the command', "dict(was, k='', c=[], l=[], n=0)")],
            },
            {
              alias: 'Read the stored state and whether to stand down',
              variables: {
                mark: MARKER_BASE_EXPR,
                st: jsonRead('repeat.item.state'),
                stand_down:
                  "{{ 'disabled' if not is_state(repeat.item.enabled, 'on') else (" +
                  (zone.guard ? "'guard' if is_state(repeat.item.guard, 'on') else (" : '') +
                  `'offline' if states(${climate}) in ['unavailable', 'unknown'] else (` +
                  (preset === null ? '' : `'eco' if ${attr('preset_mode')} == '${preset}' else (`) +
                  // A mode with no schedule (off, dry, fan_only) is not a missing block.
                  "'nomode' if sm == '' else ('noblock' if blk is none else '')" +
                  ')'.repeat(2 + (zone.guard ? 1 : 0) + (preset === null ? 0 : 1)) +
                  ' }}',
              },
            },
            {
              alias: 'Stand down or control',
              if: [{ condition: 'template', value_template: "{{ stand_down != '' }}" }],
              // The command is forgotten, so coming back writes fresh instead of
              // reading the difference as someone's hand.
              then: [
                {
                  // The hold made before an Off period does not come back after it, and an equal block applies again.
                  alias: 'An Off period ends the block and the hold',
                  if: [
                    {
                      condition: 'template',
                      value_template: `{{ ${offPeriod(seam.schedExpr)} and (states(repeat.item.hold) not in ['', 'unknown', 'unavailable'] or states(repeat.item.marker) not in ['', 'unknown', 'unavailable']) }}`,
                    },
                  ],
                  then: ['hold', 'marker'].map((h) => ({ action: 'input_text.set_value', target: { entity_id: `{{ repeat.item.${h} }}` }, data: { value: '' } })),
                },
                save(
                'Remember why nothing is being written',
                // Off and on again forgets a given-up command, so the next enable writes once.
                "dict(st, k='', c=[], l=[], n=0, x=stand_down) if stand_down == 'disabled' else " +
                  "dict(st, k=(st.get('k', '') if stand_down == 'offline' and not st.get('ok') else ''), x=stand_down)",
              )],
              else: [
                { alias: 'Has the block changed', variables: { new_block: '{{ mark != states(repeat.item.marker) }}' } },
                {
                  alias: 'A new block ends the hold',
                  if: [{ condition: 'template', value_template: '{{ new_block }}' }],
                  then: [
                    {
                      alias: 'A hold ends with its block',
                      action: 'input_text.set_value',
                      target: { entity_id: '{{ repeat.item.hold }}' },
                      data: { value: '' },
                    },
                    {
                      alias: 'Record the applied block',
                      action: 'input_text.set_value',
                      target: { entity_id: '{{ repeat.item.marker }}' },
                      data: { value: '{{ mark }}' },
                    },
                  ],
                },
                {
                  alias: 'Read the sensor period',
                  variables: {
                    // Not state_attr(): `sensor` exists only inside a slot, and Spook flags a named read of it.
                    dp_entity: "{{ states[repeat.item.periods].attributes.get('sensor') if states[repeat.item.periods] is not none else none }}",
                    dp_idx: '{{ repeat.item.rooms.index(dp_entity) if dp_entity in repeat.item.rooms else -1 }}',
                    // While the schedule is unreadable (a restart) the last period stands; not when it is gone.
                    // An unmapped gap is not the same period as a row that says Thermostat.
                    period:
                      "{{ st.get('p', 'none') if states[repeat.item.periods] is not none and states(repeat.item.periods) in ['unknown', 'unavailable'] else (((as_timestamp(state_attr(repeat.item.periods, 'next_event')) | int) ~ '|' ~ ('off' if is_state(repeat.item.periods, 'off') else dp_idx)) if state_attr(repeat.item.periods, 'next_event') is not none else 'none') }}",
                    // An overnight stretch is stored as two rows: the second one, from midnight to the
                    // morning with the same room, is not a new period. A row for the whole day (23 h or more) is.
                    carry:
                      "{% set was = (st.get('p') or 'none') ~ '' %}{% set a = was.split('|') %}{% set b = (period ~ '').split('|') %}{{ a | length == 2 and b | length == 2 and a[1] == b[1] and (a[0] | int(0)) | timestamp_custom('%H:%M') == '00:00' and 0 < (b[0] | int(0)) - (a[0] | int(0)) < 82800 }}",
                  },
                },
                {
                  alias: 'A new sensor period picks its room (no periods: a new block returns to the thermostat)',
                  if: [
                    {
                      condition: 'template',
                      value_template: "{{ (period != 'none' and period != st.get('p') and not carry) or (period == 'none' and new_block) }}",
                    },
                  ],
                  then: [
                    {
                      continue_on_error: true,
                      action: 'input_select.select_option',
                      target: { entity_id: '{{ repeat.item.select }}' },
                      data: { option: "{{ repeat.item.names[dp_idx] if dp_idx >= 0 else 'Thermostat' }}" },
                    },
                  ],
                },
                {
                  alias: 'Find the selected room',
                  variables: {
                    idx: '{{ repeat.item.names.index(states(repeat.item.select)) if states(repeat.item.select) in repeat.item.names else -1 }}',
                  },
                },
                {
                  alias: 'Read the room',
                  variables: {
                    r: `${readRoom}{{ (states(e) | float) if e and is_number(states(e)) else none }}`,
                    // The last_seen companion when configured; unreadable = 0,
                    // and the decision falls back on the stored report time.
                    seen: `${readRoom}{% set c = repeat.item.seens.get(e) if e else none %}{% set d = (states(c) | as_datetime) if c else (states[e].last_reported if e and is_number(states(e)) else none) %}{{ (as_timestamp(d) | int) if d else 0 }}`,
                  },
                },
                {
                  alias: 'Gather the inputs',
                  variables: {
                    inp:
                      '{{ dict(now=as_timestamp(now()) | int, ' +
                      `live_mode=states(${climate}), sp=${attr('temperature')}, lo=${attr('target_temp_low')}, hi=${attr('target_temp_high')}, ` +
                      `t=${attr('current_temperature')}, action=${attr('hvac_action')}, ` +
                      `dmin=${attr('min_temp')} | float(${lim.lo}), dmax=${attr('max_temp')} | float(${lim.hi}), step=${attr('target_temp_step')} | float(${lim.step}), ` +
                      // No borrowing: a missing temperature stays missing, so nothing is written (never invented).
                      'blk_mode=blk_mode, blk_h=blk_heat, blk_c=blk_cool, new=new_block, ' +
                      `hold=(states(repeat.item.hold) | from_json(default={})) if states(repeat.item.hold)[:1] == '{' else {}, ` +
                      'sel=idx, r=r, seen=seen, period=period, ' +
                      `max_bias=states('${globalEntityId('steer_max_offset', prefix)}') | float(${lim.maxBias}), st=st) }}`,
                  },
                },
                { alias: 'Decide', variables: { out: roomDecisionTemplate(units) } },
                {
                  alias: 'A change made at the thermostat holds until the block changes',
                  if: [{ condition: 'template', value_template: '{{ out.hand is not none }}' }],
                  then: [
                    {
                      action: 'input_text.set_value',
                      target: { entity_id: '{{ repeat.item.hold }}' },
                      // The block change ends it; `until` is only the fallback (ROOM_HOLD_MAX_S).
                      data: { value: `{{ dict(out.hand, until=inp.now + ${ROOM_HOLD_MAX_S}) | to_json }}` },
                    },
                    {
                      continue_on_error: true,
                      action: 'input_select.select_option',
                      target: { entity_id: '{{ repeat.item.select }}' },
                      data: { option: 'Thermostat' },
                    },
                  ],
                },
                save('Store the state before writing', 'out.st'),
                {
                  alias: 'Write and confirm',
                  // Read live, not from the variables above: the zone can be switched
                  // off or guarded while this run is still going.
                  if: [
                    { condition: 'template', value_template: '{{ out.write }}' },
                    {
                      condition: 'template',
                      value_template:
                        "{{ is_state(repeat.item.enabled, 'on')" +
                        (zone.guard ? " and not is_state(repeat.item.guard, 'on')" : '') +
                        (preset === null ? '' : ` and ${attr('preset_mode')} != '${preset}'`) +
                        ' and is_state(repeat.item.climate, inp.live_mode) }}',
                    },
                  ],
                  then: [
                    {
                      alias: 'Write the command (temperature only)',
                      choose: [
                        {
                          conditions: [{ condition: 'template', value_template: '{{ out.cmd | length == 2 }}' }],
                          sequence: [
                            {
                              alias: 'Write the range',
                              continue_on_error: true,
                              action: 'climate.set_temperature',
                              target: { entity_id: '{{ repeat.item.climate }}' },
                              data: { target_temp_low: '{{ out.cmd[0] }}', target_temp_high: '{{ out.cmd[1] }}' },
                            },
                          ],
                        },
                      ],
                      default: [
                        {
                          alias: 'Write the single target',
                          continue_on_error: true,
                          action: 'climate.set_temperature',
                          target: { entity_id: '{{ repeat.item.climate }}' },
                          data: { temperature: '{{ out.cmd[0] }}' },
                        },
                      ],
                    },
                    {
                      alias: 'Wait for the thermostat to report it',
                      wait_template: `{{ (${attr('temperature')} == out.cmd[0]) if out.cmd | length == 1 else (${attr('target_temp_low')} == out.cmd[0] and ${attr('target_temp_high')} == out.cmd[1]) }}`,
                      timeout: '00:00:30',
                      continue_on_timeout: true,
                    },
                    save('Mark it confirmed', 'dict(out.st, ok=1, l=[]) if wait.completed else out.st'),
                  ],
                },
              ],
            },
          ],
        },
      },
    ],
  });
}

/**
 * Runtime anomaly engine v2 (2026-09-26). Both automations below perform, in
 * Jinja, EXACTLY the arithmetic of `src/lib/runtime-model.ts` (`nightlyStep`):
 * that module is the reference, the card's reader, and the test oracle. Any
 * change here must be mirrored there and vice versa; the release notes record
 * a live parity check of the two on the same blob.
 *
 * Why each zone's arithmetic is ONE template and not a chain of `variables:`
 * steps (review 2026-09-26, blocker B1): Home Assistant re-parses every
 * rendered variable as a native type, and a value that renders in scientific
 * notation (anything under 0.0001 in magnitude - a slope on the second night,
 * a residual on a constant-runtime zone) fails its numeric check and becomes
 * a STRING. The next multiplication or comparison then raises, the run
 * aborts, the blob never advances, and the same night repeats forever.
 * `{% set %}` values inside a single template never pass through that parser.
 *
 * Why the model is a JSON blob in an input_text helper: twelve numbers per
 * zone as input_number helpers would add 48 helpers to a four-zone install.
 * The blob is one helper per zone, and the card renders its terms.
 */

/** Reads the blob as a dict; empty, unknown or hand-mangled text is an empty model. */
const MODEL_READ = "{% set raw = states(repeat.item.model) %}{% set m = (raw | from_json(default={})) if raw[:1] == '{' else {} %}";

export function learningAutomation(prefix: string, zones: ZoneRef[], units: TemperatureUnits = 'F'): Record<string, unknown> {
  // The feature is the outdoor mean scaled around a reference: per 10 F around
  // 75, per 5 C around 24. Only the scaling differs by unit; the fit learns
  // where this home's runtime really sits.
  const tScale = units === 'C' ? '((t_raw | float) - 24) / 5' : '((t_raw | float) - 75) / 10';
  const nightly =
    MODEL_READ +
    // Contract v2: the model's `s` is the thermostat mode it was learned in. A
    // switch between heat, cool and heat_cool restarts learning: a straight
    // line in temperature cannot serve both sides of a heat pump's balance
    // point, and the drift rule would read the change as a fault. Off, dry or
    // fan keep the recorded mode; an old season name is adopted, no reset.
    "{% set live = states(repeat.item.climate) %}" +
    "{% set season = live if live in ['heat', 'cool', 'heat_cool'] else m.get('s', '') %}" +
    "{% set reset = m.get('s', '') in ['heat', 'cool', 'heat_cool'] and m.get('s', '') != season %}" +
    '{% set y = states(repeat.item.runtime) | float(-1) %}' +
    `{% set t = ${tScale} %}` +
    "{% set w = 0 if reset else (m.get('w', 0) | float(0)) %}" +
    "{% set st = 0 if reset else (m.get('st', 0) | float(0)) %}" +
    "{% set sy = 0 if reset else (m.get('sy', 0) | float(0)) %}" +
    "{% set stt = 0 if reset else (m.get('stt', 0) | float(0)) %}" +
    "{% set sty = 0 if reset else (m.get('sty', 0) | float(0)) %}" +
    "{% set n = 0 if reset else (m.get('n', 0) | int(0)) %}" +
    "{% set sc = 0 if reset else (m.get('sc', 0) | float(0)) %}" +
    "{% set ch = 0 if reset else (m.get('ch', 0) | float(0)) %}" +
    "{% set cl = 0 if reset else (m.get('cl', 0) | float(0)) %}" +
    // Solve last night's fit: weighted least squares around the weighted
    // means, ridge 0.25 on the slope only.
    '{% set has_exp = w > 0 %}' +
    '{% set m1 = (st / w) if w > 0 else 0 %}' +
    '{% set my = (sy / w) if w > 0 else 0 %}' +
    '{% set c11 = stt - w * m1 * m1 + 0.25 %}' +
    '{% set kt = (sty - w * m1 * my) / c11 %}' +
    '{% set a = my - kt * m1 %}' +
    '{% set exp = (a + kt * t) if has_exp else 0 %}' +
    // Score today against the fit.
    '{% set off = y < 0.25 %}' +
    '{% set trusted = has_exp and n >= 10 and sc > 0 %}' +
    '{% set resid = (y - exp) if has_exp else 0 %}' +
    '{% set h = (1 / w + ((t - m1) ** 2) / c11) if has_exp else 0 %}' +
    '{% set z = (resid / (sc * ((1 + h) ** 0.5))) if trusted else 0 %}' +
    '{% set ec = ([ [resid, 3 * sc] | min, -3 * sc ] | max) if trusted else resid %}' +
    '{% set y_used = (exp + ec) if trusted else y %}' +
    '{% set sc_new = ([0.25, 0.9 * sc + 0.1 * 1.2533 * (ec | abs)] | max) if trusted else (([0.25, 1.2533 * (resid | abs)] | max) if (has_exp and n <= 1) else (([0.25, 0.9 * sc + 0.1 * 1.2533 * (resid | abs)] | max) if has_exp else sc)) %}' +
    '{% set in_range = (n < 5) or (not has_exp) or (((t - m1) | abs) <= 2 * ((c11 / w) ** 0.5)) %}' +
    // Drift accumulates only on in-range days and only once drift alerts are
    // eligible (an out-of-range day is a model gap, not a fault; warm-up sums
    // fired on the first eligible night).
    '{% set ch_new = ([0, ch + z - 0.5] | max) if (trusted and in_range and n >= 21) else ch %}' +
    '{% set cl_new = ([0, cl - z - 0.5] | max) if (trusted and in_range and n >= 21) else cl %}' +
    '{% set spike = trusted and in_range and z > 3.5 and y > exp * (1 + margin / 100) %}' +
    '{% set drift_up = trusted and in_range and n >= 21 and ch_new > 5 %}' +
    '{% set drift_down = trusted and in_range and n >= 21 and (not ch_new > 5) and cl_new > 5 %}' +
    "{% set alert = 'spike' if spike else ('drift_up' if drift_up else ('drift_down' if drift_down else '')) %}" +
    // Write the whole model. An off day (under 0.25 h) is stamped, never learned from.
    '{{ dict(v=1, w=((w if off else lam * w + 1) | round(4)), st=((st if off else lam * st + t) | round(4)), sy=((sy if off else lam * sy + y_used) | round(4)), stt=((stt if off else lam * stt + t * t) | round(4)), sty=((sty if off else lam * sty + t * y_used) | round(4)), n=(n if off else n + 1), sc=((sc if off else sc_new) | round(4)), ch=((ch if off else (0 if drift_up else ch_new)) | round(4)), cl=((cl if off else (0 if drift_down else cl_new)) | round(4)), d=today, y=(y | round(4)), e=(exp | round(4)), z=((0 if off else z) | round(4)), a=("" if off else alert), s=season) | to_json }}';
  return signed({
    id: automationUniqueId(prefix, 'runtime_learning'),
    alias: automationAlias(prefix, 'runtime_learning'),
    description: `${MANAGED} Nightly close: scores each zone's runtime against what its own history and today's weather predict, then updates the zone's runtime model. Silent while learning.`,
    mode: 'single',
    triggers: [{ trigger: 'time', at: '23:58:00', alias: 'Nightly close' }],
    conditions: [],
    actions: [
      {
        alias: "Read today's outdoor mean and the tuning helpers",
        variables: {
          t_raw: `{{ states('sensor.${prefix}_outdoor_daily_mean') }}`,
          lam: `{{ 1 - 2 / ((states('${globalEntityId('runtime_learn_days', prefix)}') | float(30)) + 1) }}`,
          margin: `{{ states('${globalEntityId('runtime_alert_margin', prefix)}') | float(20) }}`,
          today: "{{ now().strftime('%Y-%m-%d') }}",
        },
      },
      {
        alias: 'Skip the night when the outdoor mean is unavailable',
        condition: 'template',
        value_template: '{{ is_number(t_raw) }}',
      },
      {
        alias: 'Score and update each zone',
        repeat: {
          for_each: zones.map((z) => ({
            name: z.name,
            model: zoneEntityId('runtime_model', prefix, z.slug),
            runtime: zoneEntityId('runtime_today', prefix, z.slug),
            climate: z.climate,
          })),
          sequence: [
            {
              alias: 'Skip a day already learned, or a runtime that is unknown',
              condition: 'template',
              value_template: MODEL_READ + "{{ m.get('d', '') != today and (states(repeat.item.runtime) | float(-1)) >= 0 }}",
            },
            {
              alias: "Score today against last night's fit and write the zone's model (one template; see runtime-model.ts)",
              continue_on_error: true,
              action: 'input_text.set_value',
              target: { entity_id: '{{ repeat.item.model }}' },
              data: { value: nightly },
            },
          ],
        },
      },
    ],
  });
}

export function watchdogAutomation(prefix: string): Record<string, unknown> {
  const engineEntity = 'automation.' + automationAlias(prefix, 'engine').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
  return signed({
    id: automationUniqueId(prefix, 'watchdog'),
    alias: automationAlias(prefix, 'watchdog'),
    description: `${MANAGED} Alerts when the schedule engine automation is off or unavailable for 5 minutes.`,
    mode: 'single',
    triggers: [
      { trigger: 'state', entity_id: engineEntity, to: ['off', 'unavailable'], for: { minutes: 5 }, alias: 'Engine down' },
    ],
    conditions: [],
    actions: [
      {
        alias: 'Notify all admins via persistent notification',
        action: 'persistent_notification.create',
        data: {
          title: 'Climate schedule engine is down',
          message:
            'The Climate: schedule engine automation is off or unavailable. Zone schedules are not being applied - your thermostats hold their last setpoints (their own app schedules still work).',
        },
      },
    ],
  });
}

export function runtimeAlertAutomation(prefix: string, zones: ZoneRef[]): Record<string, unknown> {
  const numbers =
    MODEL_READ +
    "{% set ran_h = m.get('y', 0) | float(0) %}{% set exp_h = m.get('e', 0) | float(0) %}{% set miss_h = m.get('sc', 0) | float(0) %}";
  return signed({
    id: automationUniqueId(prefix, 'runtime_alert'),
    alias: automationAlias(prefix, 'runtime_alert'),
    description: `${MANAGED} Reads each zone's nightly verdict and notifies when a zone ran far outside what its own history and the weather predict, or has drifted for days. Silent while learning.`,
    mode: 'single',
    triggers: [{ trigger: 'time', at: '23:59:00', alias: 'After the nightly close' }],
    conditions: [],
    actions: [
      { alias: "Today's date", variables: { today: "{{ now().strftime('%Y-%m-%d') }}" } },
      {
        alias: 'Check each zone',
        repeat: {
          for_each: zones.map((z) => ({
            name: z.name,
            slug: z.slug,
            model: zoneEntityId('runtime_model', prefix, z.slug),
          })),
          sequence: [
            {
              // Only strings leave this step: a number here could be re-typed
              // by Home Assistant's native parsing (see learningAutomation).
              alias: "Read the zone's verdict",
              variables: {
                verdict: MODEL_READ + "{{ m.get('a', '') }}",
                learned: MODEL_READ + "{{ m.get('d', '') }}",
              },
            },
            {
              alias: 'Only tonight, and only when the close raised something',
              condition: 'template',
              value_template: "{{ learned == today and verdict != '' }}",
            },
            {
              alias: 'Notify',
              action: 'persistent_notification.create',
              data: {
                // One notification per zone: a new verdict replaces the last
                // one instead of stacking.
                notification_id: `${prefix}_runtime_{{ repeat.item.slug }}`,
                title:
                  "{{ 'HVAC running high' if verdict == 'spike' else ('HVAC runtime drifting up' if verdict == 'drift_up' else 'HVAC runtime dropped') }}",
                message:
                  numbers +
                  "{% if verdict == 'spike' %}{{ repeat.item.name }} ran {{ ran_h | round(1) }}h today vs ~{{ exp_h | round(1) }}h expected from its own history and today's weather (a typical miss is {{ miss_h | round(1) }}h). Worth a look (filters, doors, refrigerant).{% elif verdict == 'drift_up' %}{{ repeat.item.name }} has been running above what its history and the weather predict for several days in a row (today {{ ran_h | round(1) }}h vs ~{{ exp_h | round(1) }}h). Check the filter and refrigerant, and whether anything changed.{% else %}{{ repeat.item.name }} has been running well below what its history predicts for several days (today {{ ran_h | round(1) }}h vs ~{{ exp_h | round(1) }}h). If the unit is fine, its running sensor or power feed may have stopped counting.{% endif %}",
              },
            },
          ],
        },
      },
    ],
  });
}
