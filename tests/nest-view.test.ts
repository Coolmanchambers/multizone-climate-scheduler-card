import { describe, it, expect } from 'vitest';
import type { ClimateSummary } from '../src/ha-adapter';
import { normalizeCardConfig } from '../src/types';
import {
  ageChip,
  tileModel,
  heroModel,
  sensorRows,
  usingLine,
  dialAngle,
  dialRange,
  isNestLayout,
  modeSections,
  ecoAvailable,
  fanKind,
  fanSpeeds,
  quietFor,
  historyRows,
  usageLabel,
} from '../src/lib/nest-view';

const MIN = 60_000;
const summary = (p: Partial<ClimateSummary>): ClimateSummary => ({
  available: true,
  mode: 'cool',
  action: 'idle',
  setpoint: 77,
  targetLow: null,
  targetHigh: null,
  inside: 76,
  humidity: null,
  ...p,
});

describe('layout opt-in', () => {
  it('only the exact value nest opts in', () => {
    expect(isNestLayout({ layout: 'nest' })).toBe(true);
    expect(isNestLayout({})).toBe(false);
    expect(isNestLayout({ layout: 'Nest' })).toBe(false);
    expect(isNestLayout({ layout: true })).toBe(false);
    expect(isNestLayout(undefined)).toBe(false);
  });
  it('an existing config gains no layout key through normalisation', () => {
    const cfg = normalizeCardConfig({ type: 'x', zones: [{ entity: 'climate.a', name: 'A' }] });
    expect('layout' in cfg).toBe(false);
    expect(isNestLayout(cfg)).toBe(false);
  });
  it('a nest config keeps its layout', () => {
    const cfg = normalizeCardConfig({ type: 'x', layout: 'nest', zones: [{ entity: 'climate.a', name: 'A' }] });
    expect(isNestLayout(cfg)).toBe(true);
  });
});

describe('age chip thresholds', () => {
  it('has no chip without a usable age', () => {
    expect(ageChip(undefined)).toBeNull();
    expect(ageChip(-5)).toBeNull();
    expect(ageChip(NaN)).toBeNull();
  });
  it('reads now, minutes, hours', () => {
    expect(ageChip(20_000)).toEqual({ label: 'now', level: 'ok' });
    expect(ageChip(7 * MIN)?.label).toBe('7m');
    expect(ageChip(59 * MIN)?.label).toBe('59m');
    expect(ageChip(130 * MIN)?.label).toBe('2h');
  });
  it('turns amber at 30 minutes and stale at 60', () => {
    expect(ageChip(29 * MIN)?.level).toBe('ok');
    expect(ageChip(30 * MIN)?.level).toBe('amber');
    expect(ageChip(59 * MIN)?.level).toBe('amber');
    expect(ageChip(60 * MIN)?.level).toBe('stale');
  });
});

describe('tiles', () => {
  it('shows the reading big, the target under it and the heating ring', () => {
    expect(tileModel(summary({ mode: 'heat', setpoint: 70, inside: 68.4, action: 'heating' }), false)).toEqual({
      now: '68°',
      set: 'Set 70',
      kind: 'temp',
      active: 'heat',
    });
  });
  it('shows low and high in Heat-Cool, and the room in use over the thermostat', () => {
    const s = summary({ mode: 'heat_cool', setpoint: null, targetLow: 66, targetHigh: 84, inside: 72 });
    expect(tileModel(s, false, 70)).toEqual({ now: '70°', set: 'Set 66 · 84', kind: 'temp', active: '' });
  });
  it('says Off, Eco, and a dash when unavailable', () => {
    expect(tileModel(summary({ mode: 'off', inside: 71 }), false)).toMatchObject({ now: '71°', set: 'Off' });
    expect(tileModel(summary({ inside: null }), true)).toMatchObject({ now: '–', set: 'Eco' });
    expect(tileModel(summary({ available: false }), false).kind).toBe('unavailable');
  });
});

describe('hero', () => {
  it('carries both targets in Heat-Cool, never a blank', () => {
    const h = heroModel(summary({ mode: 'heat_cool', setpoint: null, targetLow: 68, targetHigh: 78 }), false);
    expect(h.numbers).toEqual([68, 78]);
    expect(h.caption).toBe('HEAT · COOL');
  });
  it('carries one number in cool, a word when off or eco', () => {
    expect(heroModel(summary({}), false).numbers).toEqual([77]);
    expect(heroModel(summary({ mode: 'off' }), false).word).toBe('OFF');
    expect(heroModel(summary({}), true).word).toBe('ECO');
  });
});

describe('dial', () => {
  it('sweeps 270 degrees and clamps', () => {
    expect(dialAngle(50, 50, 90)).toBe(-135);
    expect(dialAngle(90, 50, 90)).toBe(135);
    expect(dialAngle(70, 50, 90)).toBe(0);
    expect(dialAngle(200, 50, 90)).toBe(135);
  });
  it('ignores min and max reported in the other unit', () => {
    expect(dialRange({ min_temp: 7, max_temp: 35 }, 78, 80)).toEqual({ lo: 50, hi: 90 });
    expect(dialRange({ min_temp: 61, max_temp: 86 }, 78, 80)).toEqual({ lo: 61, hi: 86 });
    expect(dialRange(undefined, 22, null)).toEqual({ lo: 10, hi: 32 });
  });
});

