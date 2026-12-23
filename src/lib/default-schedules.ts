// Placeholder seed schedules for a fresh install: a deterministic single-block
// day per mode. An upgrade seeds from the zone's old season schedules instead
// (mode-migration.ts); either way the seed is creation-only.
import { MODE_KEYS, type ScheduleMode } from './naming';
import type { ScheduleSet } from './provisioning';
import type { TemperatureUnits } from '../types';

/** Starter temperatures per unit: heat, cool, and the Heat Cool pair (°C is °F rounded). */
const SEED = { F: { heat: 68, cool: 78, low: 66, high: 84 }, C: { heat: 20, cool: 26, low: 19, high: 29 } } as const;

export function defaultModeScheduleSet(m: ScheduleMode, units: TemperatureUnits = 'F'): ScheduleSet {
  const t = SEED[units];
  const block = {
    time: '06:00',
    name: 'Day',
    mode: m,
    cool_temp: m === 'heat' ? null : m === 'heat_cool' ? t.high : t.cool,
    heat_temp: m === 'cool' ? null : m === 'heat_cool' ? t.low : t.heat,
  };
  return { granularity: 'all', sets: { all: [block] } };
}

export function defaultSchedules(zoneSlugs: string[], units: TemperatureUnits = 'F'): Record<string, Record<string, ScheduleSet>> {
  const out: Record<string, Record<string, ScheduleSet>> = {};
  for (const z of zoneSlugs) out[z] = Object.fromEntries(MODE_KEYS.map((m) => [m, defaultModeScheduleSet(m, units)]));
  return out;
}
