import { describe, it, expect } from 'vitest';
import type { HassLike } from '../src/ha-types';
import { roomControl, roomInUse, roomNotes, shownSummary, holdValue } from '../src/lib/room-card';
import { climateSummary } from '../src/ha-adapter';

const ZONE = {
  entity: 'climate.zone_one_thermostat',
  name: 'Zone One',
  room_sensors: [{ entity: 'sensor.room_a_temperature', name: 'Room A' }],
};
const NOW = 1_800_000_000;

/** A provisioned, enabled zone; `st` is what the automation stored. */
function hass(st: object, hold = '', enabled = 'on'): HassLike {
  const e = (state: string, attributes: Record<string, unknown> = {}) => ({ state, attributes });
  return {
    states: {
      'climate.zone_one_thermostat': e('heat', { temperature: 74, current_temperature: 70 }),
      'input_boolean.climate_zone_one_enabled': e(enabled),
      'input_text.climate_zone_one_room_state': e(JSON.stringify(st)),
      'input_text.climate_zone_one_room_hold': e(hold),
      'input_select.climate_zone_one_target_room': e('Room A'),
    },
  } as unknown as HassLike;
}
const read = (h: HassLike) => roomControl(h, 'climate', ZONE, NOW)!;
const summary = (h: HassLike) => shownSummary(climateSummary(h, ZONE.entity), read(h));

describe('what a room-controlled zone shows', () => {
  it('shows the target, not the number the thermostat was told', () => {
    const h = hass({ k: 'heat|70|0', c: [74], x: '' });
    expect(summary(h).setpoint).toBe(70);
    expect(roomInUse(read(h))).toBe('sensor.room_a_temperature');
    expect(roomNotes(read(h))).toEqual(['Thermostat set to 74°.']);
  });

  it('a running hold wins over the last computed target; an expired one does not', () => {
    const st = { k: 'heat|70|0', c: [74] };
    expect(summary(hass(st, JSON.stringify({ h: 68, c: null, until: NOW + 60 }))).setpoint).toBe(68);
    expect(summary(hass(st, JSON.stringify({ h: 68, c: null, until: NOW - 60 }))).setpoint).toBe(70);
  });

  it('Heat-Cool shows the pair', () => {
    const s = summary(hass({ k: 'heat_cool|68|76|-1', c: [68, 76] }));
    expect([s.setpoint, s.targetLow, s.targetHigh]).toEqual([null, 68, 76]);
  });

  it('a zone that is off, or standing down, shows the live thermostat', () => {
    expect(summary(hass({ k: 'heat|70|0', c: [74] }, '', 'off')).setpoint).toBe(74);
    expect(summary(hass({ k: '', c: [], x: 'eco' })).setpoint).toBe(74);
    expect(roomInUse(read(hass({ k: '', x: 'eco' })))).toBe('');
  });

  it('a silent room is named, and the thermostat is what is in use', () => {
    const rc = read(hass({ k: 'heat|70|-1', c: [70], x: 'silent' }));
    expect(roomInUse(rc)).toBe('');
    expect(roomNotes(rc)).toEqual(['Room A has not reported. Using the thermostat until it does.']);
  });

  it('no helper yet (Apply not run) = no room control', () => {
    const h = hass({});
    delete h.states['input_text.climate_zone_one_room_state'];
    expect(roomControl(h, 'climate', ZONE, NOW)).toBeNull();
  });
});

// Review H4: an enabled zone with no computed command wrote the thermostat
// directly, and the automation then overwrote it with the schedule.
describe('when +/- stores a hold instead of writing the thermostat', () => {
  it('holds while the automation owns the zone, including before its first run', () => {
    expect(read(hass({ k: 'heat|70|0' })).holds).toBe(true);
    expect(read(hass({})).holds).toBe(true);
    expect(read(hass({ k: '', x: 'nodata' })).holds).toBe(true);
    expect(read(hass({ k: '', x: 'disabled' })).holds).toBe(true);
  });

  it('writes directly when the zone is off or the automation is standing down on purpose', () => {
    expect(read(hass({ k: 'heat|70|0' }, '', 'off')).holds).toBe(false);
    for (const x of ['off', 'eco', 'guard', 'noblock']) expect(read(hass({ k: '', x })).holds, x).toBe(false);
  });

  // Review 2, H4: 'guard' with an empty key still wrote the thermostat.
  it('an enabled zone is never written directly, and says why when + and - are off', () => {
    for (const x of ['off', 'eco', 'guard', 'noblock']) {
      const rc = read(hass({ k: '', x }));
      expect([rc.enabled, rc.holds], x).toEqual([true, false]);
      expect(roomNotes(rc).join(' '), x).toContain('unavailable');
    }
    expect(read(hass({ k: '', x: 'guard' }, '', 'off')).enabled).toBe(false);
  });

  // Review 3, H4: switching the option off in the card config left the
  // automation running while + and - wrote the thermostat again.
  it('is decided by what is provisioned, not by the zone config', () => {
    const bare = { ...ZONE, room_sensors: undefined };
    expect(roomControl(hass({ k: 'heat|70|0' }), 'climate', bare, NOW)?.enabled).toBe(true);
  });

  it('knows the mode to hold before anything has been computed', () => {
    const rc = read(hass({}));
    expect(rc.mode).toBe('heat');
    expect(JSON.parse(holdValue(rc, 'h', 71, NOW + 60, 'F')!)).toEqual({ h: 71, c: null, until: NOW + 60 });
  });

  it('says why a missing block temperature or an unreachable target writes nothing', () => {
    expect(roomNotes(read(hass({ k: '', x: 'nodata' })))[0]).toContain("no temperature for the thermostat's mode");
    expect(roomNotes(read(hass({ k: '', x: 'limit' })))[0]).toContain('can reach');
  });
});

describe('holdValue', () => {
  it('moves only the tapped end and keeps the other running hold', () => {
    const rc = read(hass({ k: 'heat_cool|68|76|-1' }, JSON.stringify({ h: 66, c: null, until: NOW + 60 })));
    expect(JSON.parse(holdValue(rc, 'c', 78, NOW + 3600, 'F')!)).toEqual({ h: 66, c: 78, until: NOW + 3600 });
  });

  it('refuses a Heat-Cool pair closer than the automation accepts', () => {
    const rc = read(hass({ k: 'heat_cool|72|76|-1' }));
    expect(holdValue(rc, 'h', 74, NOW + 60, 'F')).toBeNull();
    expect(holdValue(rc, 'h', 73, NOW + 60, 'F')).not.toBeNull();
  });
});
