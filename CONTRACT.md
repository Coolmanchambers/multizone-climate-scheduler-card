# MZCS CONTRACT.md - v2.0 (schedules per thermostat mode)

The naming/schema contract. Everything in the card, wizard, differ, and engine builds against
this file. Changes after freeze require a version bump + migration note.

**v2.0 (0.8.0-beta.7): one schedule per zone x thermostat mode; seasons retire.** Each zone has
`schedule.{prefix}_{zone}_{mode}` for `heat`, `cool` and `heat_cool` (`zones[].modes` narrows
the list; `[]` = none), plus `_holiday` twins on off-peak installs. The engine and room control
follow the thermostat's LIVE mode: in a listed mode they read that mode's schedule; in any other
mode (off, auto, dry, fan) they write nothing. Neither ever sets the mode. While that schedule is `off` (an Off period with more than
5 minutes left; never unavailable or missing) both clear the marker, and room control its hold, so an equal block after it applies again. Marker
`<mode>|<block>|<mode>|<cool>|<heat>`. Runtime learning keys its reset on the live mode (a
switch between heat, cool and heat_cool restarts it; off/dry/fan keep the recorded mode; a model
learned under an old season name keeps its history). Retired and deleted on the first Apply:
every `schedule.{prefix}_{zone}_{season}` and its twin, `input_select.{prefix}_season`,
`input_select.{prefix}_season_mode`, `input_number.{prefix}_season_confirm_days`,
`input_number.{prefix}_season_dwell_days` and `sensor.{prefix}_next_block`. **Migration:** at
plan time each mode schedule is seeded (creation-only `meta`) from the zone's old season with
the most minutes in that mode (tie = config order); heat or cool with no such season take the
season with the most heat_cool time and its heat or cool temperatures; rows lacking the
temperatures a mode needs (and `off` rows) are dropped, which leaves "no block" there; each twin
seeds from the same season's twin. `seasons:` in the card config now only names the old
schedules to read and delete. **Apply safety:** an Apply that updates or deletes downloads a
complete snapshot first and refuses without it (format: `docs/apply-snapshot.md`); every created
schedule is read back and compared to its seed; a create or update failure restores every
updated automation and removes the creates; a delete failure stops deleting and keeps
everything created and updated. Every install plans Updates for the engine, room control and
runtime learning (signatures move).

**v1.2 (2026-08-26, message-only - no behaviour change):** added the config-migration policy
pointer to §6 and made the uniqueness of `seasons[].key` normative. `buildDesired` refuses season
sets whose keys COLLIDE - duplicate keys, or two-plus seasons with no key at all, when at least
one zone exists to collide in - with a message naming the real cause. Every such config already
failed at v0.7.1 with "rename the conflicting zone or season", advice that could not help.
Everything that provisioned at v0.7.1 still provisions: a single keyless season (measured: it
converges), distinct unusual keys (`null` beside absent, numbers, booleans), and zero-zone
configs, which emit no schedule ids to collide. No object shapes changed and no signature moved.

**v1.1 (2026-08-24, no migration needed):** synced §5's inventory to what the code actually
provisions (added the applied-block marker, per-zone k, theme, and the outdoor-temperature
chain; recorded the runtime-learning automation), marked the season recommender and comfort
steering (§7b) as deferred post-v1, simplified the shipped watchdog/alert descriptions to
match the code, added Adopt to §8's taxonomy, and corrected day-key names in §2. All changes
are contract-side: they document shipped v0.7.0 behavior; no object shapes changed.

## 1. Identity

- Card: **Multi-Zone Climate Scheduler Card** · type `custom:multizone-climate-scheduler-card`
- Repo: `Coolmanchambers/multizone-climate-scheduler-card` (public, MIT)
- Bundle: `dist/multizone-climate-scheduler-card.js` (ES2022 - Lit 3 requires it)
- Label on every provisioned object: `mzcs`. **No automation category is assigned** - category
  assignment is deferred post-v1 (§5). An earlier draft of this line promised one; the code never
  set it, and §5 is the section that governs.
