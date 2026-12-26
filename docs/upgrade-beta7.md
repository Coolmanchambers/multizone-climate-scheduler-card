# Upgrading to 0.8.0

For anyone coming from 0.7.17, another release with seasons, or beta.1 to beta.6. Read it before the
first Apply. A fresh install can skip it, and so can beta.7 and beta.8: they already did this. They need
one Apply, which only updates the schedule engine and each room-control automation.

## In short

1. Update the card in HACS and hard-refresh the browser. Nothing in Home Assistant changes yet, and
   the old schedule automation keeps running your schedules. No card config edits are needed.
2. Read the list below, then open the gear > **Set up: preview and apply** > **Run dry-run preview**.
3. Apply when no `off` block is running (see point 5). Keep the snapshot file it downloads.
4. Run the preview again. Everything should be Unchanged.
5. Open each zone's **SCHEDULE** page and check every mode.

Until you Apply, the Schedule page says the mode has no schedule yet. Your old rows are still there.

## What changes

| 0.7.17 | 0.8.0 |
|---|---|
| One schedule per zone per season | One schedule per zone per mode: Heat, Cool, Heat Cool |
| You or the weather pick the season | The thermostat's own mode picks the schedule |
| A block can switch the thermostat's mode, or turn it off | The card never changes the mode |
| Tabbed layout | Round dial, the only layout. A saved `layout:` is ignored |
| Comfort steering (`features.steering`) | Room control, same key, new automations |
| Next-block sensor, season helpers | Gone |

Change the mode on the thermostat, in its app or from Home Assistant, and the card follows at once.
While the thermostat is off, or in a mode with no schedule (auto, dry, fan), the card writes nothing
to that zone.

## Read these before you Apply

**1. The first Apply deletes things.** Every season schedule, its holiday copy, the season selector,
the season mode selector, the two season day settings and the next-block sensor are deleted once the
new schedules exist and have been read back. The preview lists each one under Delete. Anything
outside the card that uses them (a dashboard card, an automation, a template) stops working. Search
Home Assistant for `_season`, `next_block` and your old season names first.

**2. A snapshot downloads first, and Apply refuses without it.** Before it changes anything, Apply
downloads `mzcs-snapshot-<prefix>-<date>-<time>.json` with every object the card manages, exactly as
Home Assistant holds it. If the browser cannot build or save it, nothing is changed. Keep the file
until a preview shows everything Unchanged. The format is in [apply-snapshot.md](apply-snapshot.md).

**3. Rows you edited by hand are carried over.** Each mode schedule starts from the old season that
ran most in that mode, with its times, temperatures and block names. Holiday rows go the same way.

| New schedule | Starts from |
|---|---|
| Cool | the season with most cooling time; failing that, the cool temperatures of the heat-cool season |
| Heat Cool | the season with most heat-cool time |
| Heat | the season with most heating time; failing that, the heat temperatures of the heat-cool season |

- **Two seasons in the same mode:** only the one that ran most in it is used. The other one's rows are
  not merged.
- **Rows that do not fit are left out.** A row with no temperature for the mode is dropped from that
  mode's schedule, and an `off` row is dropped everywhere. That leaves a gap, shown as an **Off** bubble:
  the card writes nothing then and the thermostat keeps its last setting. You can fill it on the
  Schedule page.
- **A mode no old season ran** gets the default: one all-day block, Heat 68, Cool 78, Heat Cool 66 to 84
  (20, 26 and 19 to 29 on a card set to Celsius). It runs whenever the thermostat is in that mode.
- The Apply log says where each schedule came from and how many rows it dropped.

**4. Zones that should not be scheduled.** Untick all three under **Schedules for** in the card editor
(`modes: []`) before Apply, or only the modes a zone never runs. Otherwise the zone gets three
schedules, and the card writes its temperature in any of those modes while its Card control is on.

**5. What the thermostats do meanwhile.** A zone with Card control off is not touched. With it on:

- The old automation keeps its schedules until it is replaced. The new one then sends the current
  block's temperatures once, within 15 minutes. If the zone was on schedule, that is the same temperature.
- **A temperature you set by hand is replaced then,** instead of holding until the next block.
- **A thermostat turned off by an `off` block stays off.** The old release turned it back on at the next
  block; 0.8.0 never changes the mode. With Card control on, the preview names any such zone above the Apply button. Apply at a time when no `off` block is running, or turn the
  thermostat back on yourself afterwards.
- **`off` blocks no longer turn anything off,** and a new season no longer switches heat to cool. If you
  relied on either, change the mode yourself or with an automation of your own.

**6. Room control replaces comfort steering.** Only with `features.steering: true`. The old steering
automation, override timers and steering settings are deleted, and each zone with room sensors gets its
own automation. If you edited the engine or the steering automation by hand, Apply refuses and says
why, so two automations never write one thermostat.

**7. Runtime learning** keeps what it learned. It restarts only when the thermostat moves between
heating, cooling and heat-cool.

## How to go back

An older release needs the season objects the first Apply deleted, so redownloading it is not enough.
Before that Apply, it is: redownload the old version in HACS and hard-refresh.

A full Home Assistant backup from before the Apply is the simplest way back, together with the old
version in HACS. Without one:

1. Turn each zone's **Card control** off, so nothing writes the thermostats.
2. With room control on: in Settings > Automations, delete "<prefix>: <zone> room control" for every zone
   that has one, so two automations never write one thermostat.
3. Get the season schedules back, one of two ways:
   - **Exact:** restore the season objects from the snapshot, as
     [apply-snapshot.md](apply-snapshot.md#restoring-by-hand) describes. It needs a websocket client.
   - **By retyping:** skip this step. The older release creates its season schedules again in step 5,
     with default rows. Retype yours in the card, reading them from the snapshot file.
4. In HACS, redownload the older version (for example v0.7.17) and hard-refresh the browser.
5. Run its preview, then Apply, then the preview again: it should show everything Unchanged. It puts back
   its own automations and next-block sensor and leaves the mode schedules alone. Delete those by hand if
   you want them gone.
6. Check the season and the schedules, then turn **Card control** back on.

Edits you made to the mode schedules in 0.8.0 do not flow back to the season schedules.
