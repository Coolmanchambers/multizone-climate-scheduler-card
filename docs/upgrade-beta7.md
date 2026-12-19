# Upgrading to 0.8.0-beta.7: schedules per thermostat mode

Beta.7 replaces seasons with one schedule per thermostat mode. Read this page before the first
Apply on an install that ran an earlier release. A fresh install can skip it.

## What changes

| Before (beta.6 and earlier) | After (beta.7) |
|---|---|
| One schedule per zone per season | One schedule per zone per mode: Heat, Cool, Heat Cool |
| You pick the season in the card | The thermostat's own mode picks the schedule |
| Season selector, season settings | Gone |
| Next-block sensor | Gone |

The card never changes the thermostat's mode. Change it on the thermostat, in its app or from
Home Assistant, and the card follows within a minute. While the thermostat is off, or in a mode
with no schedule (auto, dry, fan), the card writes nothing to that zone.

## Read these before you Apply

**1. The first Apply deletes things.** Every season schedule, its holiday copy, the season
selector, the season mode selector, the two season day settings and the next-block sensor are
deleted once the new schedules exist and have been read back. The dry-run lists each one under
Delete. Anything outside the card that uses them (a dashboard card, an automation, a template)
stops working. Search Home Assistant for `_season` and `next_block` first.

**2. A snapshot downloads first, and Apply refuses without it.** Before it changes anything,
Apply downloads `mzcs-snapshot-<prefix>-<date>-<time>.json` with every object the card manages,
exactly as Home Assistant holds it. If the browser cannot build or save it, nothing is changed.
Keep the file until a dry-run shows everything Unchanged. The format is in
[apply-snapshot.md](apply-snapshot.md).

**3. Check what each new schedule was seeded from.** Each mode schedule starts from the old
season that ran most in that mode:

| New schedule | Seeded from |
|---|---|
| Cool | the season with most cooling time; failing that, the cool temperatures of the heat-cool season |
| Heat Cool | the season with most heat-cool time |
| Heat | the season with most heating time; failing that, the heat temperatures of the heat-cool season |

**No matching season means the default.** A mode no old season ran (a cooling-only house gets
Heat and Heat Cool schedules too), or one whose rows were all dropped, starts from the default:
one Day block all week from 06:00, Heat 68, Cool 78, Heat Cool 66 to 84 (these numbers are not
converted on a Celsius install: edit them). It runs whenever the thermostat is in that mode. Restrict the zone's modes (`modes:`) before
Apply if it never runs them, or edit the schedule afterwards. The Apply log names each one.

**Mixed-mode seasons lose rows.** If one old season mixed modes (cool in the day, heat at night,
an `off` block), each new schedule keeps only the rows it has temperatures for. An `off` row is
dropped everywhere; a cool-only row does not appear in the Heat schedule. A dropped row leaves
a gap: during it the card writes nothing and the thermostat keeps its last setting. A schedule
with gaps shows read-only in the card; fill the gaps in Home Assistant's own schedule editor
(Settings > Devices & services > Helpers) to edit it in the card again. The Apply log says where
each schedule came from and how many rows it dropped. Open each new schedule afterwards and
check it.

**4. Zones that should not be scheduled.** Give such a zone `modes: []` in the card config
before Apply. Otherwise it gets three new schedules, and the card writes its temperature
whenever it is in one of those modes and its Card control is on.

**5. Room control, learning and alerts.** Room control and runtime learning follow the live mode
too. Learning keeps what it learned under a season; it restarts only when the thermostat moves
between heating, cooling and heat-cool.

## How to go back to beta.6

Beta.6 needs the season objects the first beta.7 Apply deletes, so going back is a restore, not
just a downgrade.

1. Turn each zone's **Card control** off so nothing writes the thermostats.
2. Still on beta.7, restore the season objects from the snapshot: card settings > Advanced >
   **Setup and health** > **Restore old season objects from a snapshot**. Pick the snapshot file;
   the card checks it belongs to this install and lists what it will create. **Restore** then
   creates the season schedules, their holiday rows, the season select (with the option that was
   active) and its 3 settings exactly as saved, and reads each one back. It never changes or
   removes anything, never touches automations or thermostats, and keeps any object that already
   exists. The button stays off while any zone has Card control on. Every object that could not
   be restored is listed with the reason. To restore by hand instead, see
   [apply-snapshot.md](apply-snapshot.md#restoring-by-hand). A full Home Assistant backup from
   before the Apply also works.
3. In HACS, download beta.6 and hard-refresh the browser. Check the version in the card settings.
4. Run beta.6's dry-run. On a three-zone install it plans **Create 1** (the next-block sensor
   beta.7 removed, which is not part of the restore), **Update 4** (its own engine, the two room
   automations and runtime learning) and **Delete 0**. It leaves the mode schedules alone (they
   mean nothing to it; delete them by hand if you want them gone).
5. Apply, then run the dry-run again: it should show everything Unchanged.

Edits you made to the mode schedules under beta.7 do not flow back to the season schedules.
