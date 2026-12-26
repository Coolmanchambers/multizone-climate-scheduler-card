# Changelog

All notable changes to the Multi-Zone Climate Scheduler Card are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/); versions follow
[Semantic Versioning](https://semver.org/).

## [0.8.0] - unreleased

Everything since 0.7.17. The beta entries below have the detail.

### Upgrading
**Read [docs/upgrade-beta7.md](docs/upgrade-beta7.md) before the first Apply.** No config edits are needed. The first Apply creates a schedule per zone and mode, filled from your season schedules (hand-edited rows included), updates the schedule engine and runtime learning, and deletes the season objects. It downloads a snapshot of everything first. A second preview should be all Unchanged. From beta.8: one Apply, which updates the schedule engine and each room-control automation. Nothing is created or deleted.

Two things behave differently straight away: an `off` block no longer turns a thermostat off (nor does the next block turn it back on), and the card no longer changes the thermostat's mode when the season changes.

### Added
- **A round-dial screen for every zone**, and it is the only layout: a home screen of zone tiles, a dial with the setpoint, room sensors with the age of their last report, and Mode, Eco, Fan, Schedule and History under it. A saved `layout:` is ignored.
- **A Schedule page you edit by touch.** One row of temperature bubbles per day: tap one to change its time or temperature, add, remove, or copy a day to every day. Edits save on their own. Off periods show and can be edited.
- **Room control** (`features.steering`, optional): pick a room, by hand or by time of day, and the schedule's temperatures apply to that room. Works in heat, cool and heat-cool. It replaces cool-only comfort steering.
- **A snapshot before every Apply that updates or deletes anything.** Apply refuses to run without it.
- **The upgrade preview warns about a thermostat an old `off` block has turned off**: it stays off after Apply until you turn it on.
- `zones[].modes`: which modes a zone has schedules for.

### Changed
- **One schedule per thermostat mode; seasons are gone.** Each zone has a Heat, a Cool and a Heat Cool schedule, and the thermostat's own mode picks the one in force. The card never changes the mode.
- **Settings are one short list**: card control per zone, the holiday choice, Appearance and Advanced, with **Set up: preview and apply** at the top.
- **First setup is easier**: new cards take Home Assistant's temperature unit, picking a thermostat names the zone, and turning card control on reminds you to switch off the thermostat's own schedule.
- The off-peak entity can be a calendar, a switch or a binary sensor.
- If a create or update fails during Apply, the changes are rolled back, except names it already changed, the switch of a removed zone with room control (it stays off), and except when the same Apply switched room control off: then the new automations stay, and the log says so. If a delete fails, Apply stops and keeps everything it created.

### Removed
- The season selector and its settings, the next-block sensor, comfort steering's timer and target, and the tabbed layout.

### Fixed
- +/- taps were lost on cloud thermostats that report back slowly. Under room control quick taps now add up too.
- **Apply:** an automation that lost its `mzcs` label is updated together with everything else. Switching room control off is refused, with nothing changed, while the schedule engine is edited by hand, and otherwise brings the schedule's own temperature back within 15 minutes. A removed or renamed zone with room control is switched off first and leaves nothing behind; if Apply is interrupted, the next one finishes the job. Zone names with accented letters work. A thermostat used by two zones gets a warning.
- **Upgrade:** the rows of a season you removed from the config, or gave another key, still fill the new schedules.
- **Schedule page:** a save never puts other days back to old values; if the stored schedule cannot be read, your edit stays with that schedule until you tap Try again or drop it. It never replaces a newer change without telling you. Add works on an empty day. Temperatures are no longer cut to limits a thermostat reports in the wrong unit. The page opens on the thermostat's mode each time.
- **After an Off period the next block always applies**, also when it has the same temperatures as the one before. A hand change made before the Off period no longer comes back after it. A gap of 5 minutes or less ends nothing, and neither does an Off period that Home Assistant first sees in its last 5 minutes (after a restart, say).
- **Room control:** a thermostat that rounds the temperature, or reports Heat and Cool one after the other, is no longer taken for a hand change. A hand change made while the room sensor is out is kept. Midnight inside an overnight stretch no longer undoes the room you picked.
- A room sensor that stopped reporting is greyed out with its age. Today's bar in the history keeps up. A command Home Assistant refuses now says so.
- Nest-only hints show only for Nest thermostats. Home Assistant 2024.10 is the oldest version that works.
- Undoing a failed Apply no longer replaces a schedule engine you edited by hand. The log says which zones to check.
- When deleting old objects fails, Apply no longer says the new ones were rolled back. They are kept.
- Since beta.8: the 30-day history chart drew no bars; the Apply log could push the setup page wider than a phone screen; several buttons were too small to tap comfortably.

## [0.8.0-beta.9] - 2026-12-26

Beta. Fixes from a full review before 0.8.0. The complete list is under **Fixed** in 0.8.0 above.

### Upgrading
From beta.8: no config edits. The preview plans one Update for the schedule engine, plus one per zone with a room control automation. Nothing is created or deleted, and a second preview is all Unchanged. From v0.7.17 or another release with seasons: read [docs/upgrade-beta7.md](docs/upgrade-beta7.md) first. Home Assistant 2024.10 or newer.

### Please test
- Change a temperature by hand late in the evening: it should last past midnight, until the next block.
- An Off period between two equal blocks: the second one should apply.
- Several quick +/- taps in a row, with and without room control.
- Editing schedules on a phone, including Add on an empty day.

## [0.8.0-beta.8] - 2026-12-24

Beta. One layout (the round dial), a first setup a new user can finish, and room-control hold fixes.

### Upgrading
From beta.7: no config edits. A saved `layout:` or `display.last_seen` / `display.ageing_minutes` is kept and ignored. Installs with room control plan one Update per room control automation (the hold change below); everything else stays Unchanged. From v0.7.17 or another release with seasons: read [docs/upgrade-beta7.md](docs/upgrade-beta7.md) first; the first Apply is the same as beta.7's (mode schedules seeded from the seasons, season objects deleted). Before that Apply the Schedule page says the mode has no schedule yet and offers **Set up: preview and apply**.

### Setup
- **New cards take Home Assistant's unit**, and Celsius installs get Celsius starter schedules (20 °C heat, 26 °C cool, 19-29 °C Heat Cool) instead of Fahrenheit numbers. A saved config with no `units` stays °F, as before. On a °C Home Assistant the °F hint now shows before the first Apply.
- **A zone with no thermostat** no longer blanks the card, and Apply leaves it out until one is picked. The gear's first page says which zone is waiting.
- **Picking a thermostat names the zone** after it (when it is still "Zone N"). Renaming a zone that is already set up asks first: Apply then replaces its objects, and its schedule edits are lost.
- **One "Set up: preview and apply" button** on the gear's first page. Every "not set up yet" message says where to go.
- **The off-peak entity is a picker** and takes a calendar (on during its all-day events), a switch or a binary sensor.
- **Turning card control on asks first**: switch off the schedule in the thermostat's own app. The app keeps one schedule per mode, so a schedule cleared in one mode comes back when the thermostat changes mode, and the two then fight.
- README: a zone starts the moment card control goes on, not at the next block.

### Changed
- **One layout: the round dial.** The card always shows the round-dial layout. A saved `layout:` value (`nest`, `classic` or anything else) is accepted and ignored, so no config needs editing. The classic layout's code and styles are removed. What only classic had moved over:
  - On an off-peak day the dial shows an off-peak chip; tap it to treat today as a normal day, and tap again to undo.
  - The Schedule page shows the next block, the same off-peak chip, and **Apply now**. Under room control, Apply now runs the zone's room control automation, its only writer.
  - Energy History has a 10 days / 30 days switch (the 30-day view reads long-term statistics) and today's runtime against what the card has learned to expect.
  - Schedules with off periods, made in Home Assistant's own editor, now show and edit on the Schedule page. An off period shows as an Off bubble and stays off when the day is saved.
- The editor no longer offers "Last-seen age on room rows" or "Ageing threshold": the round dial shows a sensor's age its own way. Saved values are ignored.

### Fixed
- **Room control: a hold now ends when the block changes, not by the clock.** A hold used to end at the schedule's next event. At a block time a run could see the clock pass before the schedule flipped, so it wrote the old block's temperature and then the new one a second later (a short burst of heating or cooling). A night block is stored as two rows, so a change made late in the evening ended at midnight. Now a hold ends on a new block (name, mode or temperatures) or a thermostat mode change; a schedule that never changes ends it after 24 hours. Installs with room control plan an Update for each room control automation on their next dry-run.
- **An `off` row ends a room-control hold**, so a hand change never carries across a scheduled off period.
- A block added on the dial gets a name no other block of that day has ("New block 1", "New block 2"). Two equal added blocks in a row shared an applied marker, so the second did not re-apply over a hand change.
- Room control with a YAML automation using the engine's id (it runs, but Home Assistant has no stored config for it): Apply now refuses room control and writes nothing, instead of adding a second engine on the same thermostats.
- Room control turned off and a later create failing in the same Apply is covered: the rollback rebuilds the engine for that zone, so it is never left with no writer (now pinned by a test).

## [0.8.0-beta.7] - 2026-12-19

Beta. Schedules follow the thermostat's mode instead of a season. The first Apply creates the mode schedules and deletes the season objects, so read the upgrade notes first.

### Changed
- **One schedule per thermostat mode; seasons retire (contract v2).** Each zone gets a Heat, a Cool and a Heat Cool schedule, and the one in force follows the thermostat's live mode. Change the mode on the thermostat or in its app and the card follows. In any other mode (off, auto, dry, fan) the card writes nothing to that zone. The card never changes the mode itself.
- `zones[].modes` (optional) limits which modes a zone has schedules for: `[heat_cool]` for one, `[]` for none. Absent means all three.
- Runtime learning restarts when the thermostat moves between heating, cooling and heat-cool, not when a season changes. A model learned under a season keeps its history.
- An Apply that updates or deletes anything first downloads a snapshot of every object the card manages, and refuses to run without it. The format and a hand restore are in `docs/apply-snapshot.md`.
- **Schedule page per mode.** Each zone's schedule has a tab per mode (Heat, Cool, Heat·Cool). It opens on the thermostat's live mode, marked with a dot; with the thermostat off it opens on the first tab and says the schedule is not in use. Unsaved edits keep their tab even if the thermostat changes mode. A zone with `modes: []` says it has no schedule. Off-peak holiday rows are edited per mode.
- Card settings: each zone has **Schedules for** Heat / Cool / Heat Cool checkboxes (writes `zones[].modes`). The Seasons and Season switching settings are gone, and the editor no longer adds `seasons:` to a config.
- The Config tab lists old seasons as "upgrade only"; diagnostics no longer report an active season.
- Apply reads every new schedule back before deleting anything. If a create or update fails, updated automations go back to what they were and new objects are removed. If a delete fails, Apply stops deleting and keeps everything it created, so no zone is left without a schedule.

### Removed
- The season selector, its mode and its two day settings, and the next-block sensor. The first Apply deletes them along with the season schedules and their holiday twins.

### Fixed
- Round-dial layout: the background follows the card's rounded corners.
- Round-dial layout: the outer mode pills on the Schedule page no longer touch the card's rounded corners.

### Upgrading
**Read [docs/upgrade-beta7.md](docs/upgrade-beta7.md) before the first Apply.** It covers what gets deleted, the snapshot, mixed-mode seasons and how to go back to beta.6.

The first dry-run shows Create for each zone's mode schedules (and holiday twins on off-peak installs), Update for the schedule engine, room control and runtime learning, and Delete for the season objects. Each new schedule starts from the old season that ran most in that mode: Cool from the cooling season, Heat Cool from the heat-cool one, Heat from the heat temperatures of the heat-cool one. A row without the temperatures a mode needs is left out (no block there). The Apply log lists where each schedule came from. A zone that should have no schedules gets `modes: []` before Apply.

### Config
- New: `zones[].modes`. Older releases ignore it.
- `seasons:` now only names the old schedules to migrate and delete.

## [0.8.0-beta.6] - 2026-12-14

Beta. Screens only: no generated automation, helper or schedule changes, so Preview plans nothing new.

### Changed
- The gear opens one short settings list instead of seven tabs: card control per zone, the holiday choice, **Appearance** and **Advanced**. Tuning (now **Limits**), Setup (**Setup and health**), Objects (**Objects and diagnostics**), Config (**Card configuration**) and Danger (**Remove everything**) are under **Advanced**.
- Each zone's switch is labelled **Card control** and says what the thermostat does. Off: the thermostat holds its last setting. The earlier text said its own app schedule would take over, which is not true with that schedule empty.
- The season picker and the room-by-time-of-day sensor schedule moved to the Schedule page (**Temperature** | **Sensors**). Changing season with unsaved schedule edits is now refused until they are saved or discarded.
- Round-dial layout: each home tile shows the current reading big (the room in use under room control), the set temperature under it, and a heating or cooling ring with a label.
- Round-dial layout: the settings list says "Airwave: managed on the thermostat".

### Upgrading
Nothing to Apply. Hard-refresh the dashboard after HACS updates.

### Config
No key is new, renamed or changed in shape.

### Rolling back
In HACS, redownload 0.8.0-beta.5 and hard-refresh the dashboard. Nothing in Home Assistant needs changing.

## [0.8.0-beta.5] - 2026-12-13

Beta. Room-control fixes from the beta.4 trial, and +/- taps that no longer get lost.
Only installs with `features.steering: true` get changed automations.

### Changed
- Room control follows the thermostat's own mode instead of standing down when it differs from the block: Heat applies the block's heat temperature, Cool its cool temperature, Heat·Cool both, Off nothing. It still never writes the mode. A block with no temperature for that mode, or an `off` block, writes nothing, and the card says why. A missing cool temperature is no longer filled in from the block's heat temperature.
- The room automation also runs when a room's `last_seen` entity updates, so a sensor that comes back is used at once.
- The sensor schedule is read without naming its `sensor` attribute, which Spook flagged on an empty sensor schedule.
- One heat-to-cool gap everywhere: 3 °F or 1.5 °C. The dial and the schedule drawer allowed 2 °F; the Nest-style editor allowed 2 °C. Blocks already saved closer than that stay as they are.

### Fixed
- +/- taps were lost on a thermostat the card sets directly (a zone without room control, or with card control off). Each tap counted from the setpoint the thermostat last reported, and a cloud thermostat such as a Nest reports a change seconds later, so taps in between sent the same number again. Each tap now shows at once and counts from the last tap; the card sends the value once the taps pause for a second. A value the thermostat never reports is dropped after 30 seconds.
- An Apply whose only change is removing room automations now runs the same checks as any other handover: it reads every zone's room automation first, refuses on a failed read, and reports a room automation it could not remove.

### Upgrading
Press Preview before Apply. Installs with `features.steering: true` plan exactly one Update per
zone with room sensors (its room-control automation) and nothing else. Other installs plan nothing.

### Config
No key is new, renamed or changed in shape.

### Rolling back
In HACS, redownload 0.8.0-beta.4 and hard-refresh the dashboard. Press Preview, then Apply: it plans
one Update per zone with room sensors, back to the beta.4 room-control automation. Nothing else
changes, and no config key needs removing.

## [0.8.0-beta.4] - 2026-12-12

Beta. Room-sensor control. It affects installs with `features.steering: true` only; installs
without it generate the same output as before.

### Changed
- Comfort steering is replaced by **room control**. Pick a room (on the card, or by time of day) and the schedule's targets apply to that room: the card moves the thermostat's setpoint by the difference between the thermostat and the room, at most 5 °F (3 °C). It works in heat, cool and Heat·Cool, has no timer and no separate target, and never changes the thermostat's mode. While the thermostat is in a different mode than the schedule, nothing is written and the card says so.
- One automation per zone with room sensors (`<prefix>_mzcs_room_<zone>`) is that zone's only thermostat writer; the schedule engine leaves those zones out. A block whose mode is `off` therefore no longer turns such a thermostat off.
- +/- on an enabled room-controlled zone holds the new target until the next block, and never writes the thermostat directly; while the zone is paused it does nothing and says why. A change made at the thermostat also holds.
- One command at a time: a change waits until the thermostat reports the last command, or about 10 minutes.
- The room is used only while its sensor reports (silent 15 minutes into a heating or cooling run, or 65 minutes idle, falls back to the thermostat).
- Switching a zone off and on again sends the current target once, even if the thermostat never confirmed the last one.

### Removed
- The `<prefix>_mzcs_steering` automation, the override timer and steering target per zone, and the override duration and steering band helpers. The next Apply plans their removal; hand-edited or user-owned objects are kept.

### Upgrading
Press Preview before Apply. On an install with room steering it plans:

| Plan | What |
|---|---|
| Update | the schedule engine |
| Create | per zone with room sensors: one room-control automation, a `room_state` and a `room_hold` text helper |
| Delete | the `<prefix>_mzcs_steering` automation |
| Delete | per zone: the override timer and the steering target |
| Delete | the override duration, lowest setpoint and highest setpoint helpers |

- Apply updates the engine and deletes the old steering automation before it creates any room automation. If the engine or the old steering automation was edited by hand, Apply refuses and says why, so two automations never write one thermostat. If a room automation cannot be created, the previous engine is put back.
- Apply first reads whether each zone already has a room automation. If Home Assistant cannot answer, nothing is changed; run it again.
- Removing a zone's room sensors, or turning steering off, deletes its room automation before the engine takes the zone back. If that delete fails, the engine stays off the zone, the zone's helpers are kept, and Apply reports it.

### Config
No key is new or renamed. `features.steering` keeps its name and now turns on room control;
`room_sensors` is unchanged.

### Rolling back
There is no config key to remove. There is one thing to do **before** you downgrade, or two
automations can write the same thermostat: beta.3 puts the zone back in the schedule engine
and creates its steering automation before it deletes the room automation, and keeps the room
automation if it was edited or the delete fails.

1. Switch the zone off on the card.
2. In Home Assistant, Settings > Automations, delete "Climate: <zone> room control" (your prefix in place of "Climate") for every zone that has one.
3. In HACS, redownload 0.8.0-beta.3 and hard-refresh the dashboard.
4. Press Preview, then Apply. It recreates the steering automation and its timer, target and settings helpers (settings start at their defaults) and puts the zone back in the engine.
5. Set the thermostat by hand if it still shows an adjusted temperature; the engine writes again at the next block.
6. Switch the zone on.

The `room_state` and `room_hold` helpers stay behind unused. Delete them by hand if you want.

## [0.8.0-beta.3] - 2026-12-12

Beta. Opt-in `layout: nest` only.

### Added
- Nest layout Schedule page: a light week view of bubbles. Tap a bubble to open it as a pill in place: drag sideways for time (15-minute steps), up/down for temperature, or use the arrows and the panel below. Heat·Cool bubbles hold a heat and a cool number, kept at least 3 °F (2 °C) apart. Add, Remove and Copy day to every day (with a confirm). Changes save to the same schedule helpers as the standard view, and an enabled zone applies an edit to the block in force at once.
- Known limit: the last bubble of a day also covers that day's early hours (no carry from the day before yet).

## [0.8.0-beta.2] - 2026-12-12

Beta. Opt-in `layout: nest` only.

### Changed
- Nest layout home screen: zone tiles sit two per row (an odd last tile centred) and are larger.

## [0.8.0-beta.1] - 2026-12-12

Beta. Opt-in only: nothing changes unless you add `layout: nest` to the card config.

### Added
- **`layout: nest`**, a round-dial layout modelled on the classic Nest app: a home screen of zone
  tiles, a zone screen with a dial (target ticks, the current temperature on the ring), a bottom
  bar with Mode, Eco, Fan, Schedule and History, a temperature sensor list with report-age chips
  (amber from 30 minutes, greyed from 60), and an Energy History page built from the existing
  runtime history. The sensor list is display-only. Schedule opens the existing schedule view.
  The provisioning engine and every generated object are unchanged.

### Fixed
- A zone in Heat·Cool showed a dash as its number; it now shows both targets.

### Rolling back
- The beta adds one config key, `layout`. Remove it before downgrading if you want the old
  layout back; older bundles ignore the key.

## [0.7.17] - 2026-09-26

### Changed
- **The runtime anomaly engine is new, and it learns your home instead of assuming one.** The
  old expectation was `k x (outdoor mean - 75 F)`: it assumed runtime falls to zero at a 75 F
  daily mean, so every cool-down day under-predicted and "HVAC running high" fired on normal
  weather (23 times in 28 normal days on the maintainer's install; the office zone, whose
  runtime follows occupancy, alerted 16 of 22 days). Each zone now learns a baseline number
  of hours plus how much the outdoor mean moves it, by exponentially weighted least squares
  with a ridge prior, kept as one small JSON blob per zone
  (`input_text.<prefix>_<zone>_runtime_model`). Alerts are decided against the zone's **own**
  learned band, not a fixed percentage: a single day more than three and a half typical misses over
  prediction (and over the margin) is "HVAC running high"; a run of days each a little over
  accumulates (CUSUM) into "HVAC runtime drifting up", the dirty-filter case; the mirror image
  is "HVAC runtime dropped", which usually means a running sensor stopped counting. Spike alerts
  start after 10 learned nights, drift alerts after 21; off days are never learned from; weather
  outside anything the model has seen neither alerts nor feeds the drift accumulator; a season
  switch restarts each zone's learning (one straight line cannot serve both sides of a heat
  pump's balance point). Replayed on the maintainer's 28 days: zero alerts. On a synthetic
  fixture: an injected 25 percent filter drift is caught by the drift rule in 192 of 200 runs
  (mean four days), a cold front or heat wave outside the trained band alerts in under one
  run in a hundred, and a false single-day alert appears in about one of a hundred 60-day runs
  on a steady zone and about six in a hundred on a very noisy one. Known limits are in the README's "Learning takes time" section.
- **Nothing starts until you Apply.** The update plans the change; the new model learns from
  the first night after Apply. Each zone's notification replaces its previous one
  (`notification_id` per zone) instead of stacking.
- **The nightly close scores the full day.** Learning and scoring run at 23:58 and the alert
  automation reads the verdict at 23:59, replacing the 20:00 partial-day check. Learning the
  same day twice is impossible: the blob carries the date it learned.
- **The daytime chip** ("normal for the weather" / "running high for the weather") uses the same
  learned band, paced to the hours elapsed, and says "learning · N more days" for the first
  five nights and "no weather entity" when there is no outdoor pair.
- **Tuning:** the alert margin is now a floor under the standardised rule (new installs seed
  20 percent, was 35; your existing helper keeps its value) and the learn window is the model's
  memory (30 days = forgetting 0.935). The cooling degree-day base is gone.

### Provisioning (declared R3 change, docs/config-compatibility.md)
- **Every existing install plans exactly** one Create per zone for the model blob, one per zone
  for `sensor.<prefix>_<zone>_runtime_expected`, one Update for the learning automation and one
  for the alert automation (where alerts are on), and one Delete per zone for
  `input_number.<prefix>_<zone>_k` and for the old `sensor.<prefix>_<zone>_expected_runtime`,
  plus one for `input_number.<prefix>_cdd_base`. Three zones with alerts on: 6 / 2 / 7. The
  learned k values are not carried over; the new model learns from its first night.
- Template bodies are compared on name only, so the old expected-runtime sensor could not be
  updated in place: hence the new id.

### Internal
- `src/lib/runtime-model.ts` is the reference arithmetic, shared by the card's chip and the
  tests; the generated Jinja mirrors it step for step and the release notes record a live
  parity check against Home Assistant's template engine. New behavioural tests replay a
  synthetic zone (steady and occupancy-driven), a spike, a drift and a stuck sensor.

## [0.7.16] - 2026-09-07

### Fixed
- **The off-peak chip no longer names rows the zone is not running.** A zone whose holiday
  source is set but whose holiday schedule has no block right now (an empty **Custom**
  schedule, or a gap in the copied rows) falls back to its normal rows, exactly as documented
  - but since 0.7.13 the chip still read "Off-peak · Custom". It now names the rows actually
  in force, and the tooltip and the drawer say why the chosen ones are not running.
- **Room deviation chips no longer measure against the steering pilot's number.** 0.7.15
  fixed this for the ordinary case but fell back to the thermostat's live setpoint whenever
  the scheduled block gave no single number, then labelled that fallback "the zone's scheduled
  setpoint". A `heat_cool` block is the common case: the engine writes a PAIR there, so
  neither half is "the setpoint". With no honest reference the rows now render without a
  delta badge instead of against a misdescribed one.
- **The card and the engine now agree about which rows are in force.** Three separate
  card-side re-derivations of that rule had drifted apart; two of them could disagree with the
  automation. There is now one shared rule (`scheduleInForce`), it mirrors the generated
  automation, and it reads the schedule entities' own attributes - so it is right on a
  collapsed card with nothing loaded, and it cannot show a stale answer during a fetch.
- The schedule drawer's explanation line now also appears for a zone on **Custom**, where it
  was previously hidden behind the row-editing switch.

### Changed
- The retired off-peak offset left a stale comment in the provisioning code claiming the
  engine still reads an offset helper; several doc lines were corrected with it. The Delete
  that upgrade plans is a managed-object delete: the signature check that protects
  hand-edited automations does not apply to helpers, and the docs said otherwise.

## [0.7.15] - 2026-09-07

### Fixed
- **Room deviation chips no longer turn red because the zone is being steered.** While an
  override runs, the steering pilot drives the thermostat below the target to pull one room
  in, and the chips were measuring every room against that commanded number - a 78 zone
  steered to 74 showed +6 on every room. Rooms now measure against the zone's scheduled
  setpoint while steering is active, and the steered room against its own override target.
  The chip's tooltip says which. With no override running nothing changes. Card only.

## [0.7.14] - 2026-09-07

### Fixed
- **The room sheet opens at the zone's setpoint, not at the steering pilot's number.** While
  an override was already running, tapping a room opened the sheet at whatever the pilot had
  just commanded the thermostat to (73 on a 78 schedule), which read as a custom temperature
  nobody asked for. The sheet now seeds from the scheduled block while steering is active
  (the holiday rows on an off-peak day, the season rows otherwise) and from the thermostat's
  own setpoint the rest of the time, with a line saying so. Card only.

## [0.7.13] - 2026-09-07

### Changed
- **On an off-peak day every zone shows what it is doing, "Weekday rows" included.** The chip
  now reads "Off-peak · Weekday rows" (or whichever source the zone is set to) for every zone
  while off-peak is in force, and the schedule drawer badges the running set "today · holiday"
  for every zone, with a line explaining it: a zone on Weekday rows runs its normal rows for
  the day, as written - working as intended. Until now a Weekday-rows zone showed a bare
  "Off-peak" chip and a plain "today" badge, which read as if the feature were skipping it.
  Card only; no provisioned object changes.

## [0.7.12] - 2026-09-07

### Removed
- **The off-peak comfort offset.** Since 0.7.10 each zone picks which rows an off-peak
  holiday runs, and those rows run as written; the offset that shifted every setpoint toward
  comfort on top of that was left over from before the setting existed and only ever applied
  to zones on "Weekday rows". It is gone everywhere: the engine applies the resolved block's
  own values on every install, the "Off-peak comfort offset" row leaves the Tuning tab, the
  "Comfort offset" field leaves the card editor, and `features.off_peak_offset` is ignored
  (delete it from your config when convenient; the editor drops it on the next edit of the
  day entity). The provisioned `input_number.<prefix>_off_peak_offset` helper is no longer
  managed content: the next Apply plans its deletion, snapshot-logged like every delete.
- The engine's hand-OFF hold term from 0.7.10 (item 65) went with the offset: the marker is
  pure block content again on every install, so a thermostat switched off by hand holds until
  the block itself changes, with nothing else able to perturb the marker.

### Changed
- **Declared signature moves:** every install with `features.off_peak_entity` plans ONE
  engine Update on its next dry-run, plus ONE Delete if it was provisioned before this
  version and still carries the offset helper. Installs without off-peak are
  byte-identical. After the Update each enabled zone re-writes its current block once (its
  stored marker still carries the old `|op` part) with the block's written values. On a normal
  day that is what the thermostat already holds; on an off-peak day a "Weekday rows" zone that
  was sitting an offset away moves back to its written setpoint - the retirement taking
  effect. A manual change made during the current block is released by that one re-apply.
- The pause chip's confirmation, the chip tooltips, the Zones-tab and editor help text, and
  the config summary no longer mention an offset.

## [0.7.11] - 2026-09-07

### Fixed
- **The off-peak chip has its own line.** "Off-peak · Weekend rows" is longer than the old
  "Off-peak", and on a phone it wrapped in the middle of the chip. The chips now sit on their
  own row under the next-block line and never break inside.
- **The schedule drawer no longer says "Weekdays today" on a holiday.** With holiday rows in
  force it badges the set that is actually running - "Weekend today · holiday" - and says so
  above the strips ("Today is an off-peak holiday, so this zone is running its Weekend rows
  below, as written (no offset) - not the rows for Monday"). A Custom holiday source badges no
  season set, because its rows are its own.

## [0.7.10] - 2026-09-07

### Added
- **Pick which rows an off-peak holiday follows, per zone.** Until now a holiday ran the rows of
  the weekday it fell on, with the comfort offset added. Each zone now has an "On off-peak
  holidays, follow" setting on the Zones tab: Weekday rows (the old behaviour), Weekend rows,
  a specific day, or Custom holiday rows edited from the schedule drawer. Every choice but the
  default runs the chosen rows exactly as written, with no offset. The card keeps a holiday
  copy of the chosen rows per zone and season (`schedule.<prefix>_<zone>_<season>_holiday`)
  and re-syncs it on every save, on Apply, when the setting changes and when the Zones tab
  opens; the engine reads the copy on an off-peak day, and comfort steering reads the same
  resolved schedule so a daypart on a holiday targets the holiday block. A reminder on the
  Zones tab lists each zone's choice when the active season changes.
- **Pausing off-peak asks first.** The Off-peak chip now confirms before pausing, states what
  will happen (every zone runs today as a normal day until midnight, holiday rows included),
  and reads "Off-peak · Weekend rows" while a zone is following holiday rows.
- **A stronger engine test net (item 38).** Every `repeat.for_each` row, every `choose` branch
  order and every service call's data are now pinned per automation across the whole variant
  matrix; the executor's sensor templates (running, mirror, expected runtime, next block,
  outdoor, history_stats, statistics) are captured from the real executor into goldens; the
  differ-acts-on-a-stale-signature path is exercised end to end; an unreadable entity registry
  is proven to adopt and never delete; and a two-zone variant joins the matrix.

- **Running detection on power zones no longer counts an idle compressor (item 66).** The
  temperature branch ("hvac active, room past setpoint") held a mini-split's running sensor on
  for 50 minutes with the compressor idle and the room stuck. It now also requires the room to
  be moving toward setpoint, read from two provisioned helpers: a template sensor mirroring the
  thermostat's own reading (`sensor.<prefix>_<zone>_room_temp`) and a statistics helper
  reporting its change over the window (`sensor.<prefix>_<zone>_room_trend`,
  `features.run_trend_minutes`, default 15 min). Built to travel: the 100 W, 1° and 0.5 °/h thresholds are live helpers on the
  Tuning tab (created with the first power zone), `zones[].running` overrides them per zone,
  a kW power sensor is scaled at creation, and the Runtime row says which branch holds the
  sensor on and flags a power feed that has gone quiet. Applies when the running sensor is
  created; an existing one keeps its template until deleted and re-applied.
- **A per-zone guard entity (item 44).** `zones[].guard_entity` (editor: *Guard entity*) names
  an `input_boolean` or `binary_sensor`; while it is on, the engine stands down for that zone
  and leaves the thermostat alone, then resumes at its next trigger once it is off. For external
  writers that are not a thermostat preset - a demand-response bump, a presence flag. Absent =
  no guard, exactly as before; the Config tab shows it.

### Fixed
- **Celsius installs (item 51).** The degree-valued helpers (deviation thresholds, cooling
  degree-day base, steering band, off-peak offset) were Fahrenheit literals, the outdoor
  temperature sensor was written in °F and the learning fallback was 75 - so cooling-degree-day
  learning could never fire on a Celsius install. `units: C` in the config now provisions
  Celsius ranges, seeds and templates (including the steering target); the default stays °F,
  so every existing install is byte-identical, and the settings panel hints when your Home
  Assistant is metric. Switching units on a provisioned install plans Updates on the
  degree-valued helpers and Home Assistant clamps their current values into the new ranges.
- **Fan timers on thermostats without a "fan off" mode (item 51).** The timer's end sent
  `fan_mode: off`, a Nest spelling most brands reject, so the fan never stopped. It now sends
  `off` when the thermostat lists it, `auto` when it lists that instead, nothing otherwise.
  Every fan automation plans one Update.
- **A heat block that also carries a cool setpoint now writes its heat setpoint (item 51),**
  instead of preferring the cool side.
- **The next-block sensor no longer counts a sibling season keyed `<x>_<season>` (item 51),**
  e.g. `late_summer` alongside `summer`. Creation-time template; existing sensors keep theirs
  until re-created.
- **A zone switch re-created within a week of a manual delete starts OFF (item 51).** Home
  Assistant restores an `input_boolean`'s last state for seven days, so a switch that was ON
  before the delete came back ON; Apply now switches a freshly created zone switch off,
  explicitly, at creation only.
- **The 10-day runtime view cuts its days in the server's time zone (item 64),** like the 30-day
  view has since 0.7.9, so a viewer in another zone no longer sees the two views disagree about
  which day a late-evening run belongs to. The day drill-in follows the same bounds.
- **Single-target writes now set the mode first, then the temperature on its own (item 62).**
  One call carrying both `hvac_mode` and `temperature` made a SmartThings/Samsung mini-split
  restore the mode's remembered setpoint over the one it had just accepted - found live on the
  first engine write to such a unit. The engine now changes the mode only when the thermostat
  is not already in it, waits for it to report the new mode (15 s at most), and writes the
  temperature alone. Nest and other thermostats see the same end state as before.
- **A thermostat switched off by hand stays off through an off-peak pause or resume (item
  65).** On off-peak installs the applied-block marker carries the adjustment, so a pause,
  resume or offset tune changed the marker and re-applied the block - turning a unit somebody
  had just switched off back on. Now a zone whose thermostat is off holds while only the
  adjustment part of the marker changed; the next real block transition still re-asserts.

### Changed
- **Every install plans one engine Update** on the first dry-run after updating: the
  single-target write is now two steps (item 62). Off-peak installs get, in the same Update,
  the holiday resolution step, the per-zone holiday-source select in the zone loop, the holiday
  schedules in the trigger, the offset withheld while holiday rows are in use, and the item-65
  hold term. Installs with off-peak **and** comfort steering plan one steering Update as well.
  **Every fan-timer automation plans one Update** (item 51's fan-mode branch). Celsius
  installs additionally plan one learning Update and Updates on the degree-valued helpers.
  Nothing else moves.
- **Off-peak installs create new objects on the next Apply:** one holiday-source select per
  zone and one holiday schedule per zone and season, all born as the old behaviour. **Installs
  with a power zone create** a room-temperature mirror and a room-trend statistics helper per
  power zone and the three running tunables (seeded with the previous literals plus 0.5 °/h).

## [0.7.9] - 2026-09-07

### Added
- **Dayparts have an end time and can run past midnight.** A daypart row is now from → to →
  room. Leave "to" blank and it runs until the next daypart starts, as before, so existing rows
  load and save unchanged. Set a "to" earlier than its "from" and the daypart runs overnight:
  one row covers 19:00 → 06:00, where it used to take three (00:00 room, 06:00 Thermostat,
  19:00 room). It is stored as the two ranges the schedule helper needs and loads back as the
  one row. Any stretch of the day with no daypart is normal scheduling. Two dayparts covering
  the same minute are refused with a message that names both, and nothing is written.
- **The 30-day runtime view has numbers.** An hour axis with three faint gridlines (0, the
  middle, and a round ceiling at or above the month's busiest day), a dashed line at the
  30-day average, and a tap on any column shows that day's value ("Sep 4 · 5¼ hr"), one at a
  time - touch screens have no hover, so the tooltip alone left the values desktop-only.

### Fixed
- **The 30-day view no longer over-reports a quiet day that follows a busy one.** The runtime
  mirror resets shortly after midnight, and Home Assistant's statistics count the value standing
  at the start of a bucket, so the first bucket of every day carried the previous day's total. A
  day's maximum could therefore never fall below the day before it: a quiet day after a busy one
  drew as the busy one. The view now reads hourly statistics and takes each day's maximum over
  the buckets from 01:00 onward (the day's own total lives in its last bucket; the first hour is
  the only carry). This is retroactive - the data was always there - and it costs about 24 rows
  a day, ~770 for the window.

## [0.7.8] - 2026-09-06

### Added
- **A 30-day runtime view, from long-term statistics.** The runtime drawer gains a
  10 days / 30 days toggle. The 30-day view reads the daily statistics of each zone's runtime
  mirror sensor (added in 0.7.3 for exactly this), so it reaches past the recorder's purge
  window and keeps growing for as long as the sensor exists. A day's value is that day's
  maximum of the mirror, which is the day's total. The view says plainly when the mirror
  sensor is missing, when Home Assistant has not recorded statistics for it yet, when statistics
  exist but no day has completed, and when a read failed (with a Retry) - none of those are
  shown as an empty chart. Days without a statistic are left out rather than drawn as zero, and
  the current day is shown in the header, not as a finished column: a day counts as finished
  when Home Assistant's own bucket for it has ended, so a viewer in a different time zone from
  the server never sees the running day as complete. Tapping a day for its run segments stays
  in the 10-day view, which is the recorder data.

### Fixed
- **A zone rename no longer unfreezes season keys.** The editor decides whether a season's key
  is frozen by checking for that season's schedules in Home Assistant, and it did so using the
  zone names in the current configuration - so after a zone was renamed, every check missed, the
  key thawed, and renaming the season would have re-derived it and planned the real season
  schedules for deletion (the preview showed it; nothing was deleted silently). The check now
  looks at every schedule under the prefix, whatever the zone was called when it was created.
- **An adopted sensor that belongs to another integration is shown as kept, not as a Delete.**
  When a zone that adopted such a sensor is removed, Apply always refused to delete it (deleting
  its config entry would take that whole integration down), but the preview kept planning the
  delete, so the install could never read all-Unchanged. The preview now lists it under
  Unchanged as *kept (foreign integration)*.
- **Switching how days are grouped no longer drops an edit made under the current grouping.** An
  edited set that only exists under the drafted grouping (a weekend edited after switching an
  every-day schedule to weekday/weekend) was silently discarded by the next switch. The switch
  now refuses with a note until you save or discard.
- **A day's run segments cover the whole local day on DST days.** The drill-in ended the day
  24 hours after midnight, so a 25-hour day lost its last hour and a 23-hour day borrowed the
  next day's first hour.
- **Two adjacent ranges with identical settings, as HA's own schedule editor can store them, no
  longer show the schedule as "unsaved".** The card regenerates them as one range; the
  comparison now merges such ranges on both sides before deciding whether anything changed.
- **Apply no longer asks you to clean up a helper that Home Assistant already removed.** Home
  Assistant deletes a helper when the entity it reads from leaves the registry, so when Apply
  removes a zone's running sensor (zone removal or teardown) that zone's `runtime_today` sensor
  goes with it before its own delete row runs. The executor used to report that row as "no
  owning config entry found; remove it manually" and count it as skipped; it now checks the
  entity live and, when it is gone from both the registry and the state machine, or when Home
  Assistant answers the entry delete with its own "invalid entry" not-found, counts it as
  already removed. A real failure on the delete, including a bare 404 that does not carry that
  message, still stops the run and rolls back as before. (Switching a zone to `power_entity`
  is a different flow: you delete the running sensor by hand and the next preview shows two
  creates, see the Troubleshooting entry.)

### Changed
- **Text helpers now carry their length cap in the card's spec, so older installs self-heal.**
  Home Assistant caps a text helper at 100 characters unless told otherwise, and the card only
  set a larger cap at creation from 0.7.7 on. The per-zone applied-block markers, the off-peak
  "paused on" helper and the theme helper created before that are still capped at 100, which
  is why a custom theme could not be saved on such installs. The cap (255) is now part of what
  the dry-run compares, so **an install with helpers created before 0.7.7 plans exactly one
  Update per text helper on its next dry-run** (for a three-zone install with off-peak: five).
  Apply raises the cap; the stored values are untouched; the install then reads all-Unchanged
  again. New installs are unaffected.
- Documentation for `power_entity` now says what actually happens when you switch an existing
  zone over: deleting its running sensor plans **two** creates (running + `runtime_today`), both
  return under their original entity ids, and the runtime history carries on. A Troubleshooting
  entry walks through it.

## [0.7.7] - 2026-09-02

### Changed
- **The engine's "already applied" marker now records the block's content, not just its name.**
  It used to hold the block NAME alone, so anything that changed a block without changing its
  name was never applied: switching seasons while the new season's current block shared a name
  with the old one (every seeded install - both seeds are called *Day* - never switched at all),
  editing only the weekend copy of a weekday/weekend schedule (Saturday's *Sleep* looked like
  Friday's *Sleep* and was skipped until *Wake*), or two consecutive blocks with the same name.
  The marker is now season, block name, mode and both setpoints, so a block whose content
  changed applies at the engine's next trigger. Two consequences worth knowing: **editing the
  current block's temperatures now applies within the next trigger** (before, only *Apply now*
  did that; a manual change made ON the thermostat still holds until the next block, exactly
  as before), and **every install plans two Updates on its first dry-run after upgrading**
  (the engine and the runtime-learning automation - the fixes arriving). Because the stored
  markers are the old form, every zone that is switched ON re-asserts its current block once
  after the update, which also ends one manual hold on that zone.
- **The engine no longer records a block as applied when the thermostat is unavailable.** Home
  Assistant silently skips a service call to an unavailable entity; the engine then marked the
  block applied anyway and the 15-minute tick never retried it, so a thermostat that dropped
  offline across a transition kept the old setpoint until the NEXT block. The gate now waits
  for the thermostat to be back.
- **Comfort steering: a scheduled transition from an off/heat block to a cooling block while an
  override is running now applies the block once** (the engine kept deferring to the override,
  but steering only ever writes a setpoint, never a mode, so the zone stayed off through the
  whole cooling block).
- **Runtime learning clamps the learned k factor to its helper's maximum**, so a marginal day
  with a long runtime can no longer seed a value the helper refuses (that refusal aborted the
  night's update for every zone after it).

Notes on the first dry-run after upgrading: the two Updates apply to a pristine (never
hand-edited) engine and learning automation; a customized one is kept as always and keeps the
old name-only marker. Block names entered in the card are now capped at 40 characters because
they live inside the marker; on installs provisioned before this release the marker helper
allows 100 characters, so keep block names entered in Home Assistant's own schedule editor
short too (under about 60).

### Fixed
- **Objects of a zone removed from the config are seen again.** The dry-run only looked for the
  zones in the current config, so a removed (or renamed) zone's helpers, sensors, schedules and
  kill switch were invisible: never deleted, missed by *Remove everything*, and the removed
  zone's kill switch kept its state. The previously provisioned zones - and every schedule the
  engine was generated for - are now read from the live engine automation, so the dry-run plans
  their deletion (the mzcs label still decides what is managed). This also retires the old rule
  that claimed any schedule "under a known zone" by its id shape, which could claim another card
  instance's schedules when a zone name was a leading word of that instance's prefix. A zone
  removed and applied under an earlier version, or a schedule left behind after the engine was
  deleted by hand, stays orphaned - delete it by hand.
- **Guards for configs that could never provision:** two seasons with the same display name,
  and a prefix or season key with a space or a capital, are refused with a message naming the
  value instead of failing inside Apply.
- **Helper deletions are snapshot-logged** (a learned k or a tuned threshold is worth a line),
  and a sensor whose creation flow completed but whose rename failed is rolled back instead of
  being left behind as an orphan config entry.
- **Deleting an adopted sensor can no longer take another integration down.** Flow-created
  sensors are deleted through their owning config entry; when an adopted entity belonged to
  some other integration, that integration's whole entry was deleted. The executor now only
  deletes template, history-stats and statistics entries and keeps anything else with a note.
- **Helper updates and deletes address storage by the registry unique id**, not the entity's
  object id, so a helper renamed away from a contract id can no longer cause a different item
  to be rewritten or deleted (the S13 fix covered schedule renames only).
- **Renaming the active season keeps it selected.** Rewriting the season selector's options made
  Home Assistant fall back to the first option, and the engine then applied that season. Applies
  to a plain rename; a rename combined with a reorder or an added season is logged for you to
  re-select by hand rather than guessed.
- **A newly created automation is labelled by its own id.** When a user automation already owned
  the alias-derived entity id, the label landed on that bystander and the card's own automation
  stayed unlabelled.
- **Custom themes can be saved.** The 12-colour custom theme is 102 characters; the theme helper
  was created with Home Assistant's default maximum of 100, so every custom theme was silently
  refused. New installs create the helper with a 255 maximum. **On an existing install, raise
  the helper's "Maximum length" to 255 by hand** (Settings > Devices & services > Helpers,
  `input_text.<prefix>_theme`); the card now shows that instruction when a save is refused
  instead of failing silently.
- **Runtime drawer: past-day pills refresh after midnight and a day's detail can no longer leak
  across zones** (a slow read for one zone landed in the next zone's cache); today's detail is
  re-read on every open. **Schedule drawer: edits made in Home Assistant's own schedule editor
  or on another device show up** without switching zones.
- **Comfort steering refuses Celsius zones** instead of opening a sheet at 50° (steering is
  Fahrenheit-only in this version).
- **Apply and *Remove everything* re-check that you are still on that tab, with the same config
  and preview, after the registry read** that precedes execution; the two flows also share one
  plan-shape comparison that is now unit-tested.
- **Malformed YAML shapes** (`seasons:` or `room_sensors:` given as a single value, a bare `-`
  season row) are refused with a readable message instead of leaving a blank card.
- **Two quick edits in the editor could lose the first one.** The original zone, season, and
  feature handlers read the configuration captured at render time, so two changes landing
  inside one render window (fast typing, a double toggle) dropped the earlier edit. All
  handlers now read the live configuration, matching the fields added since.
- **The editor no longer lets a new name collide with the card's own entity suffixes.** A zone
  or season named onto one of the card's reserved suffixes (say a season with key
  `sensor_schedule`, which shares an entity id with the steering daypart schedule) could only
  be caught at dry-run time by a generic "naming collision" error; the reserved list itself was
  checked nowhere. The editor now refuses such zone names inline and keeps a season's key off
  the reserved words, and when a hand-written YAML config does collide on a reserved season
  key, the dry-run error now names the key and the exact fix instead of sending you renaming
  zones. Configs that provisioned before keep provisioning - only the messages and the editor
  changed.
- **An apostrophe in a season display name silently disabled the engine.** The generated
  season name→key map stripped single quotes from its keys while the season selector holds
  the raw name, so a hand-edited name like `Owner's Summer` matched nothing, no block ever
  resolved, and the engine applied nothing with no error (pre-existing since at least 0.7.4).
  Map keys are now emitted quote-safely (double-quoted only when the name contains a single
  quote), so those names work; every quote-free name emits byte-identically. An install that
  already has an apostrophe season name gets this fix inside the engine update every install
  plans this release (with comfort steering on, the steering automation updates too - it shares
  the map). One edge stays: such an install's already-created next-block
  sensor keeps the old map (template bodies are never overwritten) and shows "unknown" until
  that sensor is deleted and re-applied; display-only.

### Added
- **Running detection for thermostats without `hvac_action`** (`zones[].power_entity`). Some
  brands (e.g. SmartThings mini-splits) never report `hvac_action`, leaving the provisioned
  running sensor permanently off - no runtime history, no learning. Point the zone at its
  power sensor (it must report watts) and the running detection becomes an OR of two
  live-measured heuristics: power draw above standby, or hvac active with the room at least 1°
  past setpoint - each covering
  the other's measured failure mode (multi-hour power-feed stalls; steady-state duty cycling
  at setpoint-hold). In `heat_cool` mode only the power branch applies (the setpoint is a
  pair, not a number). Applies when the running sensor is created; an existing sensor keeps its
  detection until deliberately deleted and re-applied. Absent = today's behavior, byte-for-byte.

## [0.7.6] - 2026-08-31

### Added
- **A read-only Config tab in the settings panel.** Everything that lives in the card's
  dashboard configuration - zones and room sensors, seasons, every feature toggle, display
  settings, prefix and weather entity - is now visible from the gear icon with its current
  resolved value, organized into sub-tabs, with a callout explaining that changing any of it
  happens in the card editor (the pencil). Defaults are labeled as defaults, and the Tuning tab
  now says where its live values' seeds come from. Ends the "which menu was that setting in"
  hunt; editing deliberately stays in the one place that owns the stored configuration.

## [0.7.5] - 2026-08-31

### Added
- **Off-peak comfort.** Point `features.off_peak_entity` at a switch or binary sensor that is
  ON when today is off-peak (weekends, utility holidays - a two-helper recipe is in the
  README), and the engine applies each schedule block moved toward comfort by a tunable
  offset: cooling lower, heating higher, `heat_cool` moved on both sides, `off` blocks untouched.
  The offset lives in a provisioned helper (default 2°, range 0-10) on the Tuning tab, so
  tuning it never re-provisions. The card shows an Off-peak chip by the next-block line, the
  next-block temperature reflects the adjusted target, and tapping the chip pauses off-peak
  for today (it resumes by itself at midnight) for days the flag is wrong. A mid-day flip
  re-applies within one 15-minute safety tick. Fails safe: a missing or unavailable entity
  means the schedule applies exactly as written. On heat_cool blocks the adjustment is capped so
  a 2° deadband always survives. Note: an off-peak flip or offset tune mid-block re-applies the
  schedule within one tick, which also releases a manual hold made during that block. Installs
  that do not configure the entity generate a byte-identical engine and plan zero changes.
- **Comfort steering** (`features.steering`, cool-only v1). Tap a room on the card to drive the
  zone's thermostat until THAT room reaches a target, for a set duration, then the schedule
  takes the zone back: commanded setpoint = thermostat reading minus how far the room is above
  target, clamped to a tunable band and to a max offset from the scheduled block, throttled to
  half-degree writes. The schedule engine steps aside while an override runs and re-asserts the
  block within one safety tick of it ending. Refusals are visible (stale/unavailable sensor,
  disabled zone, standby preset); disabling a zone mid-override cancels it. Dayparts: map
  stretches of the day to rooms on the settings Zones tab and the zone steers its scheduled
  setpoint to that room continuously - a manual override always wins until it expires. Installs
  that leave the flag off generate a byte-identical engine and plan zero changes.
- **Runtime history: expand several days at once.** Day rows in the runtime drawer now toggle
  independently; previously opening a second day collapsed the first.

## [0.7.4] - 2026-08-30

### Added
- **Room sensor "last seen" ages.** Each room sensor can optionally name a companion timestamp
  entity (e.g. a Zigbee2MQTT `_last_seen` entity) carrying when the device last actually
  reported. When set and reporting, it joins that row's stale check as additional evidence - a
  stale companion greys the row even when a restart's retained-MQTT replay made the reading look
  freshly reported, and a stalled temperature feed still greys it even while the device's radio
  stays alive - and the row shows a compact age label that turns amber past an ageing threshold.
  A companion that is missing, unavailable, or not a real timestamp falls back silently to
  today's behavior. Rows without a companion look and behave exactly as before. The editor
  suggests a matching `_last_seen` entity as a one-click action (never pre-filled), and a "Find
  last-seen entities" action previews every match before writing anything; the preview is
  re-checked at apply time, so values you set or cleared in the meantime are never overwritten.
  New `display` settings: `last_seen` (`always` default / `ageing` / `off`) and `ageing_minutes`
  (45 default). The diagnostics export now includes the resolved display settings and which
  rooms have a companion.
- **The stale threshold is now configurable.** `display.stale_hours` (default 3, the previous
  hard-coded value) sets how long without a report before a reading is greyed out and marked
  stale.
- **Narrow-width hardening for the room rows.** At wall-panel widths a long room name now
  truncates with an ellipsis instead of pushing the row wide or wrapping the temperature under
  its badge.
- **Vendor HVAC modes get readable chip labels.** A mode outside the standard set (e.g. a brand's
  `energy_saver`) now renders as "Energy saver" instead of the raw id; the service call still
  sends the mode exactly as the device exposes it.

## [0.7.3] - 2026-08-29

### Added
- **Runtime history now accrues permanent long-term statistics.** Each zone gains a small
  `runtime mirror` sensor that carries the value of its runtime-today sensor with
  `state_class: measurement` - the field the history_stats sensors cannot have, which is why past
  runtime was limited to the recorder window. Statistics accrue from the day the mirror is
  created; a future release adds the 30-day/seasonal view that reads them. Existing installs will
  see exactly one Create per zone on their next dry-run, and the settled all-Unchanged count grows
  by one per zone after Apply.
- **The dry-run now checks for other automations that control your thermostats.** Two schedulers
  fighting over one thermostat is this card's most common failure mode, and until now the card
  could only warn about it in prose. Running a dry-run preview also sweeps your automations and
  scripts (up to 500) for anything else that writes to a scheduled zone: service calls to
  `climate.set_temperature`, `set_hvac_mode`, `climate.turn_on/off/toggle` and
  `homeassistant.turn_on/off/toggle`, UI-built climate **device actions**, and **blueprint
  automations** whose configured inputs name a scheduled zone. Writers of the standby preset and
  the fan mode are reported separately, because they do not fight the setpoint - they change how
  the engine behaves. Targets are matched by entity, area, device and label; floor and group
  targets, and templated targets, are reported as "possible" rather than resolved. A `Re-scan`
  button re-runs the sweep. Disabled automations stay listed - one toggle re-arms them - marked
  "currently off". The check is advisory and never blocks Apply.
- The scan states what it could NOT check rather than counting it as clean: automations and
  scripts defined in YAML are not readable through Home Assistant's config API, blueprint
  automations are checked by their inputs only, scenes are not scanned, and anything outside Home
  Assistant automations (Node-RED, vendor apps, HomeKit routines) is invisible to it. The
  all-clear line only renders when the whole sweep actually completed; partial coverage says so.

### Fixed
- **Installs without a weather entity now settle to all-Unchanged.** The two outdoor sensors
  (which need a weather entity to exist) were always planned as Creates that the apply step could
  only skip, so a weather-less install showed two pending rows forever and could never reach the
  healthy all-Unchanged state. They are now planned only when they can actually be created - and
  an already-provisioned pair is still kept, compared and never deleted if you later remove the
  weather entity.
- **A season without a name is refused with an explanation instead of a crash.** A hand-written
  season missing its `name` (or carrying a non-string one) failed deep inside the engine with a
  raw "Cannot read properties of undefined" error. It is now refused up front with a message
  naming which season and what to add. Nothing that provisioned before is affected - every shape
  this refuses already crashed.
- **The visual editor no longer overwrites a single fan-timer preset with three.** If your config
  used the older scalar form (`features: { fan_timer: 20 }`), the editor showed the fan-timer
  checkbox as OFF even though the card was running it, and one click replaced your 20 with
  `[15, 30, 60]`. The editor now reads the config the same way the card does, so the box reads ON
  and your value survives.
- **The visual editor no longer drops dashboard layout keys.** `view_layout`, `grid_options`,
  `visibility` and anything else the editor has no field for were removed from your config the
  first time you saved from it. They now round-trip untouched.
- **A season configured with a name but no `key` had a dead schedule row.** The card looked for a
  schedule named after the season, but the one it provisioned is named after the key, so on that
  install the drawer found nothing and the row never opened - even though the install is otherwise
  healthy and settles to an all-Unchanged dry-run. The card now resolves the schedule the same way
  the provisioner named it.
- **The diagnostics report described a different install than the one filing it.** `seasons: []`
  was reported as two seasons when the card provisions none; a scalar `fan_timer` was reported as
  "off" when it was running; a zone with no `name` was reported as `undefined` instead of the name
  the card derives. All three sent triage down the wrong path. The report now reads the config
  through the same boundary the card uses, and a config the card would reject is still reported on,
  with the reason included rather than the report silently failing to build.

## [0.7.2] - 2026-08-29

### Fixed
- **Runtime history now shows past days.** The 7- and 30-day views read long-term statistics that
  no install has ever had: the runtime sensors are created through Home Assistant's history_stats
  config flow, which offers no `state_class` field, and HA only records long-term statistics for
  sensors that declare one. Both views were therefore permanently stuck on their empty state - on
  every install - telling you statistics would "build up" when they never would. Past days are now
  summed from the running sensor's raw recorder history.

### Changed
- The runtime drawer shows a single 10-day view in place of the 7/30-day toggle. Ten days matches
  Home Assistant's default recorder retention, which is what actually bounds this data; a 30-day
  view honest about that would sit mostly empty. The oldest day is marked "≥" when the recorder
  has already trimmed its start, and days with no recorded history at all are omitted rather than
  drawn as zero-runtime days - an empty bar would claim a fact nobody has.
- Seasons whose keys collide - duplicate keys, or two-plus seasons with no key at all - are
  refused with a message naming the real cause. Previously the message blamed your zone and season
  NAMES and suggested renaming, which could not have helped. Nothing that provisioned at 0.7.1 is
  refused now: a single keyless season, distinct unusual keys, and zero-zone configs all keep
  working exactly as before.
- **No generated automation changed.** Signatures are byte-identical to 0.7.1, so an existing
  install plans zero Updates from this release.

### Added
- `docs/config-compatibility.md`: the rules governing changes to the card's own config shape, the
  registry of shapes that have changed, and the compatibility tests that hold them.
- An engine snapshot test harness (golden files, pinned signatures, semantic invariants and a
  variant matrix) so a change to a generated automation cannot pass unnoticed. Contributor-facing;
  no user-visible effect.


## [0.7.1] - 2026-08-25

### Fixed
- A dropped connection to Home Assistant is now reported as one. Some failures carry no message,
  and those were turning into a blank error that the card read as "no error at all", so a failed
  history read still showed "History accrues daily" - the very message the failure text replaced.
- Runtime history errors no longer follow you around. A failure reading one zone, or one day,
  could stay on screen while you looked at another that had loaded perfectly well, and a slow
  failure for a day you had already navigated away from could overwrite the day you were reading.
- The 30-day view now loads when you switch zones while it is open, instead of waiting forever.
- Looking at a different view of your schedule no longer claims you have unsaved changes.
  Switching between "every day" and "weekday/weekend" rearranges the same values, so the card
  now asks whether saving would actually change anything rather than whether you switched.
- The note explaining that unsaved edits were discarded is visible with the schedule closed,
  and no longer reappears later against a different zone.
- The configuration reference gained the required `seasons[].key`, without which a YAML-mode
  install creates mis-named schedule entities or reports a naming collision that blames the
  wrong thing. `features.fan_timer` is documented correctly: omitting it keeps the fan chips,
  and `[]` is what hides them.
- Documented that an install with no weather entity keeps two outdoor sensors listed as pending
  in the preview by design, so it is not mistaken for a provisioning bug.

### Changed
- The diagnostics report redacts more than it did. Free-text options - the standby preset name in
  particular - are reported by shape rather than by value, since anything typed into them can be a
  household name. The browser is reported as family and platform ("Chrome on Android") rather than
  the full user agent, which carries device model and OS build.
- The diagnostics report is more accurate: scheduling switches stay lined up with their zones on a
  part-provisioned install instead of shifting onto the wrong one, a config with no seasons reports
  the two it actually provisions, and a season selector reading unknown or unavailable is reported
  as such instead of as healthy.

- Unsaved schedule changes are visible with the drawer closed. Edits and granularity switches
  survive collapsing the schedule drawer, but the Save and Discard buttons only existed inside it,
  so the collapsed row looked exactly like a saved schedule while holding changes that were not
  running. The row now carries an "unsaved" marker and says plainly that the changes are not in
  effect until you save them.
- A failed history query no longer looks like an empty one. When Home Assistant's recorder could
  not be read, the runtime drawer said "History accrues daily - past days appear as statistics
  build up", which told you to wait for data that was never going to arrive. The three runtime
  views now say plainly that the history could not be read, and why, instead of reporting a
  broken query as an empty one.

### Added
- A diagnostics report for bug reports, on the settings **Objects** tab. It gathers the card and
  Home Assistant versions, the shape of your configuration, the result of your last preview, and
  the status of every object the card manages. **Your entity ids and the names you gave your zones
  and rooms are left out by default** - the report is still useful without them, there is a
  tick-box to include them if a maintainer asks, and the text is shown to you in full before you
  copy it so you always see what you are about to share.

## [0.7.0] - 2026-08-25

First public release. Feature-complete for day-to-day use and running against a real
multi-zone installation, but not yet proven across many homes - hence 0.7 rather than 1.0.
Expect rough edges and changes between releases until it has run in more than one house.

### Card
- Multi-zone climate view for 1-4 zones: hero row with setpoint stepper, mode/fan/eco
  controls, per-zone enable kill switches with a master toggle, next-block line, and a
  runtime drawer with 7-day pills, day drill-in, and a weather-normalized verdict.
- Visual schedule editor: per-season colored strips (shared blue-to-amber temperature
  ramp), tap-to-edit stepper, draft staging with Save/Discard, dual COOL/HEAT segments
  for heat_cool seasons, and a granularity switcher (every day / weekday-weekend /
  individual days) that stages whole-week drafts safely.
- Fully visual card editor (no YAML): zones, seasons with per-season default modes,
  features (fan timer presets, anomaly alerts, fan-guard helper), and weather entity.

### Provisioning
- One-click provisioning wizard creates every backend object the card needs - helpers,
  schedules, template/statistics sensors, and automations - with a categorized
  preview-before-apply plan (Create / Adopt / Update / Delete / Unchanged).
- Extraction parity: the plan converges to all-Unchanged after an apply; re-running
  Apply is always safe. Live schedule blocks and user-tuned helper values are never
  overwritten by reprovisioning.
- Signature-managed automations: generated automations carry a content signature;
  hand-edited automations are never overwritten or deleted, pristine ones regenerate
  cleanly when the config changes.
- Everything is prefix-scoped and labeled `mzcs`; multiple card instances coexist.
- "Remove everything" teardown: zones stand down first, then automations, sensors,
  schedules, and helpers are removed in dependency order with logged snapshots.

### Also included
- Settings are grouped into tabs - Zones, Tuning, Objects, Setup, Theme, Danger - with the
  destructive actions isolated on their own tab behind a three-step confirmation that ends in
  typing your entity prefix.
- An Objects tab inventorying everything the card manages, each with a status, including
  automations you have hand-edited, which it marks *Customized* and will never touch.
- Stale room sensors are marked rather than presented as fact: a sensor that has not reported
  for three hours is labelled "stale", greyed, and its deviation badge suppressed. Staleness is
  measured from when the sensor last *reported*, against Home Assistant's own clock, so neither
  a steady temperature nor a drifted tablet clock can fake it.
- Room sensors accept the `{entity, name}` row form, so you can label a sensor on the card
  without renaming the entity in Home Assistant. Bare entity ids still work and the two can mix.
  Room temperatures are rounded for display, since Zigbee sensors commonly report three decimals.
- The standby preset the engine stands down for is configurable (`features.eco_preset`), for
  thermostats that call it something other than `eco`, and can be switched off entirely.
- The card re-renders only when something it displays actually changed, rather than on every
  Home Assistant state change; wall-mounted tablets idle noticeably cooler. Time-derived text
  refreshes on its own heartbeat so nothing goes stale on a quiet instance.
- Theme presets with a full custom builder, stored in Home Assistant so a change reaches every
  device at once.

### Engine
- Backend schedule engine automation applies season blocks per zone (single setpoint,
  heat_cool dual setpoints, or off), honors manual holds until the next block, stands
  down for Eco, and recovers missed transitions with a 15-minute safety tick.
- Watchdog, nightly runtime-learning (k per cooling-degree-day), and evening runtime
  anomaly alerts.
