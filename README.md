# Multi-Zone Climate Scheduler Card

[![HACS: Custom](https://img.shields.io/badge/HACS-Custom-41BDF5.svg)](https://hacs.xyz)
[![Release](https://img.shields.io/github/v/release/Coolmanchambers/multizone-climate-scheduler-card?display_name=tag)](https://github.com/Coolmanchambers/multizone-climate-scheduler-card/releases)
[![Status: Work in progress](https://img.shields.io/badge/status-work%20in%20progress-orange.svg)](#-project-status-work-in-progress)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

**Run your whole house's heating and cooling from one Home Assistant card — with real
schedules that live in Home Assistant, not in your thermostat's cloud app.**

## 🚧 Project status: work in progress

> [!IMPORTANT]
> This card is **actively being developed and is not yet battle-tested across many homes.** It
> has been built and run against a single real multi-zone installation, so expect rough edges,
> gaps, and changes between releases.
>
> It creates and manages real Home Assistant objects and, once you enable a zone, it will
> **change the temperature in your house**. Everything is preview-before-write and every zone
> ships switched off — but please read [Important things to know](#important-things-to-know)
> in full before you enable anything, and start with a single zone.
>
> Feedback and issue reports are genuinely welcome; that is how this gets better.

<p align="center">
  <img src="docs/hero.png" alt="The card showing zone tabs, the current setpoint, room temperature deviations, the next scheduled block, and today's runtime" width="460">
</p>

---

<p align="center">
  I build this in my free time. If it's useful to you, any little bit helps me keep supporting the
  project and working through feature and bug requests.
</p>

<p align="center">
  <a href="https://buymeacoffee.com/Coolmanchambers">
    <img src="https://img.buymeacoffee.com/button-api/?text=Buy%20me%20a%20coffee&emoji=&slug=Coolmanchambers&button_colour=FFDD00&font_colour=000000&font_family=Cookie&outline_colour=000000&coffee_colour=ffffff" alt="Buy me a coffee" height="46">
  </a>
</p>

---

## What it is

Most smart thermostats give you one app, one schedule screen, and one zone at a time. If you
have two or three zones — or a mini-split that isn't on the same platform as your thermostats —
you end up juggling apps, and none of it is visible to Home Assistant.

This card replaces that. It gives you:

- **One card for every zone** — a clean, app-style view with tabs, so all your thermostats are
  in one place regardless of brand.
- **Schedules that actually live in Home Assistant** — stored as native `schedule` helpers and
  executed by Home Assistant automations, so they keep running whether or not any dashboard is
  open, and you can see and edit them anywhere in HA.
- **A setup wizard that builds the backend for you** — helpers, schedules, sensors and
  automations are created for you from the card's own Setup screen. No YAML, no copy-pasting
  automations.

The card is the *interface*. Home Assistant does the *work*. Nothing depends on a browser being
open, and nothing depends on this card staying installed once the objects exist.

**What this is, technically:** a custom Lovelace **dashboard card** (frontend JavaScript). It
is *not* a Home Assistant integration — there is no `custom_components/` folder, nothing to
configure in `configuration.yaml`, and no restart required. That distinction matters at
install time; see [Installation](#installation).

### Is this for you?

**A good fit if** you have one to four `climate` entities, you want a single schedule UI across
brands, and you want your automation platform — not a vendor cloud — to own the schedule.

**Probably not a fit if** you only have one thermostat and are happy with its app, you need
per-room damper/valve zoning control (this schedules *thermostats*, it doesn't drive dampers),
or you want the card to control equipment directly (it never does — automations do).

---

## Screenshots

| Zone view | Controls |
|---|---|
| <img src="docs/hero.png" alt="Zone tabs, hero row with setpoint stepper, room deviation chips, next block and runtime rows" width="380"> | <img src="docs/controls.png" alt="Mode buttons for Heat, Cool, Heat-Cool, Off plus Eco, and 15/30/60 minute fan timer chips" width="380"> |
| Tabs for each zone, the current setpoint with a stepper, per-room temperature deviations, the next scheduled block, and today's runtime. | Mode, Eco, and one-tap fan timers, tucked behind an expander so the default view stays clean. |

| Visual schedule editor | Runtime history |
|---|---|
| <img src="docs/schedule.png" alt="Schedule editor with Every day, Weekday-Weekend and Individual days chips above colored temperature strips for weekdays and weekend" width="380"> | <img src="docs/runtime.png" alt="Runtime drawer in its 30-day view: one column per day from long-term statistics, an hour axis with three gridlines, a dashed average line, and the 30-day average and maximum below" width="380"> |
| Colored temperature strips per thermostat mode (Heat, Cool, Heat Cool), one tab each. Tap a block to edit it. Switch between one schedule for every day, weekday/weekend, or all seven days. | Daily runtime per zone: the last 10 days from your recorder, with a tap on any day for its individual run segments and setpoint changes, or 30 days from long-term statistics, which keep growing beyond the recorder's purge window - with an hour axis, the 30-day average as a dashed line, and a tap on any column for that day's value. |

| Change-set preview | Managed objects |
|---|---|
| <img src="docs/preview.png" alt="The Setup and health page with the competing-writer scan and every object that will be created, with the Apply button" width="380"> | <img src="docs/objects.png" alt="The Objects and diagnostics page listing schedules and helpers with status chips" width="380"> |
| **Nothing is ever written silently.** Every apply shows exactly what will be created, adopted, edited, or deleted — by name — and waits for you to confirm. | The Objects and diagnostics page inventories everything the card manages, each with a status — including automations you've hand-edited, which it will never touch. |

| Card control | Removal |
|---|---|
| <img src="docs/killswitch.png" alt="The settings list with a Card control switch for all zones and one per zone, all reading Off" width="380"> | <img src="docs/danger.png" alt="The Remove everything page with its button" width="380"> |
| Every zone ships **Off**. The gear's settings list is where you hand control over, one zone at a time. | The settings list is short. Everything technical sits under **Advanced**, and removal has a page of its own. |

---

## How it works

```
   Card (this repo)                Home Assistant backend
   ┌────────────────┐              ┌────────────────────────────┐
   │ display + edit │─ writes ───▶ │ schedule helpers           │
   │ setup wizard   │─ creates ──▶ │ input helpers, sensors     │
   └────────────────┘              │ automations  ◀── execute ──┼──▶ your thermostats
                                   └────────────────────────────┘
```

When you run **Apply** on the Setup screen, the card creates a set of standard Home Assistant
objects, all tagged with the label `mzcs` so you can audit them at any time under
**Settings → Areas, labels & zones → Labels**:

<details>
<summary><b>Exactly what gets created</b> (click to expand)</summary>

**Per zone:**

| Object | Purpose |
|---|---|
| `schedule.<prefix>_<zone>_<mode>` | Your schedule, one per zone per thermostat mode (`heat`, `cool`, `heat_cool`) |
| `input_boolean.<prefix>_<zone>_enabled` | The zone's scheduling switch (created **off**) |
| `timer.<prefix>_<zone>_fan` | Backs the one-tap fan timer |
| `binary_sensor.<prefix>_<zone>_running` | True while the zone is actively heating/cooling |
| `sensor.<prefix>_<zone>_runtime_today` | Hours run today |
| `sensor.<prefix>_<zone>_runtime_mirror` | Mirrors runtime for long-term statistics |
| `sensor.<prefix>_<zone>_runtime_expected` | Today's expected hours, from the zone's own history and the weather |
| `input_text.<prefix>_<zone>_runtime_model` | The zone's learned runtime model (a small JSON blob, written nightly) |
| `input_text.<prefix>_<zone>_applied_block` | Lets manual changes hold until the next block |
| `sensor.<prefix>_<zone>_room_temp` | Power zones only: mirrors the thermostat's own reading |
| `sensor.<prefix>_<zone>_room_trend` | Power zones only: how fast that reading is moving |

**Global:** tuning numbers (deviation thresholds, alert margin, learning window), a theme
store, and an outdoor temperature sensor plus its 24-hour mean.

One more helper is created and reserved for a feature that is not shipped yet - a runtime
alert day count. It is inert; nothing reads it today.

**Automations:** the schedule engine, one fan-timer automation per zone, the nightly runtime
close (learning and scoring), the runtime anomaly alert, and an engine watchdog.

A zone with a `power_entity` also adds three global running-detection tunables
(`input_number.<prefix>_run_power_w`, `_run_delta_deg`, `_run_trend_rate`) shared by every
power zone.

**Only with a feature enabled:** off-peak holidays add a pause helper, plus -
per zone - a "holiday source" selector and, per zone and mode, a holiday schedule (see
[Which rows a holiday follows](#which-rows-a-holiday-follows)); room control adds, per zone, a target-room selector and a sensor schedule, plus one global
tunable; each zone with room sensors also gets two text helpers and its own automation.
The dry-run lists every one before anything is written.

</details>

The **schedule engine** automation applies the current block of the schedule for each *enabled*
zone's live thermostat mode at every block transition, when the thermostat's mode changes, on
Home Assistant restart, and on a 15-minute safety tick that re-asserts the current block if a
transition was ever missed. The card never changes the thermostat's mode: you change it on the
thermostat, its app or Home Assistant, and the engine follows at once. While a thermostat is in
`off`, `auto`, `dry`, `fan_only` or unavailable, the card writes nothing to that zone.

Upgrading from a release with seasons? See [Upgrading to 0.8.0-beta.7](docs/upgrade-beta7.md)
for what the first Apply deletes, the pre-Apply snapshot download, seasons that mixed modes, and
going back to beta.6.

---

## Requirements

- Home Assistant **2024.8 or newer** (enforced by HACS; developed and tested against 2026.x;
  requires native `schedule` helpers with custom block data).
- One to four `climate` entities.
- **Optional:** a `weather` entity — enables outdoor-temperature tracking, runtime learning,
  and the anomaly alert. Everything else works without one, and the preview settles to
  all-Unchanged either way (the two outdoor sensors are simply not created until a weather
  entity exists).
- **Optional:** temperature sensors per room, for the deviation chips (each room's distance
  from the zone's setpoint; with room control, from the scheduled target).

---

## Installation

> [!IMPORTANT]
> **This is a dashboard card, not an integration.** When you add it to HACS you must choose
> the category **Dashboard** (older HACS versions call the same thing **Lovelace** or
> **Plugin**). Choosing *Integration* makes HACS look for a `custom_components/` folder,
> which a card does not have — it will refuse the repository with
> *"repository structure is not compliant"*. If you see that error, this is why.

### Via HACS (recommended)

1. In Home Assistant, open **HACS**.
2. Click the three-dot menu (top right) → **Custom repositories**.
3. Paste the repository URL:
   ```
   https://github.com/Coolmanchambers/multizone-climate-scheduler-card
   ```
4. Set **Type / Category** to **Dashboard** — *not* Integration. (On older HACS this dropdown
   reads **Lovelace** or **Plugin**; pick that instead — it is the same category.)
5. Click **Add**, then search HACS for **Multi-Zone Climate Scheduler Card** and click
   **Download**.
6. Reload your browser (hard refresh, or clear the frontend cache in the Companion app).

HACS registers the dashboard resource for you — there is nothing to add to
`configuration.yaml`, and no Home Assistant restart is needed. A card only needs a browser
refresh.

### Manual

1. Download `multizone-climate-scheduler-card.js` from the
   [latest release](https://github.com/Coolmanchambers/multizone-climate-scheduler-card/releases).
2. Copy it into `config/www/`.
3. Go to **Settings → Dashboards → ⋮ → Resources → Add resource**, URL
   `/local/multizone-climate-scheduler-card.js`, type **JavaScript module**.
4. Reload your browser.

### Beta releases (optional)

Some builds ship first as **betas**, published as GitHub pre-releases. HACS hides those unless
you ask for them, so **you will never be given one by accident** — stable is the default and
requires nothing from you.

If you want to help test, enable the **Pre-release** switch on the card's device under
**Settings → Devices & services → HACS** (it's disabled by default, so you enable the entity
first, then turn it on). Betas then show up in HACS like any other update.

Rolling back is quick and safe: HACS → three-dot menu → **Redownload** → **Need a different
version?** → pick the last good one, then hard-refresh. Your schedules and helpers live in Home
Assistant, not in the card, so nothing is lost.

Full instructions, including how to confirm which version is actually running and what to put in
a report: **[Beta testing guide](docs/beta-testing.md)**.

---

## Quick start

Budget about ten minutes. **Nothing touches your thermostats until step 7 — and step 7 is
entirely up to you.** Steps 1 to 6 are safe to do at any time of day.

### 1. Add the card

On any dashboard: **Edit dashboard → Add card → search "Multi-Zone Climate Scheduler"**.
Everything below is configured in the visual editor; you never need to write YAML.

### 2. Add your zones

For each zone, give it a display name (e.g. "Upstairs") and pick its `climate` entity.
Optionally add room temperature sensors — those become the deviation chips on the card.

### 3. Pick the modes each zone schedules

Each zone gets one schedule per thermostat mode: Heat, Cool and Heat Cool. The one in force is
the one for the mode the thermostat is in right now. Under **Schedules for**, untick the modes a
zone never runs (a cooling-only unit needs only Cool); untick all three and the card never sets
that zone's temperature. Heat blocks hold a heating setpoint, Cool blocks a cooling setpoint, and
Heat Cool blocks a range with both.

### 4. Preview, then apply

Open the card's gear icon → **Advanced** → **Setup and health** → **Run dry-run preview**. You get an itemized list
of every object that will be created. Read it, then press **Apply**.

<p align="center">
  <img src="docs/preview.png" alt="The dry-run preview with the competing-writer scan and every object to be created, with the Apply button underneath" width="420">
</p>

This creates the backend objects. **Every zone is created with scheduling switched off**, so at
this point your house still behaves exactly as it did before.

### 5. Build your schedule

Tap the **Next ·** row to open the schedule editor. Pick your granularity (every day /
weekday·weekend / individual days), then tap any block to set its time, name, and temperature.
Changes stage locally until you press **Save**. If you have unsaved edits that only exist under
the current grouping, switching grouping is refused until you save or discard them, so nothing
you typed is silently dropped.

<p align="center">
  <img src="docs/schedule.png" alt="The schedule editor with granularity chips and colored temperature strips for weekdays and weekend" width="420">
</p>

The editor has one tab per mode the zone has. It opens on the thermostat's live mode, marked
with a green "now" dot; while the thermostat is off (or in another mode) it opens on the first tab
and says "Not in use while the thermostat is Off". Each block shows only the temperatures its
mode uses, and unsaved edits stay on their own tab. A zone with no modes shows "No schedule
for this zone". A fresh install seeds each mode with one
"Day" block at 06:00: Heat 68, Cool 78, Heat Cool 66/84 (°F).

Do this for **every zone and every mode it has**.

### 6. Verify before you hand over control ✅

This is the checkpoint that matters. Before enabling any zone, confirm all four:

- [ ] **Your schedules are complete and correct** — every zone, every mode it has, right times,
      right temperatures. Re-read them in the card.
- [ ] **The schedule in your thermostat's own app is turned OFF** — whichever brand and app
      you use. Also turn off any "learning" or "auto-schedule" feature.
      See the [warning below](#turn-off-your-thermostats-own-schedule-first) for why.
- [ ] **The thermostat is in the mode whose schedule you expect** (the tab with the dot).
- [ ] **You're around to watch it.** Enable during a day you'll be home, not the night before a
      trip.

### 7. Enable scheduling, one zone at a time

Gear icon. Every zone ships with **Card control** **Off**: the card writes nothing to the thermostat,
which keeps doing what it was doing (its own app schedule, if you still have one set; otherwise it
holds its last setting). Turn a zone **On** and the engine starts applying your
schedule to it at the next block.

<p align="center">
  <img src="docs/killswitch.png" alt="The settings list with a Card control switch for all zones and one per zone, all reading Off" width="460">
</p>

**Start with a single zone.** Watch it through at least one scheduled block change and confirm
the setpoint lands where you expect. Once you trust it, enable the rest. If anything looks
wrong, switch the zone back **Off** — the card stops writing at once and the thermostat holds its last setting.

---

## Important things to know

These are the things most likely to surprise you. Please read them before enabling a zone.

### Turn off your thermostat's own schedule first

> [!WARNING]
> If your thermostat's own app still has its own schedule running, you now have **two
> schedulers fighting over one thermostat.** The symptom is setpoints that appear to "change
> themselves" at odd times. Turn off the schedule — and any learning or auto-schedule feature —
> in the vendor app for every zone you enable here.

The card cannot see inside your thermostat's app, but it can see most of Home Assistant.
**Running a dry-run preview also scans your automations and scripts (up to 500) for anything else
that writes to a scheduled zone** - service calls, UI-built climate device actions, and blueprint
automations whose inputs name a zone - matching by entity, area, device and label. It is advisory
and never blocks Apply. What it cannot see is stated in the panel: automations and scripts defined
in YAML are not readable through Home Assistant's config API, blueprint automations are checked by
their configured inputs only, scenes are not scanned, and anything outside Home Assistant
automations entirely (Node-RED, vendor apps, HomeKit/Alexa routines) is invisible to it.

### Every zone ships switched off, and only you can turn it on

Zones are created with scheduling **Off**. No reconfiguration, rename, or re-apply can ever flip
that for you — enabling is always a deliberate act. Switching a zone back **Off** at any time
makes the engine stand down immediately; the thermostat holds its last setting.
That is your escape hatch during setup, testing, or any problem, and there's an all-zones master
switch above the per-zone ones.

<p align="center">
  <img src="docs/killswitch.png" alt="Card control switches, all reading Off, each zone saying the thermostat holds its last setting" width="460">
</p>

### Manual changes hold until the next block

If you nudge the temperature by hand, the engine will **not** fight you — your change holds
until the next scheduled block, then the schedule resumes. This is deliberate. If you want the
schedule re-applied right now, use **Apply now** in the schedule editor.

The hold is keyed on the *block's content* (mode, name and setpoints), not on the
thermostat. So editing the current block's temperatures in the schedule editor, or changing the
thermostat's mode, applies within the engine's next trigger (at most 15 minutes) without touching
**Apply now** - while a change made on the thermostat itself, or with the stepper, still holds
until the next block.

### A standby preset makes a zone stand down

While a zone's thermostat reports its standby preset — **`eco` by default**, the most common
name for it —
the engine leaves that zone completely alone. This is handy for away modes, and confusing if
you forgot the preset was on. If your thermostat uses a different name for the same idea
(`away`, `sleep`, ...), set it in the editor under **Features → Standby preset name**; the
card's Eco chip follows the same setting. Check your thermostat's preset list in Home
Assistant for the exact name it reports.

You can also switch the stand-down off entirely so Home Assistant owns standby — but
deliberately: with it off, the engine keeps applying schedule setpoints even while a
thermostat is in its Eco/away mode, **overriding and likely fighting the device's or its
app's own standby behavior**. Only disable it if you've turned those features off on the
device itself. The editor shows this warning when you untick it.

<p align="center">
  <img src="docs/controls.png" alt="The controls expander showing Heat, Cool, Heat-Cool, Off and Eco buttons plus fan timer chips" width="420">
</p>

### Off-peak holidays

On days that cost less to run - typically weekends, plus utility holidays - the house is
usually occupied like a weekend, and a holiday Monday should not run your Monday rows. Point
`features.off_peak_entity` (editor: **Off-peak day entity**) at a switch or binary sensor that
is **ON when today is off-peak**. While it is on, each zone runs the rows its own **On
off-peak holidays, follow** setting names (see [Which rows a holiday follows](#which-rows-a-holiday-follows)),
exactly as written. Each zone shows an **Off-peak · <its setting>** chip under the next-block
line, so you can see at a glance which rows that zone is on. If the flag is wrong for a day (a
holiday your utility does not observe), tap the chip to **treat today as a normal day** - it
resumes by itself at midnight.

> Until 0.7.11 this feature also shifted every setpoint toward comfort by an "off-peak
> offset" helper. That offset is gone in 0.7.12: the rows you pick are the whole answer, and
> they run as written. An install that has the old `input_number.<prefix>_off_peak_offset`
> helper sees it planned for deletion on the next Apply.

The card deliberately consumes ONE boolean and never reads calendars itself, so all the day
judgement stays in an entity you own and can extend. The recommended recipe is two helpers:

1. **A local calendar for the exceptions.** Settings → Devices & Services → Helpers → Create
   helper → **Local calendar**, e.g. "Peak Holidays". Add an all-day event for each utility
   holiday. (A subscribed ICS calendar works identically.)
2. **A template binary sensor combining weekend + calendar.** Create helper → **Template** →
   *Template a binary sensor*, e.g. "Off Peak Today":

   ```jinja
   {{ now().weekday() >= 5 or is_state('calendar.peak_holidays', 'on') }}
   ```

   `weekday()` is 0=Mon…6=Sun, so `>= 5` means Sat/Sun. An all-day calendar event reports `on`
   for that whole day. Weekends-only: drop the calendar term. Holidays-only: skip the template
   entirely and point `off_peak_entity` straight at the calendar — a calendar entity reads `on`
   during its all-day events, so it works as the day flag on its own. A utility with seasonal windows can extend the same template - which is exactly why
   the logic belongs to you, and any existing peak/off-peak automation can drive it on day one.

The engine fails safe: if the entity is missing or unavailable, today is a normal day and the
schedule applies exactly as written.

One nuance to the "manual changes hold until the next block" rule: an off-peak flip mid-block
changes which block is in force for a zone that follows holiday rows, and a changed block
re-applies within 15 minutes - which also releases a manual hold made during that block, the
same as any block transition. A zone on **Weekday rows** sees no change from the flip.

#### Which rows a holiday follows

By default an off-peak day runs the rows of the weekday it falls on (a holiday Monday runs
your Monday rows). Often that is not what you want: on a holiday the house is occupied like a
weekend, and the rows you already wrote for Saturday are the right ones. So each zone has its
own **On off-peak holidays, follow** setting in the gear settings:

| Choice | On an off-peak day the zone runs |
|---|---|
| **Weekday rows** (default) | The rows of the day it is - nothing changes |
| **Weekend rows** | Your Saturday rows (the weekend set on a weekday/weekend schedule) |
| **Monday … Sunday** | That day's rows |
| **Custom** | Its own holiday rows, which you edit from the schedule drawer |

Whatever you choose runs **as written**. The card keeps a holiday copy of the chosen rows per zone and mode
(you will see it in the dry-run as `schedule.<prefix>_<zone>_<mode>_holiday`) and re-syncs
it whenever you save the schedule, change the setting, or open the gear settings; the engine
reads that copy on an off-peak day. With **Custom** the copy is yours: the schedule drawer
gains a **Schedule rows / Off-peak holiday rows** switch and you edit each mode's holiday rows
like any other. An empty custom holiday schedule falls back to the normal rows rather than holding.

The setting is per zone and does not change with the thermostat's mode. Two things are not kept:
switching a zone away from **Custom** rewrites its holiday rows from the schedule rows (the card asks
first), and clearing the off-peak day entity in the card editor removes the holiday schedules
with the rest of the feature's objects on the next Apply (their rows are written to the Apply
log).

On a holiday every zone's chip names its setting - **Off-peak · Weekend rows**, **Off-peak ·
Weekday rows**, and so on - the next-block line comes from the rows in force, and the schedule
drawer badges the running set **today · holiday** with a line saying what the zone is doing. A
zone on Weekday rows shows this too: it is running its normal rows for the day, as written,
and that is the feature working. Tapping the chip means "treat today as a normal day" for every zone -
every zone goes back to its normal rows until midnight - so it asks you to confirm first.

### Running detection on power zones

A thermostat that reports `hvac_action` tells the card when it is running. Brands that never
do (some mini-splits) get a `power_entity` instead, and the provisioned running sensor is then
an OR of two measured heuristics, each of which fails on its own:

- **Power above a threshold** (default 100 W; W or kW sensors, read at creation). Some cloud
  power feeds stall for hours, so this cannot be the only branch.
- **The temperature branch:** hvac in cool (or heat), the room at least a threshold past the
  setpoint (default 1°), **and the room moving toward it** at least a threshold rate (default
  0.5 °/h). The "moving" part comes from two provisioned helpers: a template sensor mirroring
  the thermostat's own reading (`sensor.<prefix>_<zone>_room_temp`) and a statistics helper
  reporting how much it changed over a window you can size (`sensor.<prefix>_<zone>_room_trend`,
  `features.run_trend_minutes`, default 15). Without it, a unit sitting in cool with an idle
  compressor and a stuck room counted as runtime - 50 minutes of it in one morning, measured.
  A rate of 0 counts any room that is not moving the wrong way (flat included).

All three thresholds are live helpers under **Limits** (gear → **Advanced**) (created with the first
power zone), and `zones[].running` overrides them per zone at creation. The Runtime row of a
power zone says which branch is holding the sensor on (`running · 320 W`, or
`running · cooling, room falling`) and shows **power feed stale** when the power entity has been
silent for longer than the trend window while the unit is on. When both branches fail together
the sensor under-counts, never over-counts - the fail-safe direction. Other hardware than the
one this was measured on is exactly what beta testers are for: send the readout with your
report.

### Room control

A thermostat cools its whole zone from one sensor in one spot. When what you actually care
about is a different room, enable `features.steering` and tap that room on the card. The
schedule's targets then apply to **that room**: the card sets the thermostat to
`target + thermostat reading - room reading`, at most 5 °F (3 °C) away from the target. The
rest of the zone may overshoot while the room catches up; that is the point, not a bug. Tap
**Thermostat** to go back.

Worth knowing:

- **It works in heat, cool and Heat·Cool, and never changes the mode.** It follows the mode the
  thermostat is in: Heat applies the block's heat temperature, Cool its cool temperature,
  Heat·Cool both, Off nothing. A block with no temperature for that mode writes nothing, and the
  card says so. A block whose mode is `off` writes nothing and does not turn the thermostat off.
- **One writer per zone.** A zone with room sensors gets its own automation, which applies the
  schedule too; the schedule engine leaves that zone alone.
- **+/- holds until the next block**, and so does a change made at the thermostat itself (which
  also switches the zone back to the thermostat's own sensor). "Next block" means the block
  changes: its name, mode or temperatures, or the thermostat's mode. Midnight in the middle of a
  night block does not end a hold, nor does a following block with the same name and
  temperatures. A schedule that never changes (one block all week) ends a hold after 24 hours.
  While the zone is paused (guard, Eco, `off` block, thermostat off), + and - do nothing and the
  card says why.
- **A silent sensor is not used.** After 15 minutes of a heating or cooling run, or 65 minutes
  idle, without a report, the zone falls back to the thermostat and returns when the sensor
  reports again.
- **Room by time of day.** On the Schedule page's **Sensors** tab you can map stretches of the day to rooms
  ("nights follow the bedroom"). Each row is from → to → room. Leave "to" blank and it runs
  until the next one starts; set a "to" earlier than its "from" and it runs overnight. Two
  rows cannot cover the same minute. A room you tap stays until the next of these stretches
  begins, or, with none configured, until the next block.
- **Turning the zone off stops all writes**, as do the guard entity and the standby preset.
- The largest correction is tunable under **Limits** (gear → **Advanced**) (never above 5 °F / 3 °C).

### Removing the card does NOT remove what it created

> [!CAUTION]
> The helpers, schedules, sensors, and automations are real Home Assistant objects, and they
> **keep running your thermostats even after the card is gone.** Deleting the card from your
> dashboard — or uninstalling it from HACS — does not stop them, and afterwards you no longer
> have the UI that cleans them up.
>
> **Always run "Remove everything this card manages" (gear icon → **Advanced** → **Remove everything**) _before_
> deleting the card.** See
> [Uninstalling](#uninstalling) for the correct order.

<p align="center">
  <img src="docs/danger.png" alt="The Remove everything page with the Remove everything this card manages button" width="460">
</p>

### Hand-edit a generated automation and you own it from then on

Each generated automation carries a content signature. If you edit one, the card detects that
and will **never** overwrite or delete it — which also means it stops receiving improvements
when your config changes. That's the trade: edit freely, but the card steps back permanently for
that automation.

### heat·cool blocks need both temperatures

A heat·cool block sets a target *range*. Both the cool and heat values must be present, and the
card keeps a minimum gap between them: 3 °F (1.5 °C).

### Learning takes time, and needs a weather entity

Each zone learns its own daily runtime model from its own history: a baseline number of hours
plus how much the outdoor temperature moves it. There is no fixed base temperature, so a home
that runs its air conditioning into the 60s learns that instead of being told it should not.
Expect the chip to read "learning" for the first five nights, and the alert to stay silent for
the first ten. Days the unit never ran are skipped, not learned from.

The nightly close scores each day against what the model predicted. A single day far outside
the zone's own normal miss (three and a half times it, and above the alert margin) raises **HVAC running
high**. A run of days each a little over prediction accumulates and, after three weeks of
learning, raises **HVAC runtime drifting up** — the dirty-filter case a one-day rule cannot see.
The mirror image, a zone that suddenly runs far *less* than its history predicts, raises
**HVAC runtime dropped**, which usually means the running sensor or power feed stopped counting.
Weather far outside anything the model has seen never alerts; the model learns the day and
waits. No weather entity means no learning and no alerts — the rest of the card is unaffected.

Three limits, stated plainly:

- **A heat pump learns heating and cooling separately.** The model is one straight line in
  outdoor temperature, which cannot fit both sides of a balance point, so a zone's learning
  restarts when its thermostat moves between heating, cooling and heat-cool rather than letting
  one line straddle both. A model learned under a season in an earlier release keeps its history.
- **A sustained fault becomes the new normal.** The model keeps learning after a drift alert,
  so a filter that stays dirty is absorbed into the baseline within about the learn window;
  expect two or three "drifting up" notifications, then silence. Treat the first one as the
  prompt to look.
- **A very noisy zone will see an occasional single-day alert.** The spike rule is a
  3.5-sigma test against the zone's own learned scatter; on a zone whose days already swing by
  hours, expect a false one roughly once every couple of years. Raise the alert margin on the
  Limits (gear > **Advanced**) if that is too many.

### Moving or copying the card to another dashboard

**Good news: you can move the card freely and nothing needs redoing.** The card is only a
window onto objects that live in Home Assistant — your schedules, helpers, and automations
aren't stored in the card or in the dashboard. Cut and paste the card to a different dashboard,
or rebuild it there from the same config, and it reconnects to everything as soon as it loads.
Nothing is re-provisioned and no schedule is lost.

The one rule: **keep the config identical** — same `prefix`, same zone names (and the same `seasons:` until the upgrade Apply has run). What
ties a card to its objects is the prefix plus the zone names, so as long as those match, any
number of copies on any number of dashboards all drive the same system. Having the card on your
wall tablet *and* your phone dashboard is completely normal.

> [!WARNING]
> Copies with **different** configs are the thing to avoid. Because each card computes what
> *should* exist from its own config, running **Apply** on a copy that is missing a zone or
> one of a zone's modes will plan to **delete** those objects — the ones the other copy still expects.
> The preview will show you those deletions before anything happens, but it's an easy trap. If
> you want a genuinely separate setup (a test copy, a guest house), give it a *different*
> `prefix` so the two never touch each other's objects.

Two related gotchas, both of which are rename-then-recreate rather than in-place edits:
**changing the `prefix`** orphans everything under the old one and builds a fresh set, and
**renaming a zone** changes its entity ids, so the differ plans new objects plus deletion of the
old ones. Both are previewed before they run, but neither is a quick cosmetic tweak — rename
deliberately.

### Deleting a zone or a mode deletes its objects

Removing a zone or a mode from a zone plans deletion of the objects that belonged to it,
including those schedules. You always see this in the preview before confirming, and the
contents are written to the log first, but the deletion is real.

---

## Day-to-day use

The gear icon opens a short settings list: **Card control** per zone (with a status line saying
what the thermostat does), the holiday choice, **Appearance** and **Advanced**. Under **Advanced**
are **Limits** (thresholds and other live values), **Setup and health** (preview, apply, other
automations), **Objects and diagnostics**, **Card configuration** (a read-only view of everything
stored in the card's configuration) and **Remove everything**. The per-mode schedules and the room-by-time-of-day
schedule live on the Schedule page. On the round-dial layout each home tile shows the current room
reading with the set temperature under it, and a heating (orange) or cooling (blue) ring.

| I want to… | Do this |
|---|---|
| Change the temperature now | Use the **+ / −** stepper. It holds until the next block. |
| Change today's schedule permanently | Tap the **Next ·** row → tap the block → edit → **Save**. |
| Run the fan for a bit | Expand **Mode** → tap **15m / 30m / 60m**. It shuts off automatically. |
| Switch from heating to cooling | Change the thermostat's mode (on the thermostat, its app or Home Assistant). The card follows. |
| Stop all automation immediately | Gear icon → switch **Card control** for the zone (or all zones) **Off**. |
| See how much the system ran | Tap the **Runtime ·** row; tap a day for its individual runs. Switch to **30 days** for the long-term view (from the day the runtime mirror sensor was created). |
| See every card-editor setting and its current value | Gear icon → **Advanced** → **Card configuration** (read-only; it tells you where to edit). |
| Change the look | Gear icon → **Appearance**. |
| See everything the card manages | Gear icon → **Advanced** → **Objects and diagnostics**. |
| Report a bug | Gear icon → **Advanced** → **Objects and diagnostics** → **Build report**. |
| Move the card to another dashboard | Just move it — see [Moving or copying the card](#moving-or-copying-the-card-to-another-dashboard). Nothing is re-provisioned. |

You can also edit any schedule from **Settings → Devices & Services → Helpers** using Home
Assistant's own schedule editor — the card reads whatever is there.

---

## Configuration reference

> **Use the visual editor to configure this card.** Edit the dashboard, then click the pencil on
> this card. It is *not* behind the card's gear icon — that opens the settings panel, which tunes
> a card that is already configured (**Advanced** → **Card configuration** shows all of these values read-only and
> points back here). The visual editor writes the current shape for everything you
> change through it. (It does not retro-fix a hand-written config you paste in.)
>
> Hand-writing this YAML is supported but easy to get subtly wrong, because a config that looks
> fine can still carry a value that ends up baked into entity names. The clearest example is
> `zones[].name`: it determines the zone's entity ids, so a typo or a later rename plans new
> objects plus deletion of the old ones. Leaving out `zones[].modes` gives the zone all three mode
> schedules. Other fields silently fall back to defaults you may not have intended.
>
> If you do write it by hand, run the dry-run (gear icon → **Advanced** → **Setup and health** → **Run dry-run preview**)
> and read it before applying. A healthy, fully provisioned install settles to all Unchanged.

The reference below is for understanding what the editor produced, and for YAML-mode users who
have read the warning above. Old config shapes keep working: see
[config compatibility](docs/config-compatibility.md). `seasons:` and `season_switch:` are
upgrade-only: an upgraded config keeps them so the first Apply can find the old season
schedules, seed the new mode schedules from them, then delete them. A fresh install leaves them
out. See [Upgrading to 0.8.0-beta.7](docs/upgrade-beta7.md).

```yaml
type: custom:multizone-climate-scheduler-card
prefix: climate                       # namespace for all created objects
zones:
  - name: Downstairs
    entity: climate.downstairs_thermostat
    modes: [cool]                     # optional: heat | cool | heat_cool; leave out for all three
  - name: Garage
    entity: climate.garage_thermostat
    modes: []                         # no schedules: the card never sets this zone's temperature
  - name: Upstairs
    entity: climate.upstairs_thermostat
    power_entity: sensor.upstairs_hvac_power   # optional (watts): running detection
                                      # for brands without hvac_action, see below
    room_sensors:                     # optional, drives deviation chips
      - sensor.bedroom_3_temperature           # uses the entity's own name
      - entity: sensor.zb_landing_temp_sensor      # or label it yourself
        name: Landing
        last_seen: sensor.zb_landing_temp_sensor_last_seen  # optional, see below
weather_entity: weather.home          # optional, enables runtime learning
features:
  fan_timer: [15, 30, 60]             # minutes; use [] to hide the fan chips
  anomaly_alerts: true
  fan_guard: input_boolean.help_fan   # optional: fan-off automations stand
                                      # down while this helper is on
  eco_preset: away                    # optional: standby preset the engine
                                      # respects ('eco' default; false disables)
  off_peak_entity: binary_sensor.off_peak_today  # optional: ON = today is off-peak,
                                      # each zone runs the rows its holiday
                                      # setting names (gear settings)
  steering: false                     # optional: room control
display:                              # optional, presentation only
  last_seen: always                   # always | ageing | off
  ageing_minutes: 45
  stale_hours: 3
```

| Key | Type | Default | Notes |
|---|---|---|---|
| `prefix` | string | `climate` | Lowercase letters, digits and underscores. The visual editor slugifies what you type; hand-written YAML is used as-is, so keep to that shape. Running two cards? Give each a prefix that is not another card's prefix plus `_` plus the start of one of that card's zone names: `climate` with a zone *House X* and `climate_house` with a zone *X* generate the same entity ids and would share (and delete) each other's objects. |
| `zones[].name` | string | — | Display name; also determines the zone's entity ids. |
| `zones[].entity` | string | — | Any `climate.*` entity. |
| `zones[].room_sensors` | list | — | Temperature sensors shown as deviation chips. Each item is either an entity id or `{entity, name, last_seen}` when you want a different label than the entity's friendly name, or a last-seen companion. |
| `zones[].room_sensors[].last_seen` | string | — | Optional timestamp entity carrying when the sensor's device last actually reported (e.g. a Zigbee2MQTT `_last_seen` entity). When set and reporting, it joins the stale check for that row and shows an age label; if it goes missing or unavailable the row quietly falls back to the standard check, with no age shown. The editor can suggest matches. Without it the row behaves exactly as before. |
| `zones[].power_entity` | string | — | Optional power sensor (W or kW, read at creation) for the zone's equipment. When set, the provisioned running-detection uses power draw above a threshold OR "hvac active, room past setpoint **and moving toward it**" instead of `hvac_action` - for brands that never report `hvac_action` (some mini-splits). See [Running detection on power zones](#running-detection-on-power-zones). In `heat_cool` mode only the power branch applies (the setpoint is a pair). Applies when the running sensor is created; an existing sensor keeps its detection until deleted and re-applied. Deleting it also removes that zone's `runtime_today` helper (Home Assistant removes a helper whose source entity is deleted), so the next preview shows **two** creates for the zone; both come back under the same entity ids and the runtime history continues. |
| `zones[].running` | object | — | Optional per-zone overrides of the running-detection thresholds, `{ power_w, delta_deg, trend_rate }`, baked into that zone's running sensor when it is created (power zones only). Leave out to use the live helpers under Limits. `trend_rate: 0` counts a flat room too (close to the pre-0.7.10 behaviour). |
| `features.run_trend_minutes` | number | `15` | Minutes of thermostat readings the provisioned room-trend helper looks back over (power zones only; applies when the helper is created, 1-240). |
| `zones[].modes` | list | all three | Which mode schedules the zone has: any of `heat`, `cool`, `heat_cool`. Leave out for all three; `[]` means no schedules at all, and the card never sets that zone's temperature. The editor's per-zone **Schedules for** checkboxes write it. |
| `seasons[].key` | string | — | Upgrade only (beta.7): names the old season objects to migrate and delete; nothing else reads it. |
| `seasons[].name` | string | — | Upgrade only (beta.7): names the old season objects to migrate and delete; nothing else reads it. |
| `seasons[].default_mode` | enum | — | Upgrade only (beta.7): names the old season objects to migrate and delete; nothing else reads it. |
| `season_switch` | enum | `manual` | Upgrade only (beta.7): names the old season objects to migrate and delete; nothing else reads it. |
| `weather_entity` | string | — | Enables outdoor tracking, runtime learning, and alerts. |
| `features.fan_timer` | list | `[15,30,60]` | Fan timer presets, in minutes. Omitting the key keeps the defaults; set it to `[]` to hide the chips and skip the fan timers and their automations. |
| `features.anomaly_alerts` | bool | `true` | Creates the nightly runtime alert automation (it reads the verdict the nightly close writes). |
| `features.fan_guard` | string | — | A helper that suppresses fan-off while it is on. |
| `features.eco_preset` | string \| `false` | `eco` | Standby preset the engine stands down for; `false` disables the gate. |
| `units` | `F` \| `C` | `F` | Temperature units for the provisioned helpers and templates (deviation thresholds, largest room-control correction, outdoor and room-temp sensors, the runtime model's temperature scale). The default is °F, as every install before this option was; set `C` on a Celsius install (the settings panel hints when your Home Assistant is metric). Changing it on a provisioned install plans Updates on those helpers, and Home Assistant clamps their current values into the new ranges - re-check Limits afterwards. |
| `zones[].guard_entity` | string | — | Optional `input_boolean` or `binary_sensor`. While it is **on** the engine stands down for this zone and leaves the thermostat as it is; it resumes at its next trigger once the guard is off. For external writers that are not a thermostat preset - a demand-response bump, a presence flag. |
| `features.off_peak_entity` | string | — | A `binary_sensor` or `input_boolean` that is **ON when today is off-peak**. While on, each zone runs the rows its holiday setting names, as written. Omit to keep the feature off. See [Off-peak holidays](#off-peak-holidays). (`features.off_peak_offset`, the 0.7.5-0.7.11 comfort-offset seed, is ignored since 0.7.12 and can be deleted from the config.) |
| `features.steering` | bool | `false` | Room control: tap a room and the scheduled targets apply to it, plus an optional room-by-time-of-day schedule. Adds per-zone helpers and one automation per zone with room sensors on the next Apply. See [Room control](#room-control). |
| `layout` | `nest` | — | Beta (0.8.0-beta.1). Opt-in round-dial layout modelled on the classic Nest app: zone tiles, a dial, a Mode / Eco / Fan / Schedule / History bar, and a display-only sensor list with report ages. Leave out for the standard layout. |
| `display.last_seen` | enum | `always` | Age label on room rows that have a `last_seen` companion: `always`, `ageing` (only past the ageing threshold), or `off`. Rows without a companion never show one. |
| `display.ageing_minutes` | number | `45` | Age at which the label turns amber (and appears, in `ageing` mode). |
| `display.stale_hours` | number | `3` | Hours without a report before a reading is greyed out and marked stale. |

---

## Uninstalling

> [!CAUTION]
> **Do these steps in order.** The backend objects outlive the card. If you delete the card
> first, its automations keep driving your thermostats and the cleanup UI is gone.

1. On the card: gear icon → **Advanced** → **Remove everything** → **Remove everything this card manages…**

   <p align="center">
     <img src="docs/danger.png" alt="The Remove everything page with the Remove everything this card manages button" width="460">
   </p>

2. Answer the **Are you sure?** prompt. Nothing has been read or deleted yet.
3. Read the red preview listing every object that will be deleted.
4. **Type your entity prefix** (`climate` unless you changed it) into the confirmation box. The
   delete button stays disabled until it matches exactly — and the list is re-checked against
   Home Assistant at that moment, so if anything changed since the preview you're asked to
   review it and confirm again.
5. Confirm. The card switches all zones **off first** (so your thermostats hand back to their own
   apps immediately), then removes the automations, sensors, schedules, and helpers in dependency
   order, writing contents to the log as it goes.
6. Delete the card from your dashboard.
7. Uninstall from HACS if you're done with it.

If you skip step 1 and later want to clean up by hand, everything the card created carries the
`mzcs` label: **Settings → Areas, labels & zones → Labels → mzcs** lists all of it.

---

## Troubleshooting

**HACS says "repository structure is not compliant".** The repository was added under the
wrong category. This is a **Dashboard** card (called **Lovelace** or **Plugin** in older HACS
versions), not an Integration. Remove the custom repository and re-add it with the correct
category.

**The card doesn't appear after installing.** Hard-refresh the browser. In the Companion app,
use **Settings → Companion App → Troubleshooting → Reset frontend cache**, then force-quit and
reopen.

**My schedule isn't being applied.** Check, in this order: (1) the zone's scheduling switch is
**On**; (2) the thermostat isn't in its standby preset; (3) the thermostat is in Heat, Cool or
Heat Cool, and the zone has a schedule for that mode (the Schedule page tab with the dot);
(4) `automation.<prefix>_schedule_engine` is enabled. The engine watchdog will notify you if that
automation goes missing or off for five minutes.

**Setpoints change at times I didn't schedule.** Almost always the vendor app's own schedule is
still active — see [the warning above](#turn-off-your-thermostats-own-schedule-first).

**Runtime says "learning" forever, or "no weather entity".** The chip needs a weather entity
and five learned nights. Nights are learned only when the outdoor mean is available and the
unit ran at all that day; there is no warm-day rule any more. If you removed the weather
entity later, the outdoor sensors stay but read unknown, and the chip says "no weather entity".

**A power zone's Runtime row says "power feed stale".** The power sensor has not reported for
longer than the trend window while the unit is on - some cloud integrations go quiet for hours.
The running sensor is relying on the temperature branch meanwhile (room past setpoint and
moving toward it), which under-counts at setpoint hold; the chip is there so you know why.

**I set `power_entity` on a zone and its running sensor did not change.** The power heuristic
is applied when the running sensor is *created*; an existing sensor keeps whatever detection it
was created with. To switch it: delete that zone's `binary_sensor.<prefix>_<zone>_running`
helper in Home Assistant (Settings → Devices & services → Helpers), then run the preview. Expect
**two** creates for the zone, not one: Home Assistant removes the `runtime_today` helper along
with the running sensor it reads from. Apply recreates both under their original entity ids, so
the runtime history carries on with a gap of a few minutes. Between the delete and the Apply the
card hides that zone's Runtime row, because the sensor it reads does not exist yet; it returns
with the Apply.

**Apply says an automation was "kept".** That automation was hand-edited, so the card left it
alone on purpose — **Objects and diagnostics** marks it *Customized*. Delete it manually if you want a
fresh generated copy.

**Re-running Apply keeps showing the same edit.** Open an issue and attach a diagnostics report — a
healthy install settles to "Unchanged" for everything after one apply.

**I have no weather entity — where are the outdoor sensors?** They are only created when a
weather entity is configured; without one the preview settles to all-Unchanged and nothing else
is affected (**Objects and diagnostics** may list the pair as *Missing*, which just means "not created").
An outdoor pair that already exists is never deleted if you later remove the weather entity.

**Reporting a bug — send a diagnostics report.** Gear icon → **Advanced** → **Objects and diagnostics** → **Build report**.
It gathers the card version, your Home Assistant version, the shape of your configuration, the
result of your last preview, and the status of everything the card manages.

> [!NOTE]
> **Your entity ids and the names you gave your zones and rooms are left out by default.** So are
> your entity prefix and the value of any free-text option. What remains is
> structure: how many zones and modes, which options are set, your per-zone scheduling switch
> states, the result of your last preview, and your browser and platform (e.g. "Chrome on
> Android") — not your device model or OS build.
>
> There is a tick-box to include the identifiers if a maintainer asks, and the report is shown to
> you in full before you copy it, so you always see exactly what you are sharing.

---

## Not in this release

Being upfront so nothing surprises you. These are planned, not shipped:

- **Actionable mobile notifications for the runtime alerts.** Today's alerts are persistent
  notifications; a "that was normal" action that widens the zone's band is planned. A sun or
  cloud-cover term for the runtime model is planned too (the model is temperature-only today).
- **Automatic area/category assignment** for created objects. Everything gets the `mzcs` label.

---

## Development

```bash
npm install
npm run dev        # Vite dev server with the mock-hass harness (no HA needed)
npm test           # unit suite
npm run typecheck
npm run build      # release bundle -> dist/multizone-climate-scheduler-card.js
npm run build:dev  # parallel dev element (multizone-climate-scheduler-card-dev)
```

`npm run build:dev` produces a bundle that registers a separate
`multizone-climate-scheduler-card-dev` element, so you can run a development copy alongside the
HACS-installed release on the same Home Assistant instance.

The pure logic (schedule resolution, naming, the provisioning differ, the runtime model) lives in
`src/lib/` with no Lit or Home Assistant imports, and is unit-tested. All Home Assistant
touchpoints are isolated in `src/ha-adapter.ts`.

Documentation screenshots are real renders of the card, captured from the dev harness — see
`scripts/shoot.py`.

See [CONTRACT.md](CONTRACT.md) for the frozen naming and schema contract, and
[CHANGELOG.md](CHANGELOG.md) for release history.

## Contributing

Issues and pull requests are welcome — and while the project is still finding its feet, bug
reports are especially valuable. For bugs, the fastest thing you can send is a **diagnostics
report** — gear icon → **Advanced** → **Objects and diagnostics** → **Build report** — which carries the versions, your
configuration's shape and the last preview result, with your entity ids and room names left out
by default.

If you'd like to test changes before they reach everyone, see the
[Beta testing guide](docs/beta-testing.md).

## Support

Everything here runs in my own house before it ships anywhere else. If it saved you an evening,
[a coffee](https://buymeacoffee.com/Coolmanchambers) is welcome — entirely optional, and a good
bug report is worth just as much.

## License

[MIT](LICENSE)
