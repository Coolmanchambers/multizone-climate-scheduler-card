# The pre-Apply snapshot

Since 0.8.0-beta.7, an Apply that updates or deletes anything first reads every object the card
manages (label `mzcs`) and downloads it as one JSON file:
`mzcs-snapshot-<prefix>-<YYYYMMDD-HHMMSS>.json`. If any object cannot be read, Apply refuses and
changes nothing. Keep the file until a dry-run is all Unchanged.

It is a restore point for the objects Apply overwrites or removes, for example the season
schedules, their holiday twins and the season selector that beta.7 replaces with one schedule
per thermostat mode. A full Home Assistant backup made before Apply is still the last resort.

## Format (version 1)

```json
{
  "format": "mzcs-apply-snapshot",
  "version": 1,
  "created": "2026-12-18T17:00:00.000Z",
  "card_version": "0.8.0-beta.7",
  "prefix": "climate",
  "card_config": { "type": "custom:multizone-climate-scheduler-card", "zones": [] },
  "objects": [
    {
      "id": "schedule.climate_upstairs_summer",
      "kind": "schedule",
      "config": {
        "id": "climate_upstairs_summer",
        "name": "Climate Upstairs Summer",
        "monday": [{ "from": "06:00:00", "to": "22:00:00", "data": { "block": "Day", "mode": "cool", "cool_temp": 76 } }]
      },
      "state": "on",
      "attributes": {}
    },
    {
      "id": "input_select.climate_season",
      "kind": "helper",
      "config": { "id": "climate_season", "name": "Climate season", "options": ["Summer", "Winter"] },
      "state": "Winter",
      "attributes": {}
    },
    {
      "id": "sensor.climate_next_block",
      "kind": "template_sensor",
      "state": "unknown",
      "attributes": {},
      "config_entry_id": "01ABC"
    },
    {
      "id": "automation:climate_mzcs_engine",
      "kind": "automation",
      "config": { "id": "climate_mzcs_engine", "alias": "Climate: schedule engine", "triggers": [], "actions": [] }
    }
  ]
}
```

| Field | Meaning |
|---|---|
| `objects[].id` | Entity id; automations are `automation:<unique id>` |
| `objects[].config` | Helpers and schedules: the storage item exactly as `<domain>/list` returned it. Automations: the body from `config/automation/config/<id>` |
| `objects[].state`, `attributes` | Live state at Apply time (helpers, schedules, sensors) |
| `objects[].config_entry_id` | Flow-created sensors: the owning config entry. Their template or statistics body is not readable, so it is not in the file; the card recreates them on Apply |
| `objects[].not_stored` | `true` for an automation that has an entity but no stored config (defined in YAML, or already removed). Apply never writes it, so there is nothing to restore |

## Restoring the season objects (beta.7)

From beta.7 the card does the season part for you: card settings > Advanced > **Setup and
health** > **Restore old season objects from a snapshot**. It reads the file as untrusted input
and refuses it whole unless `format` is `mzcs-apply-snapshot`, `version` is 1 and `prefix` is this
install's. It then takes only the season schedules (`schedule.<prefix>_<zone>_<season>`), their
holiday twins, `input_select.<prefix>_season` and its three settings (`_season_mode`,
`_season_confirm_days`, `_season_dwell_days`); everything else in the file is ignored. Each one is
shape-checked (times, plain row values, options, number range); a bad one is refused and listed.
An object that already exists is kept, never overwritten. The rest are created with their saved
name, rows, options or range and state, labelled `mzcs`, and read back. Nothing is updated or
deleted, and a failure on one object does not stop the others. Automations and flow-created
sensors are not restored: the dry-run of the release you go back to writes those.

## Restoring by hand

Do this only to go back to the objects as they were, for example before rolling the card back to
an earlier release. Turn each zone's **Card control** off first so nothing writes the thermostats
meanwhile.

1. **A schedule** (`kind: schedule`): Settings > Devices & services > Helpers > Create helper >
   Schedule, named exactly as `config.name`, so its id becomes the one in `id`. Then copy each
   day's rows from `config.monday` ... `config.sunday`. HA's schedule editor does not show block
   data, so the simplest exact restore is the websocket command `schedule/create` with the whole
   `config` object minus `id` (Developer tools cannot send it; any websocket client can).
2. **A select, number, text, boolean or timer** (`kind: helper`): create the helper of that type
   with `config.name` and the options, range or duration in `config`, then set its state to
   `state` (for the season selector, the option that was active).
3. **An automation**: Settings > Automations > Create > Edit in YAML, paste `config` (it keeps
   its `id` and its `[mzcs-sig:...]` signature, so the card recognises it as its own and
   untouched).
4. Add the `mzcs` label to each restored entity, so the card manages it again.
5. Run the card's dry-run. Objects the current release no longer wants show as Delete: that is
   expected after a restore on the newer release. After rolling the card back, its dry-run should
   then plan only the automation Updates for its own generation.