- Entity prefix: user-chosen in wizard, default `climate` (examples below use it).
  **Namespace rule for multiple instances:** ids are `{prefix}_{zone}_{class}`, so prefix
  `climate` + zone `house_x` and prefix `climate_house` + zone `x` are the SAME ids. No prefix
  may equal another instance's prefix + `_` + the head of one of that instance's zone slugs;
  the card cannot see another instance's config, so this is a user rule, not a guard
  (backlog 56).

## 2. Zones and day-type granularity

- 1-4 zones. Zone key = slug of display name (`upstairs`, `downstairs`, `studio`).
- Per zone x season, day granularity is one of:
  - `all` - one block set (keys: `all`)
  - `wdwe` - two sets (keys: `wd`, `we`)
  - `days` - seven sets (keys: `monday`..`sunday`)
- Granularity transitions (wizard, via differ): expand = clone current values into new sets
  (all→wdwe: both get copy; wdwe→days: mon-fri get wd, sat-sun get we). Collapse = survivor set
  (days→wdwe: mon survives as wd, sat as we; →all: wd/mon survives). Preview always shows the
  survivor choice; surplus objects deleted only after confirm.

## 3. Block schema

```
block = { time: "HH:MM", name: string, mode: "cool" | "heat" | "heat_cool" | "off",
          cool_temp: number|null, heat_temp: number|null }
```
- Season carries a default mode; blocks may override.
- `heat_cool` requires both temps (cool_temp = target_temp_high, heat_temp = target_temp_low).
- Ordering: blocks sorted by time; last block of the day rules until the first block next day
  (midnight wrap).

## 4. Schedule storage - DECIDED (S1): native `schedule` helper per zone x season

