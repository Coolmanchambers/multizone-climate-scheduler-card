import { describe, it, expect } from 'vitest';
import type { ClimateSummary } from '../src/ha-adapter';
import { PENDING_MS, pendingLive, withPending, type PendingSet } from '../src/lib/pending-setpoint';

const NOW = 1_800_000_000_000;
const E = 'climate.zone_two';
const reported = (low: number, high = 78): ClimateSummary => ({
  available: true,
  mode: 'heat_cool',
  action: 'idle',
  setpoint: null,
  targetLow: low,
  targetHigh: high,
  inside: 71,
  humidity: 31,
});
const pending = (low: number, high = 78, at = NOW): PendingSet => ({ entity: E, mode: 'heat_cool', setpoint: null, targetLow: low, targetHigh: high, at });

describe('pending setpoint (lost +/- taps)', () => {
  it('ten fast taps reach ten steps while the thermostat still reports the old value', () => {
    // The live trace: the Nest reported each change 1.5 to 19 s late, so every tap read 68-71.
    let p: PendingSet | null = null;
    for (let tap = 0; tap < 10; tap++) {
      const s = withPending(reported(68), p, E, NOW + tap * 3000);
      p = pending(s.targetLow! + 1, 78, NOW + tap * 3000);
    }
    expect(p!.targetLow).toBe(78);
  });

  it('a late report of an earlier tap does not pull the next tap back', () => {
    const s = withPending(reported(70), pending(73), E, NOW + 2000);
    expect(s.targetLow).toBe(73);
  });

  it('is forgotten once the thermostat reports it', () => {
    expect(pendingLive(reported(73), pending(73), E, NOW + 2000)).toBe(false);
    expect(withPending(reported(73), pending(73), E, NOW + 2000).targetLow).toBe(73);
  });

  it('is forgotten when the thermostat never reports it', () => {
    expect(withPending(reported(70), pending(73), E, NOW + PENDING_MS + 1).targetLow).toBe(70);
  });

  it('applies only to its own thermostat and mode', () => {
    expect(withPending(reported(70), pending(73), 'climate.zone_one', NOW).targetLow).toBe(70);
    expect(withPending({ ...reported(70), mode: 'heat', setpoint: 70 }, pending(73), E, NOW).targetLow).toBe(70);
  });

  it('settles on the field it sent only, within a rounding tolerance', () => {
    const single: PendingSet = { entity: E, mode: 'heat', setpoint: 22.5, targetLow: null, targetHigh: null, at: NOW };
    const heat = { ...reported(20, 25), mode: 'heat', setpoint: 22.500000000000004 };
    expect(pendingLive(heat, single, E, NOW)).toBe(false);
    expect(pendingLive({ ...heat, setpoint: 22 }, single, E, NOW)).toBe(true);
    // A single target overlays only the setpoint; the reported range stays.
    expect(withPending({ ...heat, setpoint: 22 }, single, E, NOW)).toMatchObject({ setpoint: 22.5, targetLow: 20, targetHigh: 25 });
  });

  it('keeps the reading and the action from the thermostat', () => {
    const s = withPending({ ...reported(70), action: 'heating', inside: 69 }, pending(73), E, NOW);
    expect([s.action, s.inside, s.targetHigh]).toEqual(['heating', 69, 78]);
  });
});
