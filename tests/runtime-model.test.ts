import { describe, it, expect } from 'vitest';
import {
  CUSUM_H,
  EMPTY_MODEL,
  RuntimeModel,
  forgetting,
  inRange,
  nightlyStep,
  parseRuntimeModel,
  predict,
  scaleTemp,
  serializeRuntimeModel,
  solve,
  WARMUP_DRIFT,
  WARMUP_SPIKE,
} from '../src/lib/runtime-model';

/**
 * Synthetic fixture. Shape follows what a residential cooling zone looks like
 * in the literature (baseline hours plus a slope on the daily mean, day-to-day
 * noise of well under an hour on a steady zone) with a seeded generator so the
 * suite is deterministic. No household data lives in this repo.
 */
function lcg(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(1664525, s) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}
function gauss(rnd: () => number): number {
  const u = Math.max(rnd(), 1e-12);
  const v = rnd();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

interface Zone {
  base: number; // hours at 75 F
  slope: number; // hours per 10 F
  noise: number; // sigma hours
}
const STEADY: Zone = { base: 6, slope: 1.5, noise: 0.45 };
const NOISY: Zone = { base: 9, slope: 1.2, noise: 3.5 };

/** N days: a hot month easing into a shoulder season, like September. */
function weather(days: number, rnd: () => number, from = 96, drop = 18): number[] {
  const out: number[] = [];
  for (let i = 0; i < days; i++) out.push(from - (drop * i) / days + 2.5 * gauss(rnd));
  return out;
}
/** N days around one temperature. */
function flat(days: number, at: number, rnd: () => number): number[] {
  return Array.from({ length: days }, () => at + 2 * gauss(rnd));
}
function runtime(z: Zone, temps: number[], rnd: () => number, floor = 0.3): number[] {
  return temps.map((T) => Math.max(floor, z.base + z.slope * ((T - 75) / 10) + z.noise * gauss(rnd)));
}

interface Replay {
  models: RuntimeModel[];
  alerts: Array<{ day: number; kind: string }>;
}
function replay(temps: number[], hours: number[], opts: { marginPct?: number; learnDays?: number; seasons?: string[] } = {}): Replay {
  let m: RuntimeModel = { ...EMPTY_MODEL };
  const models: RuntimeModel[] = [];
  const alerts: Array<{ day: number; kind: string }> = [];
  const lam = forgetting(opts.learnDays ?? 30);
  for (let i = 0; i < temps.length; i++) {
    const r = nightlyStep(m, {
      runtimeHours: hours[i]!,
      t: scaleTemp(temps[i]!, 'F'),
      today: `2026-01-${String(i + 1).padStart(2, '0')}`,
      lam,
      marginPct: opts.marginPct ?? 20,
      mode: opts.seasons?.[i] ?? 'cool',
    });
    m = r.model;
    models.push(m);
    if (m.a) alerts.push({ day: i, kind: m.a });
  }
  return { models, alerts };
}
/** A learned, trusted model from 30 steady days, for hand-built single steps. */
function learned(seed = 11): RuntimeModel {
  const rnd = lcg(seed);
  const temps = flat(30, 88, rnd);
  return replay(temps, runtime(STEADY, temps, rnd)).models[29]!;
}
function step(m: RuntimeModel, y: number, T: number, extra: Partial<Parameters<typeof nightlyStep>[1]> = {}) {
  return nightlyStep(m, { runtimeHours: y, t: scaleTemp(T, 'F'), today: '2026-03-01', lam: forgetting(30), marginPct: 20, mode: 'cool', ...extra }).model;
}

describe('runtime model blob', () => {
  it('parses garbage, empty and unknown as an empty model, never throws', () => {
    for (const raw of ['', 'unknown', 'unavailable', '{', '{"w":"x"}', 42, null, undefined, '[1,2]']) {
      const m = parseRuntimeModel(raw);
      expect(m.n).toBe(0);
      expect(m.w).toBe(0);
      expect(m.a).toBe('');
      expect(m.s).toBe('');
    }
  });

  it('round-trips through serialise/parse and stays under the 255-character input_text cap', () => {
    const rnd = lcg(7);
    const temps = weather(40, rnd);
    const { models } = replay(temps, runtime(STEADY, temps, rnd));
    for (const m of models) {
      const s = serializeRuntimeModel(m);
      expect(s.length).toBeLessThan(255);
      const back = parseRuntimeModel(s);
      expect(back.n).toBe(m.n);
      expect(back.d).toBe(m.d);
      expect(back.a).toBe(m.a);
      expect(back.s).toBe('cool');
      expect(Math.abs(back.w - m.w)).toBeLessThan(1e-3);
      expect(Math.abs(back.sty - m.sty)).toBeLessThan(1e-3);
    }
  });

  it('a worst-case blob (24 h days, a heavy negative feature, a long verdict) still fits the cap', () => {
    const rnd = lcg(9);
    const temps = flat(60, 40, rnd); // t = -3.5: large negative sums
    const { models } = replay(temps, temps.map(() => 24));
    const m = { ...models[59]!, a: 'drift_down' as const, s: 'Late Autumn' };
    expect(serializeRuntimeModel(m).length).toBeLessThan(255);
  });

  it('forgetting follows the EMA convention of the learn-window helper', () => {
    expect(forgetting(30)).toBeCloseTo(1 - 2 / 31, 10);
    expect(forgetting(NaN)).toBeCloseTo(1 - 2 / 31, 10);
    expect(forgetting(7)).toBeCloseTo(0.75, 10);
  });
});

describe('learning', () => {
  it('recovers the baseline and, within the ridge shrink, the slope of a steady zone', () => {
    const rnd = lcg(11);
    const temps = weather(45, rnd);
    const { models } = replay(temps, runtime(STEADY, temps, rnd));
    const c = solve(models[models.length - 1]!)!;
    expect(c.a).toBeGreaterThan(5.4);
    expect(c.a).toBeLessThan(6.6);
    // True 1.5 h per 10 F. The ridge biases the slope down; a bound at 1.2 is
    // what the fixture supports, and it would fail on the old ridge of 1.
    expect(c.kT).toBeGreaterThan(1.2);
    expect(c.kT).toBeLessThan(1.9);
  });

  it('predicts nothing before the first sample and a plain mean before the slope has support', () => {
    expect(predict(EMPTY_MODEL, 0.5)).toBeNull();
    const one = nightlyStep(EMPTY_MODEL, { runtimeHours: 5, t: 1.2, today: '2026-01-01', lam: 0.9, marginPct: 20 }).model;
    // Ridge pins the slope near zero with one sample: the prediction is the sample itself.
    expect(predict(one, -3)!).toBeCloseTo(5, 0);
  });

  it('is idempotent within a day and skips nights with no data without decaying', () => {
    const last = learned();
    const again = nightlyStep(last, { runtimeHours: 9, t: 0, today: last.d, lam: 0.9, marginPct: 20 });
    expect(again.outcome).toBe('skipped_same_day');
    expect(again.model).toBe(last);
    const noData = nightlyStep(last, { runtimeHours: null, t: 0, today: '2026-02-01', lam: 0.9, marginPct: 20 });
    expect(noData.outcome).toBe('skipped_no_data');
    expect(noData.model.w).toBe(last.w);
    const noWeather = nightlyStep(last, { runtimeHours: 4, t: null, today: '2026-02-01', lam: 0.9, marginPct: 20 });
    expect(noWeather.outcome).toBe('skipped_no_data');
  });

  it('an off day (unit never ran) is stamped but never learned from and never alerts', () => {
    const last = learned();
    const off = nightlyStep(last, { runtimeHours: 0.1, t: 0.4, today: '2026-02-02', lam: 0.9, marginPct: 20, mode: 'cool' });
    expect(off.outcome).toBe('off_day');
    expect(off.model.n).toBe(last.n);
    expect(off.model.w).toBe(last.w);
    expect(off.model.sc).toBe(last.sc);
    expect(off.model.d).toBe('2026-02-02');
    expect(off.model.a).toBe('');
  });

  it('a switch between heating and cooling modes restarts learning from nothing', () => {
    const last = learned();
    expect(last.s).toBe('cool');
    const winter = step(last, 4, 60, { mode: 'heat_cool' });
    expect(winter.n).toBe(1);
    expect(winter.w).toBe(1);
    expect(winter.s).toBe('heat_cool');
    expect(winter.a).toBe('');
    // The same mode keeps learning.
    const same = step(last, 6.5, 88);
    expect(same.n).toBe(last.n + 1);
    // A model with no mode recorded (fresh, or pre-season installs) adopts the current one.
    const adopted = step({ ...last, s: '' }, 6.5, 88, { mode: 'heat' });
    expect(adopted.n).toBe(last.n + 1);
    expect(adopted.s).toBe('heat');
    // Off, dry or fan_only keep the recorded mode and keep learning.
    const off = step(last, 6.5, 88, { mode: 'off' });
    expect(off.n).toBe(last.n + 1);
    expect(off.s).toBe('cool');
  });

  it("contract v2 upgrade: a model learned under the season 'Winter' keeps its history in heat_cool (the upgrade shape)", () => {
    const winter = { ...learned(), s: 'Winter' };
    const first = step(winter, 6.5, 88, { mode: 'heat_cool' });
    expect(first.n).toBe(winter.n + 1);
    expect(first.w).toBeGreaterThan(1);
    expect(first.s).toBe('heat_cool');
    // A thermostat that is off that night keeps the season name, and still no reset later.
    const offNight = step(winter, 6.5, 88, { mode: 'off' });
    expect(offNight.s).toBe('Winter');
    expect(step(offNight, 6.5, 88, { mode: 'heat_cool', today: '2026-03-02' }).n).toBe(winter.n + 2);
  });
});

describe('alerting', () => {
  it('stays quiet on clean days: at most 4 of 100 steady seeds and 8 of 100 noisy seeds raise anything in 60 days', () => {
    // A rate, not four lucky draws (review 2026-09-26, M3). z is measured
    // against an ESTIMATED scale, so its tail is a t distribution: at 3.5 sigma
    // about one eligible day in 800 crosses by construction, which on a noisy
    // zone (whose days are also floored at 0.3 h) is about six 60-day runs in a
    // hundred. The bounds leave room for that and nothing else.
    for (const [zone, label, bound] of [
      [STEADY, 'steady', 4],
      [NOISY, 'noisy', 8],
    ] as const) {
      let seedsWithAlert = 0;
      for (let seed = 1; seed <= 100; seed++) {
        const rnd = lcg(seed * 7919 + 13);
        const temps = weather(60, rnd);
        if (replay(temps, runtime(zone, temps, rnd)).alerts.length) seedsWithAlert++;
      }
      expect(seedsWithAlert, label).toBeLessThanOrEqual(bound);
    }
  });

  it('a cold front, a cool-down and a heat wave outside the trained band do not raise drift alerts (M1)', () => {
    // 30 days near 92 F, then 10 days at 72 F where the unit floors at an hour:
    // out of range, so the model learns the days and says nothing.
    for (const [after, floor] of [
      [72, 1],
      [78, 0.3],
      [104, 0.3],
    ] as const) {
      let alerts = 0;
      for (let seed = 1; seed <= 40; seed++) {
        const rnd = lcg(seed * 31 + after);
        const temps = [...flat(30, 92, rnd), ...flat(10, after, rnd)];
        alerts += replay(temps, runtime(STEADY, temps, rnd, floor)).alerts.filter((a) => a.day >= 30 && a.kind.startsWith('drift')).length;
      }
      expect(alerts, `after ${after} F`).toBe(0);
    }
  });

  it('never alerts during warm-up even on an absurd day', () => {
    const rnd = lcg(31);
    const temps = weather(WARMUP_SPIKE + 2, rnd);
    const hours = runtime(STEADY, temps, rnd);
    hours[WARMUP_SPIKE - 2] = 20;
    const { alerts } = replay(temps, hours);
    expect(alerts.filter((a) => a.day < WARMUP_SPIKE)).toEqual([]);
  });

  it('catches a single-day spike on a steady zone the day it happens, and stays quiet after', () => {
    const rnd = lcg(41);
    const temps = weather(40, rnd);
    const hours = runtime(STEADY, temps, rnd);
    hours[30] = hours[30]! + 3;
    const { alerts } = replay(temps, hours);
    expect(alerts.map((a) => a.day)).toContain(30);
    expect(alerts.find((a) => a.day === 30)!.kind).toBe('spike');
    expect(alerts.filter((a) => a.day !== 30)).toEqual([]);
  });

  it('the spike rule needs BOTH the z test and the relative margin', () => {
    // A tiny-noise zone (scale at the 0.25 h floor): a day 1 h over an 8 h
    // expectation is about 4 sigma but only about 12 percent over. Margin 20 ->
    // no alert; margin 0 -> spike. Reverting the margin floor fails this test.
    const m: RuntimeModel = { ...learned(), sc: 0.25 };
    const exp = predict(m, scaleTemp(88, 'F'))!;
    expect(exp).toBeGreaterThan(6);
    expect(exp).toBeLessThan(10);
    const yOver = exp + 1.0;
    expect(step(m, yOver, 88).a).toBe('');
    expect(step(m, yOver, 88, { marginPct: 0 }).a).toBe('spike');
  });

  it('a spike does not poison the fit: the next day predicts from the clipped value', () => {
    const rnd = lcg(43);
    const temps = weather(40, rnd);
    const clean = runtime(STEADY, temps, rnd);
    const spiked = clean.slice();
    spiked[30] = clean[30]! + 6;
    const a = replay(temps, clean).models[31]!;
    const b = replay(temps, spiked).models[31]!;
    expect(Math.abs(solve(b)!.a - solve(a)!.a)).toBeLessThan(0.6);
  });

  it('catches a 25 percent drift (dirty filter) within six days by CUSUM; a 15 percent one is below the daily noise floor by design', () => {
    const rnd = lcg(51);
    const temps = weather(50, rnd);
    const hours = runtime(STEADY, temps, rnd);
    const start = 40;
    for (let i = start; i < hours.length; i++) hours[i] = hours[i]! * 1.25;
    const { alerts } = replay(temps, hours);
    const drift = alerts.find((a) => a.day >= start && a.kind === 'drift_up');
    expect(drift).toBeDefined();
    expect(drift!.day - start).toBeLessThanOrEqual(6);
    expect(alerts.filter((a) => a.day < start)).toEqual([]);
  });

  it('a drift alert resets its accumulator, so the same nights cannot fire it twice in a row', () => {
    const m: RuntimeModel = { ...learned(), ch: CUSUM_H - 0.2 };
    const exp = predict(m, scaleTemp(88, 'F'))!;
    const fired = step(m, exp + 1.5 * m.sc, 88);
    expect(fired.a).toBe('drift_up');
    expect(fired.ch).toBe(0);
    const next = step(fired, exp + 1.5 * m.sc, 88, { today: '2026-03-02' });
    expect(next.a).toBe('');
    expect(next.ch).toBeGreaterThan(0);
  });

  it('a running sensor that stops counting shows up as drift DOWN', () => {
    const rnd = lcg(53);
    const temps = weather(45, rnd);
    const hours = runtime(STEADY, temps, rnd);
    for (let i = 35; i < hours.length; i++) hours[i] = 2;
    const { alerts } = replay(temps, hours);
    const first = alerts.find((a) => a.day >= 35);
    expect(first).toBeDefined();
    expect(first!.kind).toBe('drift_down');
  });

  it('drift alerts need the longer warm-up: a real drift that starts on night 12 is not called before night 21', () => {
    const rnd = lcg(61);
    const temps = flat(40, 88, rnd);
    const hours = runtime(STEADY, temps, rnd).map((h, i) => (i >= 12 ? h * 1.3 : h));
    const { alerts, models } = replay(temps, hours);
    expect(alerts.filter((a) => a.kind.startsWith('drift') && a.day < WARMUP_DRIFT)).toEqual([]);
    // and nothing accumulated before it was eligible
    expect(models[WARMUP_DRIFT - 1]!.ch).toBe(0);
    expect(models[WARMUP_DRIFT - 1]!.cl).toBe(0);
  });

  it('a day far outside the trained weather range is out of range and cannot spike-alert', () => {
    const rnd = lcg(71);
    const temps = weather(30, rnd).map((T) => 90 + (T - 87) * 0.2);
    const { models } = replay(temps, runtime(STEADY, temps, rnd));
    const m = models[models.length - 1]!;
    expect(inRange(m, scaleTemp(90, 'F'))).toBe(true);
    expect(inRange(m, scaleTemp(62, 'F'))).toBe(false);
    const cold = nightlyStep(m, { runtimeHours: 30, t: scaleTemp(62, 'F'), today: '2026-03-01', lam: 0.93, marginPct: 20, mode: 'cool' });
    expect(cold.model.a).not.toBe('spike');
    expect(cold.model.ch).toBe(m.ch);
  });
});