> **Superseded by v2.0:** read "season" as "thermostat mode" below: one
> `schedule.{prefix}_{zone}_{mode}` per zone x heat/cool/heat_cool, and the engine follows the
> thermostat's live mode instead of `input_select.{prefix}_season`.
>
> **Schedule page (v2.0).** The card shows one tab per mode the zone schedules (`zones[].modes`),
> opening on the thermostat's live mode, which carries a "now" dot. With the thermostat in any
> other state (off, auto, dry, fan, unavailable) it opens on the first tab and says the schedule
> is not in use. Each tab edits its own `schedule.{prefix}_{zone}_{mode}` (and, on a Custom
> holiday source, that mode's twin); the block editor shows only the temperatures that mode
> uses. Unsaved edits pin their tab: neither a tab tap nor a live mode change swaps the schedule
> out from under them. The "in force" line and room holds read the LIVE mode's rows, whatever
> tab is on screen. A `modes: []` zone shows "No schedule for this zone" and nothing to edit.
> There is no season picker, season reminder or season setting in the card or its editor.

**One `schedule.{prefix}_{zone}_{season}` entity per zone x season** (e.g.
`schedule.climate_upstairs_summer`). Verified against HA docs 2026-08-23: schedule blocks carry
custom data ("a mapping of attribute names to values, added to the entity's attributes when the
block is active") and the entity exposes `next_event`.

- Blocks stored as weekly time RANGES with data `{block: name, mode, cool_temp, heat_temp}`.
  Our instant-based blocks convert to contiguous ranges (block time → next block time); the
  overnight tail splits at midnight (…-24:00 + 00:00-…). Converter: `src/lib/schedule-ranges.ts`
  (pure, unit-tested).
- Because ranges are contiguous the entity is always `on`; the ENGINE TRIGGERS are:
  (1) attribute change on the active season's schedule entities (block data + next_event change
  at every boundary), (2) `input_select.{prefix}_season` change, (3) HA start, (4) a
  time-pattern safety tick (15 min) that reasserts the current block idempotently (also covers
  automation reloads), (5) a zone's enable edge (§7c instant resume).
- Granularity (`all`/`wdwe`/`days`) is a UI/wizard concept only: the editor writes identical
  blocks to every day in a set. Collapse/expand transitions rewrite day ranges per §2.
- Card tuning UI + wizard write via the `schedule/update` websocket (same command the core
  helpers UI uses). HA's native weekly-grid editor remains usable as a second editing surface.
- Sensor schedules (§7b) use the same model: `schedule.{prefix}_{zone}_sensor_schedule`, data
  `{sensor: entity_id | "thermostat"}`.

Per-value helpers (rejected Option B) are archived in the home-assistant project spec §12;
global tunables remain individual helpers (§6).

## 5. Provisioned inventory (per current config: 3 zones, 2 active seasons)

Display names are prefix-derived (`Climate ...` for the default prefix) so two card instances
never collide in HA's name→object_id slugification (S12c incident rule).

**Per zone:**
- `timer.climate_<zone>_fan` + automation "Climate: <Zone> fan timer finished"
- `binary_sensor.climate_<zone>_running` (template; from hvac_action, or - when the zone
  configures `power_entity`, 0.7.7 item 29 - an OR of power-above-threshold and an hvac-active
  setpoint-delta check, for brands that never expose hvac_action - in `heat_cool` only the
  power branch applies, the setpoint being a pair; the choice is CREATION-only
  meta, never compared) [adopted if pre-existing]. **Item 66 (release after 0.7.9):** the
  thresholds are helper reads (`input_number.climate_run_power_w` 100 W, `_run_delta_deg` 1°,
  `_run_trend_rate` 0.5 °/h - created once when any zone has a power sensor; per-zone
  `zones[].running` overrides bake literals at creation), a kW power sensor is scaled to watts
  from its unit at creation, and the delta branch also requires the zone's
  `sensor.climate_<zone>_room_trend` state - a provisioned `statistics` helper (characteristic
  `change`, window `features.run_trend_minutes` as `max_age`, default 15 min, class
  `room_trend`) over `sensor.climate_<zone>_room_temp` (class `room_temp`, a template sensor
  mirroring the thermostat's `current_temperature` in the install's unit; Home Assistant's
  helper flows take sensor sources, not climate attributes) - converted to °/h with the
  window baked into the running template - to be at least the rate toward setpoint. A
  missing trend sensor fails the rate test (under-count, never a fabricated run); rate 0
  counts a flat room too.
- `sensor.climate_<zone>_runtime_today` (history_stats; feeds today's figure and the learning
  automation. Home Assistant removes this entry by itself when the running sensor it reads is
  deleted (helper source-entity tracking), so deleting a running sensor plans BOTH as creates
  and the executor treats the vanished entry as already removed, never as a manual job. The runtime drawer's PAST days come from the running sensor's raw recorder history
  - history_stats entries carry no state_class, so they have no long-term statistics to read)
- `sensor.climate_<zone>_runtime_mirror` (template mirroring runtime_today's value with
  `state_class: measurement`, added post-v0.7.2: it exists solely so long-term statistics accrue -
  a day's runtime is that day's LTS max. Additive; the permanent 30-day/seasonal view reads it
  once enough history exists)
- `sensor.climate_<zone>_runtime_expected` (template: today's expected hours solved from the
  zone's runtime model, engine v2 / 0.7.17; the pre-0.7.17 `_expected_runtime` (k x CDD) is
  retired and deleted on the next Apply - template bodies are compared on name only, so a new
  formula needs a new id)
- `input_text.climate_<zone>_applied_block` (engine hold marker)
- `input_text.climate_<zone>_runtime_model` (engine v2 / 0.7.17: the zone's learned runtime
  model as one JSON blob, cap 255 - exponentially weighted least-squares sums for `hours =
  baseline + slope x scaled outdoor mean`, a robust residual scale, two CUSUM accumulators,
  the last learned date, last night's verdict and the season it learned under (a season switch
  restarts learning); written nightly by the runtime close, read by
  the alert automation, the expected-runtime template and the card. Reference arithmetic:
  `src/lib/runtime-model.ts`. The pre-0.7.17 `input_number.climate_<zone>_k` is retired and
  deleted on the next Apply)
- `input_boolean.climate_<zone>_enabled` (kill switch, §7c)

**Per zone x mode (v2.0):** `schedule.climate_<zone>_<mode>` for each of heat, cool,
heat_cool in `zones[].modes` (absent = all three), schedule storage per §4.

**Global:**
- ~~`input_select.climate_season`, `input_select.climate_season_mode`,
  `input_number.climate_season_confirm_days`, `input_number.climate_season_dwell_days`~~
  retired in v2.0 (deleted on the first Apply)
