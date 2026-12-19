// Placeholder seed schedules for a fresh install: a deterministic single-block
// day per mode. An upgrade seeds from the zone's old season schedules instead
// (mode-migration.ts); either way the seed is creation-only.
import { MODE_KEYS, type ScheduleMode } from './naming';
import type { ScheduleSet } from './provisioning';

export function defaultModeScheduleSet(m: ScheduleMode): ScheduleSet {
  const block = {
    time: '06:00',
    name: 'Day',
    mode: m,
    cool_temp: m === 'heat' ? null : m === 'heat_cool' ? 84 : 78,
    heat_temp: m === 'cool' ? null : m === 'heat_cool' ? 66 : 68,
  };
  return { granularity: 'all', sets: { all: [block] } };
}

export function defaultSchedules(zoneSlugs: string[]): Record<string, Record<string, ScheduleSet>> {
  const out: Record<string, Record<string, ScheduleSet>> = {};
  for (const z of zoneSlugs) out[z] = Object.fromEntries(MODE_KEYS.map((m) => [m, defaultModeScheduleSet(m)]));
  return out;
}