describe('sensor rows and Using line', () => {
  const rooms = [
    { key: 'sensor.a', name: 'Room A', temp: 71, ageMs: 7 * MIN },
    { key: 'sensor.b', name: 'Room B', temp: 73, ageMs: 130 * MIN },
  ];
  it('uses the thermostat when no room is chosen', () => {
    const rows = sensorRows({ name: 'Thermostat', temp: 70 }, rooms, '');
    expect(rows.find((r) => r.inUse)?.key).toBe('');
    expect(usingLine(rows)).toBe('');
  });
  it('says Using <Room> for a healthy chosen room', () => {
    expect(usingLine(sensorRows({ name: 'Thermostat', temp: 70 }, rooms, 'sensor.a'))).toBe('Using Room A');
  });
  it('never marks a stale room as in use and greys it', () => {
    const rows = sensorRows({ name: 'Thermostat', temp: 70 }, rooms, 'sensor.b');
    expect(rows.find((r) => r.key === 'sensor.b')?.stale).toBe(true);
    expect(rows.find((r) => r.inUse)?.key).toBe('');
    expect(usingLine(rows)).toBe('');
  });
});

describe('mode, eco and fan sheets', () => {
  it('lists a Nest as Heat, Cool, Heat-Cool, Off with no extras', () => {
    expect(modeSections(['off', 'heat_cool', 'cool', 'heat'])).toEqual({
      main: ['heat', 'cool', 'heat_cool', 'off'],
      extra: [],
    });
  });
  it('lists the mini-split as Heat, Cool, Off then Auto, Dry, Fan only', () => {
    expect(modeSections(['off', 'cool', 'dry', 'fan_only', 'auto', 'heat'])).toEqual({
      main: ['heat', 'cool', 'off'],
      extra: ['auto', 'dry', 'fan_only'],
    });
  });
  it('keeps an unknown mode reachable', () => {
    expect(modeSections(['heat', 'eco_saver']).extra).toEqual(['eco_saver']);
  });
  it('offers Eco only when the preset exists and is enabled', () => {
    expect(ecoAvailable({ preset_modes: ['none', 'eco'] }, 'eco')).toBe(true);
    expect(ecoAvailable({ preset_modes: ['none', 'sleep', 'quiet'] }, 'eco')).toBe(false);
    expect(ecoAvailable({ preset_modes: ['none', 'eco'] }, null)).toBe(false);
    expect(ecoAvailable(undefined, 'eco')).toBe(false);
  });
  it('gives a Nest the fan timer and the mini-split fan speeds', () => {
    expect(fanKind({ fan_modes: ['on', 'off'] }, true)).toBe('timer');
    expect(fanKind({ fan_modes: ['auto', 'on'] }, true)).toBe('timer');
    expect(fanKind({ fan_modes: ['auto', 'low', 'medium', 'high'] }, true)).toBe('speed');
    expect(fanKind({ fan_modes: ['on', 'off'] }, false)).toBe('none');
    expect(fanSpeeds({ fan_modes: ['auto', 'low'] })).toEqual(['auto', 'low']);
  });
});

describe('stale row text', () => {
  it('says how long a row has been quiet', () => {
    expect(quietFor(45 * MIN)).toBe('45 min');
    expect(quietFor(120 * MIN)).toBe('2 h');
    expect(quietFor(130 * MIN)).toBe('2 h 10 min');
  });
  it('keeps the thermostat row first, always fresh, never stale', () => {
    const rows = sensorRows({ name: 'T', temp: 70 }, [{ key: 'k', name: 'R', temp: 1, ageMs: 500 * MIN }], '');
    expect(rows[0]).toMatchObject({ key: '', stale: false, inUse: true });
    expect(rows[1]).toMatchObject({ stale: true, ageMs: 500 * MIN });
  });
  it('shows amber between 30 and 60 minutes without blocking the room', () => {
    const rows = sensorRows({ name: 'T', temp: 70 }, [{ key: 'k', name: 'R', temp: 71, ageMs: 45 * MIN }], 'k');
    expect(rows[1]).toMatchObject({ stale: false, inUse: true });
    expect(rows[1]!.chip?.level).toBe('amber');
  });
});

describe('energy history list', () => {
  const day = (offset: number) => {
    const d = new Date(2026, 11, 10 - offset);
    d.setHours(0, 0, 0, 0);
    return d.getTime();
  };
  const now = new Date(2026, 11, 10, 15).getTime();
  const rows = [
    { day: day(2), hours: 1.5, coverage: 'complete' as const },
    { day: day(0), hours: 5, coverage: 'complete' as const },
    { day: day(3), hours: 0, coverage: 'none' as const },
    { day: day(1), hours: 0.25, coverage: 'partial' as const },
  ];
  it('lists newest first, marks today, drops days with no recorded history', () => {
    const h = historyRows(rows, now);
    expect(h.map((r) => r.day)).toEqual([day(0), day(1), day(2)]);
    expect(h.map((r) => r.today)).toEqual([true, false, false]);
    expect(h[1]!.partial).toBe(true);
  });
  it('words usage the way the Nest app does', () => {
    expect(usageLabel(0)).toBe('No usage');
    expect(usageLabel(0.5)).toBe('30 min');
    expect(usageLabel(0.1)).toBe('6 min');
    expect(usageLabel(1.25)).toBe('1¼ hr');
    expect(usageLabel(6.5)).toBe('6½ hr');
  });
});