- `input_number.climate_dev_green_max` (2), `input_number.climate_dev_amber_max` (4)
  (**units, item 51:** every degree-valued helper - these two and `steer_max_offset` - takes its range, seed and unit from the
  install's units: `units:` in the config, default F (never Home Assistant's unit system on
  its own - a metric HA driving °F thermostats exists, and an Update that re-ranges a live
  helper clamps its value); Celsius: green 1/1-6, amber 2/1-8, offset 3/1-6; the outdoor and
  room-temp sensors are written in that unit and the runtime model scales its feature around 24 C (per 5 C) instead of 75 F (per 10 F)
  instead of 75)
- `input_number.climate_runtime_alert_margin` (20 since 0.7.17, was 35: now a relative floor
  under the standardised-residual rule, not the rule itself; existing helpers keep their value),
  `input_number.climate_runtime_alert_days` (3) [reserved: consecutive-days alert is post-v1],
  `input_number.climate_runtime_learn_days` (30; since 0.7.17 the model's memory, forgetting
  factor `1 - 2/(days+1)`). `input_number.climate_cdd_base` (75) is retired in 0.7.17 and
  deleted on the next Apply.
- `input_text.climate_theme` (card theme token)
- `input_text.climate_off_peak_paused_on` (ISO instant meaning "off-peak paused for this
  day"; empty otherwise) - created ONLY when `features.off_peak_entity` is configured (added
  0.7.5, item 7; additive). **Retired in 0.7.12:** `input_number.climate_off_peak_offset`
  (0.7.5 - 0.7.11, the comfort offset) is no longer desired; the class stays in the naming
  table so the registry reader still recognises it and the next Apply plans its Delete
  (managed, snapshot-logged, §8; the signature/pristine gate applies to automations only).
- **Per zone, off-peak installs only (item 63, release after 0.7.9):**
  `input_select.climate_<zone>_holiday_source` (class `holiday_source`; options `Weekday rows`
  / `Weekend rows` / `Monday`..`Sunday` / `Custom`; Home Assistant selects the first at
  creation, which is the pre-existing behaviour; spec = name + options, state never written by
  provisioning) and, **per zone x season**, `schedule.climate_<zone>_<season>_holiday` (class
  `zone_holiday_schedule`; name-only spec like every schedule; seeded from the season seed
  week; the card keeps it equal to the rows the select names, or leaves it alone for
  `Custom`). See §7d.
- ~~`sensor.climate_next_block`~~ retired in v2.0 (it read the season select; nothing else
  referenced it; the card computes its next-block line locally)
- `sensor.climate_outdoor_temp` (template from the configured weather entity) +
  `sensor.climate_outdoor_daily_mean` (statistics mean, 24h window) - the runtime learning chain;
  creation is skipped with a note when no weather entity is configured, but both are always
  DESIRED so an existing pair is never planned for delete

**Automations (label `mzcs`):**
- "Climate: schedule engine" (block transitions → climate.set_temperature, single or heat_cool dual
  range; never the mode since v2.0; per-zone enable + applied-block-marker + standby-preset gates;
  15-min safety tick). The standby gate is configurable via
  `features.eco_preset` (default `'eco'` = original behavior and byte-identical to the 0.7.0
  generator; a string names a different preset; `false` removes the gate). With
  `features.off_peak_entity` configured (0.7.5, item 7) the engine resolves which schedule a
  zone follows today (§7d) and applies that block AS WRITTEN. (0.7.5 - 0.7.11 it also shifted
  the applied setpoints toward comfort by an offset helper on a shared adjustment step, with
  an `|op<adj>` marker suffix; both retired in 0.7.12, maintainer decision 2026-09-07.)
  **Marker (0.7.7; first field is the live mode since v2.0):** `<season>|<block>|<mode>|<cool>|<heat>` - the block's CONTENT, not its
  name alone, so a season switch or a same-named block with different setpoints applies at the
  next trigger while a manual thermostat change still holds until the next block. The gate
  also refuses an `unavailable`/`unknown` thermostat (a skipped service call is not "applied"),
  and (until room control) with steering on it kept a zone whose thermostat was not yet cooling. Both changed the
  engine signature deliberately in 0.7.7: every install plans one engine Update (and one
  runtime-learning Update, see below).
  **Single-target writes (release after 0.7.9, item 62; the mode call left in v2.0):** the mode was set first, only when the
  thermostat is not already in it (then the engine waits up to 15 s for it to report the mode),
  and the temperature goes in its own call - a combined call made a SmartThings/Samsung
  mini-split restore its remembered setpoint. **Skip-gate term list, in order:** enabled, block
  present, thermostat available, marker differs, standby preset, [room control removes its zones from the loop
  instead of adding a term], [`zones[].guard_entity` configured anywhere: the zone's guard is on -
  item 44]. (The off-peak hold term of 0.7.10, item 65, left with the marker's `|op` part in
  0.7.12.) Every emitted variant is pinned as an exact string.
