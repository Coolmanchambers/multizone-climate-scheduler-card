import { describe, it, expect } from 'vitest';
import { runningExplain } from '../src/ha-adapter';
import type { HassLike } from '../src/ha-types';

/**
 * Item 66: the card's "why is it running" readout mirrors the provisioned
 * template's branches and flags a power feed that has gone quiet.
 */
const T0 = Date.parse('2026-09-07T15:00:00Z');
const ago = (min: number) => new Date(T0 - min * 60_000).toISOString();

function hass(over: Partial<Record<string, { state: string; attributes: Record<string, unknown>; last_reported?: string }>> = {}): HassLike {
  return {
    states: {
      'binary_sensor.climate_studio_running': { state: 'on', attributes: {} },
      'climate.studio': { state: 'cool', attributes: { current_temperature: 82, temperature: 80 } },
      'sensor.studio_power': { state: '30', attributes: { unit_of_measurement: 'W' }, last_reported: ago(2) },
      // the statistics CHANGE sensor: -1 ° over the 15-minute window = -4 °/h
      'sensor.climate_studio_room_trend': { state: '-1', attributes: {} },
      ...over,
    },
    callService: async () => undefined,
  };
}
const OPTS = {
  running: 'binary_sensor.climate_studio_running',
  climate: 'climate.studio',
  power: 'sensor.studio_power',
  trend: 'sensor.climate_studio_room_trend',
  thresholds: { powerW: 100, deltaDeg: 1, trendRate: 0.5 },
  windowMinutes: 15,
  nowMs: T0,
};

describe('runningExplain', () => {
  it('power above the threshold wins, with the watts shown', () => {
    const e = runningExplain(hass({ 'sensor.studio_power': { state: '320', attributes: { unit_of_measurement: 'W' }, last_reported: ago(1) } }), OPTS);
    expect(e).toEqual({ reason: 'power', watts: 320, staleMinutes: null });
  });

  it('a kW power sensor is scaled to watts', () => {
    const e = runningExplain(hass({ 'sensor.studio_power': { state: '0.32', attributes: { unit_of_measurement: 'kW' }, last_reported: ago(1) } }), OPTS);
    expect(e.reason).toBe('power');
    expect(e.watts).toBeCloseTo(320);
  });

  it('cooling: room past setpoint AND falling at least the rate (change over the window, in °/h)', () => {
    // -1 ° over 15 min = -4 °/h, below -0.5 °/h
    expect(runningExplain(hass(), OPTS).reason).toBe('cooling');
    // a 30-minute window halves the rate: -0.2 ° / 30 min = -0.4 °/h, not enough
    const slow = runningExplain(hass({ 'sensor.climate_studio_room_trend': { state: '-0.2', attributes: {} } }), { ...OPTS, windowMinutesForRate: 30 });
    expect(slow.reason).toBeNull();
  });

  it('idle in cool with a stuck room (change 0) is NOT a reason - the live over-count', () => {
    const e = runningExplain(hass({ 'sensor.climate_studio_room_trend': { state: '0', attributes: {} } }), OPTS);
    expect(e.reason).toBeNull();
  });

  it('a missing trend sensor reads as not moving (fail-safe), unless the rate is 0', () => {
    const h = hass();
    delete h.states['sensor.climate_studio_room_trend'];
    expect(runningExplain(h, OPTS).reason).toBeNull();
    expect(runningExplain(h, { ...OPTS, thresholds: { ...OPTS.thresholds, trendRate: 0 } }).reason).toBe('cooling');
  });

  it('heating mirrors cooling with the signs flipped', () => {
    const e = runningExplain(
      hass({
        'climate.studio': { state: 'heat', attributes: { current_temperature: 66, temperature: 70 } },
        'sensor.climate_studio_room_trend': { state: '0.5', attributes: {} },
      }),
      OPTS,
    );
    expect(e.reason).toBe('heating');
  });

  it('the sensor off means no reason, whatever the inputs', () => {
    expect(runningExplain(hass({ 'binary_sensor.climate_studio_running': { state: 'off', attributes: {} } }), OPTS).reason).toBeNull();
  });

  it('without a power entity the reason is hvac_action (the plain template)', () => {
    expect(runningExplain(hass(), { ...OPTS, power: undefined }).reason).toBe('hvac_action');
  });

  it('stale feed: the power entity silent longer than the window while the unit is on', () => {
    const e = runningExplain(hass({ 'sensor.studio_power': { state: '30', attributes: { unit_of_measurement: 'W' }, last_reported: ago(140) } }), OPTS);
    expect(e.staleMinutes).toBe(140);
    // ...but not when the thermostat is off: nothing to report is expected.
    const off = runningExplain(
      hass({
        'climate.studio': { state: 'off', attributes: {} },
        'sensor.studio_power': { state: '30', attributes: { unit_of_measurement: 'W' }, last_reported: ago(140) },
      }),
      OPTS,
    );
    expect(off.staleMinutes).toBeNull();
    // ...and not within the window.
    expect(runningExplain(hass(), OPTS).staleMinutes).toBeNull();
  });
});