- "Climate: <Zone> fan timer finished" (per zone; stands down while the configured fan-guard
  helper is on; since the release after 0.7.9 sends `fan_mode: off` only when the thermostat
  lists it, `auto` when it lists that instead, nothing otherwise - item 51)
- "Climate: runtime learning" (engine v2 / 0.7.17: the nightly close at 23:58. Per zone: read
  the model blob and today's runtime, skip a day already learned or an unknown runtime, solve
  last night's fit, score today (standardised residual with leverage, winsorised update of the
  scale, two-sided CUSUM), decide the verdict, write the whole blob back with today's date. An
  off day (under 0.25 h) is stamped, never learned from. Skips the whole night when the outdoor
  mean is unavailable. Drift accumulates only on in-range days and only from the 21st learned
  night; a season switch resets the model. Alerts only after 10 learned nights (spike) / 21 (drift); the 5-sample
  chip warm-up, the ridge, the 3.5-sigma spike rule and the CUSUM slack 0.5 / threshold 5 are
  code constants, pinned exactly in the tests)
- "Climate: runtime anomaly alert" (23:59: reads each zone's verdict for today from its model
  blob and sends a persistent notification - "HVAC running high", "HVAC runtime drifting up" or
  "HVAC runtime dropped" - with notification_id `<prefix>_runtime_<zone>` so a zone's newest
  verdict replaces its last; iOS actionable/snooze is post-v1)
- "Climate: engine watchdog" (alert when the engine automation is off/unavailable 5 minutes)
- "Climate: season recommender" - **deferred post-v1** (needs per-season forecast-threshold
  helpers not yet in this contract; its helpers above are provisioned as reserved)

**Registry assignment:** all objects → label `mzcs` (the sole managed-marker). Area and
category assignment: deferred post-v1.

## 6. Card config schema (YAML shape the editor produces)

```yaml
type: custom:multizone-climate-scheduler-card
prefix: climate
zones:
  - entity: climate.upstairs_thermostat
    name: Upstairs
    room_sensors: [sensor.bedroom_3_temperature, ...]
    # room_sensors rows also accept {entity, name, last_seen} - last_seen names an
    # optional timestamp companion that joins that row's stale check and shows an age
    # power_entity: sensor.upstairs_hvac_power   # optional (W): running detection for
    #                               # brands without hvac_action; creation-only meta (§5)
    # guard_entity: input_boolean.upstairs_dr_hold   # optional: the engine stands down for
    #                               # this zone while it is on (item 44; engine gate term)
    # running: { power_w: 250, delta_deg: 2, trend_rate: 1 }   # optional per-zone overrides
    #                               # of the running-detection helpers (item 66; creation meta)
    # modes: [heat, cool, heat_cool]   # optional (v2.0): which modes get a schedule;
    #                               # absent = all three, [] = none (the card never writes it)
  - entity: climate.downstairs_thermostat
    name: Downstairs
# seasons: / season_switch:     # v2.0: upgrade-only. An upgraded config keeps them so Apply can
#                               # find the old season objects (seeds, then deletes). Nothing
#                               # else reads them and the editor no longer writes them.
# units: C                    # optional (item 51): F (default) | C - degree-valued helper
#                             # ranges/seeds/units, outdoor + room-temp sensor units, learning
#                             # fallback, largest room-control correction
# features.run_trend_minutes: 15   # optional (item 66): the room-trend window (creation meta)
weather_entity: weather.forecast_home   # optional; enables runtime learning and the anomaly alert
features: { fan_timer: [15, 30, 60], anomaly_alerts: true, fan_guard: input_boolean.hvac_fan_guard }
# features.eco_preset: 'away'   # optional: standby preset the engine respects ('eco' default;
#                               # false disables the stand-down gate)
# features.off_peak_entity: binary_sensor.off_peak_today   # optional (0.7.5, §5): ON = today
#                               # is off-peak; each zone runs its holiday-source rows (§7d)
#                               # (features.off_peak_offset: ignored since 0.7.12)
# features.steering: true       # optional (§7b): room control objects + automations
# display: { last_seen: always, ageing_minutes: 45, stale_hours: 3 }   # optional, presentation
#                               # only - never reaches the engine or any provisioned object
```
`fan_guard` is optional. `room_sensors` per zone drives the read-only deviation chips.

`zones[].modes` (v2.0) must be a list drawn from `heat`, `cool`, `heat_cool`; anything else is a
config error, not a guess. `seasons[].key` (upgrade-only since v2.0) is REQUIRED and is refused,
not guessed, when absent: it is the permanent id baked
into entity names, so deriving one would move an existing install's provisioned objects. Config
shapes that have changed, and the rules governing future changes, are in
[`docs/config-compatibility.md`](docs/config-compatibility.md) - old shapes stay readable forever
(R1), the reading bundle ships before the writing one (R2), and a migration may not perturb
`buildDesired` output or automation signatures (R3).

## 7. Reference data - REMOVED (privacy, 2026-08-25)

This section held the maintainer's actual per-floor, per-season schedules from the original
onboarding: wake, away, pre-cool, evening and sleep times for a specific occupied house. It was
reference material only - a fresh install seeds a generic single "Day" block per season
(`src/lib/default-schedules.ts`) - so it has been removed rather than sanitised. The original
is retained privately.

Nothing in the card, the contract, or the tests depends on those values.

## 7b. Room control (replaces 0.7.5 comfort steering)

Enabled via `features.steering: true` (absent/false = off, and the generated output stays
byte-identical to an install without it). The key keeps its old name.

The scheduled targets apply to the selected room. Command = target + thermostat reading -
room reading, the difference clamped to `steer_max_offset` and never above 5 F / 3 C, then
rounded to the setpoint step and clamped to the thermostat's range. A drifting difference
moves one step at most every 5 minutes. The mode is **never** written.

**Per zone:** `input_select.climate_<zone>_target_room` ("Thermostat" + one option per
configured room sensor) and `schedule.climate_<zone>_sensor_schedule` (block data
`{sensor: <entity_id> | "thermostat"}`, blocks identical across all 7 days).
**Per zone with room sensors:** `input_text.climate_<zone>_room_state` (automation memory,
JSON; `x` is the reason shown on the card), `input_text.climate_<zone>_room_hold` (JSON
`{h, c, until}`), and the automation `climate_mzcs_room_<zone>`.
**Global:** `input_number.climate_steer_max_offset`.

**Ownership:** the room automation is the zone's only thermostat writer; the engine omits
that zone from its loop. It writes nothing while the zone is disabled, guarded, offline, in
the standby preset, without a block, in a different mode than the block, in an `off` block,
with a Heat·Cool gap under 3 F / 1.5 C, or when the target is out of the thermostat's reach.
Enable, guard and preset are read again immediately before each write.

**Sensor rules:** silent = no report for 15 minutes into a heating or cooling run, or 65
minutes otherwise; a reading outside 40-110 F (4-43 C) is ignored. Both fall back to the
plain target. A briefly unreadable sensor keeps the last command unless the target changed.

**One command at a time:** nothing else is sent until the thermostat reports the last command.
It is retried once after 5 minutes; 5 minutes later it is given up as not confirmed. A target,
room or fallback change waits for that, then the current answer is written. A command for a mode
the zone has left is dropped, never retried, and the current answer is computed at once. A
given-up command (same values, same mode) is not sent again, also not by a new block; switching
the zone off and on forgets it, so the current answer is written once, however fast the toggle.
A pending command outside the thermostat's current limits is computed again, not retried. An
unreadable or unavailable thermostat keeps the unreported command, so recovery does not send it
again. The command never differs from the target by more than the cap, after rounding to the
setpoint step. Stored numbers keep 1 decimal.

**Hands:** a setpoint that is neither the last command sent nor what showed when it was sent
becomes a hold until the next block and selects "Thermostat", also while a command is pending.
With nothing pending, only the last command sent counts as its own: arriving late, even after it
was given up, it is its confirmation.

**Card:** +/- on an enabled room-controlled zone never writes the thermostat. It stores a
hold, or, while the zone is stood down, does nothing and the card says why.

**Migration:** whenever a room automation will exist after Apply (created, adopted or already
there), Apply first writes the current engine (whatever the preview listed it as) and deletes
`climate_mzcs_steering`. **Two writers are never allowed:** Apply refuses, with the reason, if
the engine, the old steering automation or a room automation to be created is customized, or if
the engine or the old steering automation cannot be read. A customized engine is refused whether
or not it names a room-controlled thermostat, because it can drive one by area or label. The
engine is logged in full before it is rewritten. If a room automation then cannot be created, the
automations this Apply created are removed and the previous engine is put back. If one cannot be
removed, the engine is written to cover only the zones whose room automation is gone, and the
leftover is logged.

**Preflight:** before writing anything, Apply reads each zone's room automation. A read that fails
(other than "not found") refuses the whole Apply.

**Handing a zone back:** removing its room sensors, or turning steering off, deletes the room
automation FIRST. The engine schedules that zone again only once the automation is confirmed
gone; if it is customized or the delete fails, the engine is written without the zone, the zone's
helpers and schedules that the automation reads are kept, both are logged, and Apply reports
failure.

## 7d. Off-peak holiday source - **SHIPPED in the release after 0.7.9 (item 63)**

(Since v2.0 read "mode" for "season" in this section: each mode schedule has its own twin.)

Per zone, never global; per zone only, not per season (maintainer decision 2026-09-07). On an
off-peak day (the `features.off_peak_entity` entity is `on` and today is not paused) a zone
whose `holiday_source` select is not `Weekday rows` follows its
`schedule.<prefix>_<zone>_<season>_holiday` **as written** - provided that schedule has a
current block (an empty Custom schedule falls back to the season schedule). A zone left on
`Weekday rows` runs its season rows, as written. (Until 0.7.11 a `Weekday rows` zone also got
the comfort offset; 0.7.12 retired the offset for every choice.)

The engine can only read a schedule entity's current block, so the choice is realised as a
real schedule entity. The **card** derives it for every choice but Custom (Weekday rows = a
day-for-day mirror; Weekend rows = Saturday on all seven days; a named day = that day on all
seven) and re-syncs it after every Save of the season schedule, after Apply, when the select
changes, and as a drift check when the gear settings open (strict read, write only on
difference, Custom never touched). The **engine** (and each room automation, so it
on a holiday targets the holiday block) resolves the schedule per zone in one shared step:
`op_day` (day entity on and not paused), `hol_id`, `hol` (op_day and select not default and
the holiday schedule has a block), `sched` (holiday id when `hol`, else the season id). The
holiday schedules join the engine's schedule-state trigger. The marker is the default
`<season>|<block>|<mode>|<cool>|<heat>` on every install: a holiday block differs by content.

**Declared signature moves (R3, 0.7.10):** every install with `features.off_peak_entity` plans
ONE engine Update; an install with off-peak AND steering plans ONE steering Update as well.
Installs without off-peak are byte-identical (pinned).

**Declared moves (0.7.12, offset retired):** every install with `features.off_peak_entity`
plans ONE engine Update (adjustment step, `|op` marker part and the item-65 hold term removed;
description rewritten), plus ONE Delete (`input_number.<prefix>_off_peak_offset`) on an install
that was provisioned before 0.7.12 and therefore still carries that helper. The steering
automation does not move (the shared resolution step is unchanged). Installs without off-peak
are byte-identical, the legacy off-peak sentence in their engine description included: it is
part of the pinned default and moves only with the next intentional default change. After the
Update each enabled zone's stored marker (`...|op<adj>`) differs from the new one once, so the
engine re-writes the current block per zone at its next trigger: the block's written values.
On a normal day, or for a zone following holiday rows, that is what the thermostat already
holds; a zone on `Weekday rows` whose last apply carried a non-zero offset moves back by that
offset once (the retirement taking effect). A hand change made during the current block is
released by that one re-apply, like any block transition.

Pausing off-peak for the day means "treat today as a normal day": every zone goes back to its
normal rows until midnight; the chip confirms before pausing. Switching a zone away from
`Custom` rewrites its holiday rows from the season rows (the card confirms first). Removing
`features.off_peak_entity` un-desires the holiday schedules like every other off-peak object:
the next Apply deletes them, Custom rows included, snapshot-logged first (§8).

## 7c. Kill switch (PRODUCT REQUIREMENT - final build)

Per zone: `input_boolean.{prefix}_{zone}_enabled` (class `zone_enabled`) + a "Card control · all
zones" master row in the gear settings. **Off = the engine stands down for that zone and nothing is written to its thermostat.** The
thermostat holds its last setting (or follows its own app schedule, if one is still set there).
This is the user's escape hatch during setup, testing, or any issue.

Invariants the wizard and engine MUST uphold:
1. **Every configured zone always has its toggle** - the wizard creates it with the zone and
   deletes it with the zone (zone_enabled is part of the standard desired inventory).
2. **Born disabled.** input_boolean creation defaults to off; provisioning NEVER enables a
   zone. A fresh install or newly added zone does nothing to the house until the user
   explicitly turns it on. Since the release after 0.7.9 the executor switches a freshly
   created zone switch OFF explicitly (item 51): Home Assistant restores an `input_boolean`'s
   last state for seven days, so a switch re-created under an id deleted by hand a few days
   earlier came back ON. Creation only; no later code path writes it.
3. **Reconfiguration never flips toggles.** The differ's zone_enabled spec carries config only
   (name) - never state - so no wizard apply, rename, or granularity change can silently
   enable or disable scheduling. (Guarded by a unit test.) One exception: a room-controlled zone
   that LEAVES the config (removed or renamed) is switched off first. Its room automation is the
   only record of the zone, so it is deleted last, after the zone's other objects.
4. **Engine gates per zone** on the boolean at every trigger; the enable edge is itself an
   engine trigger for instant resume.
5. **Resume order:** enabling clears the zone's applied-block marker BEFORE the boolean flips
   (the engine fires on the edge; clearing after races it - found via prod trace 2026-08-23).
6. Disabled zones keep everything else working: fan chips, room strip, schedule viewing and
   editing - only automatic setpoint application stands down.

## 8. Universal change-set rule

Every wizard apply (first run or any later structural edit) = diff → categorized preview
(Create n / Adopt n / Update n / Delete n highlighted individually / Unchanged n, exact names) →
explicit confirm → freshness gate (replan against the live registry; refuse on drift) →
ordered apply with rollback list → verify replan. No silent writes, ever. Adopt labels only;
a divergent display name then converges via an explicit Edit on the following apply.
Unchanged may carry an annotated row, `kept (foreign integration)`: a managed sensor no longer
desired whose config entry belongs to another integration is never planned for deletion (the
executor would refuse it), so it is listed as kept and the install still reads all-Unchanged.
`input_text` helpers carry their cap in the spec (`max: 255`, since the release after 0.7.7);
helpers created earlier at Home Assistant's default 100 plan exactly one Update each, once.

## 8b. Competing-writer scan (advisory, added post-v0.7.2)

The card's dry-run also runs an advisory read-only sweep of `automation.*` and `script.*` for
anything else writing to a managed zone. It reads: stored configs via
`GET config/automation/config/<id>` and `GET config/script/config/<object_id>`, entity registry
entries via `config/entity_registry/get_entries`, and (only when a zone's area must be inherited
from its device) `config/device_registry/list`. It writes nothing, provisions nothing, and its
result never gates Apply or alters the plan. It is not part of the provisioned inventory or the
change-set rule above.

## 9. Non-goals (v1)

Card never executes schedules (backend automations do). No vendor temp-sensor access (API
limitation). Segment detail (tap a day) reads raw recorder history and ends where the purge
does; daily totals beyond that window come from the runtime mirror's long-term statistics
(shipped: mirror 0.7.3, 30-day view after 0.7.7) and carry no per-run detail.
Mini-split hero parity (zone on hold). Graph-based schedule editor (v1.x backlog, kneave/climate-scheduler MIT
patterns).
