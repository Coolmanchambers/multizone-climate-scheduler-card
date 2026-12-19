// Runtime anomaly model v2 (design: runtime anomaly engine, 2026-09-26). Pure.
//
// One zone's daily-runtime model is a small JSON blob in an input_text helper:
// the exponentially weighted sums of a one-feature least-squares fit
// (baseline hours + hours per scaled degree of outdoor mean), a robust residual
// scale, two one-sided CUSUM accumulators for slow drift, and last night's
// verdict. The generated Jinja in automation-payloads.ts performs EXACTLY this
// arithmetic; this module is the card's reader, the test oracle, and the
// reference the live parity check compares the templates against.
//
// Why least squares with an intercept and not `k x degree-days`: a fixed base
// temperature assumes runtime falls to zero there. Homes that cool into the
// 60s (or heat into the 50s) never do, so every cool-down day under-predicts
// and the alert fires on normal weather. The intercept is learned; the knee is
// left below the operating range, where the guards below exclude the days.

export const MODEL_VERSION = 1;

/** Ridge prior on the slope, in scaled-feature units (t per 10 F / 5 C). 0.25: a 30-day
 * window of ordinary weather (sd about 2.5 F, w about 15) carries a centred second moment
 * near 1, so a ridge of 1 halved the slope (review 2026-09-26, M2); 0.25 keeps it within
 * about 20 percent while still pinning the first week. */
export const RIDGE = 0.25;
/** Robust scale floor, hours. A flat zone still gets a band. */
export const SCALE_FLOOR = 0.25;
/** Mean-absolute-residual to sigma, sqrt(pi/2). */
export const MAD_TO_SIGMA = 1.2533;
/** EW weight for the scale. */
export const SCALE_ALPHA = 0.1;
/** Single-day alert: standardised residual above this. 3.5, not 3: z is measured against
 * an ESTIMATED scale (about 19 effective samples), so its tail is a t distribution and a
 * 3-sigma cut fired about three times as often as a Gaussian tail would - 14 percent of
 * noisy 60-day runs raised a false spike (review 2026-09-26, M3). */
export const Z_SPIKE = 3.5;
/** CUSUM slack and decision threshold, in sigma. 5 sigma: about 465 in-control days between
 * false alarms per side; 4 gave one false drift alert per 400 side-days in the synthetic replay. */
export const CUSUM_K = 0.5;
export const CUSUM_H = 5;
/** Warm-up (samples): scale trusted / spike alerts from, drift alerts from. */
export const WARMUP_SPIKE = 10;
export const WARMUP_DRIFT = 21;
/** A day under this many hours is a unit that was off, not a sample. */
export const OFF_DAY_HOURS = 0.25;
/** Out-of-range guard: today's feature more than this many SDs from the trained mean. */
export const RANGE_SD = 2;

export type AlertKind = '' | 'spike' | 'drift_up' | 'drift_down';

export interface RuntimeModel {
  v: number;
  /** EW sums: weight, t, y, t*t, t*y. */
  w: number;
  st: number;
  sy: number;
  stt: number;
  sty: number;
  /** Samples learned (never decayed). */
  n: number;
  /** Robust residual scale, hours. */
  sc: number;
  /** CUSUM high / low. */
  ch: number;
  cl: number;
  /** Last learned local date, YYYY-MM-DD. */
  d: string;
  /** Last night: runtime, expected, z, alert. */
  y: number;
  e: number;
  z: number;
  a: AlertKind;
  /**
   * The thermostat mode the model was learned under (heat, cool, heat_cool); a
   * switch between them restarts learning (heat pumps). Before contract v2 it
   * held the season name, which is adopted without a reset.
   */
  s: string;
}

export const EMPTY_MODEL: RuntimeModel = {
  v: MODEL_VERSION,
  w: 0,
  st: 0,
  sy: 0,
  stt: 0,
  sty: 0,
  n: 0,
  sc: 0,
  ch: 0,
  cl: 0,
  d: '',
  y: 0,
  e: 0,
  z: 0,
  a: '',
  s: '',
};

/** Scale an outdoor mean to the model's feature: per 10 F around 75, per 5 C around 24. */
export function scaleTemp(outdoorMean: number, units: 'F' | 'C'): number {
  return units === 'C' ? (outdoorMean - 24) / 5 : (outdoorMean - 75) / 10;
}

/** Forgetting factor from the learn-window helper (days); the EMA convention the card always used. */
export function forgetting(learnDays: number): number {
  const d = Number.isFinite(learnDays) && learnDays >= 1 ? learnDays : 30;
  return 1 - 2 / (d + 1);
}

function num(v: unknown, fallback = 0): number {
  const n = typeof v === 'number' ? v : typeof v === 'string' ? Number(v) : NaN;
  return Number.isFinite(n) ? n : fallback;
}

/**
 * Parse an input_text state into a model. Empty, unknown, or malformed text is
 * an empty model (nothing learned) - never a throw, because the card reads it
 * on every render and the automations read it every night.
 */
export function parseRuntimeModel(raw: unknown): RuntimeModel {
  if (typeof raw !== 'string' || !raw.startsWith('{')) return { ...EMPTY_MODEL };
  let o: Record<string, unknown>;
  try {
    o = JSON.parse(raw) as Record<string, unknown>;
  } catch {
    return { ...EMPTY_MODEL };
  }
  if (!o || typeof o !== 'object') return { ...EMPTY_MODEL };
  const a = o.a;
  return {
    v: num(o.v, MODEL_VERSION),
    w: num(o.w),
    st: num(o.st),
    sy: num(o.sy),
    stt: num(o.stt),
    sty: num(o.sty),
    n: Math.max(0, Math.round(num(o.n))),
    sc: num(o.sc),
    ch: num(o.ch),
    cl: num(o.cl),
    d: typeof o.d === 'string' ? o.d : '',
    y: num(o.y),
    e: num(o.e),
    z: num(o.z),
    a: a === 'spike' || a === 'drift_up' || a === 'drift_down' ? a : '',
    s: typeof o.s === 'string' ? o.s : '',
  };
}

const r4 = (x: number): number => Math.round(x * 10000) / 10000;

/** Serialise with 4-decimal rounding; stays well under input_text's 255-character cap. */
export function serializeRuntimeModel(m: RuntimeModel): string {
  return JSON.stringify({
    v: m.v,
    w: r4(m.w),
    st: r4(m.st),
    sy: r4(m.sy),
    stt: r4(m.stt),
    sty: r4(m.sty),
    n: m.n,
    sc: r4(m.sc),
    ch: r4(m.ch),
    cl: r4(m.cl),
    d: m.d,
    y: r4(m.y),
    e: r4(m.e),
    z: r4(m.z),
    a: m.a,
    s: m.s,
  });
}

export interface Coefficients {
  /** Baseline hours at the reference temperature. */
  a: number;
  /** Hours per scaled degree unit. */
  kT: number;
  /** Weighted feature mean and ridge-adjusted centred second moment. */
  m1: number;
  c11: number;
}

/** Closed-form weighted least squares around the weighted means, ridge on the slope only. */
export function solve(m: RuntimeModel): Coefficients | null {
  if (!(m.w > 0)) return null;
  const m1 = m.st / m.w;
  const my = m.sy / m.w;
  const c11 = m.stt - m.w * m1 * m1 + RIDGE;
  const c1y = m.sty - m.w * m1 * my;
  const kT = c1y / c11;
  return { a: my - kT * m1, kT, m1, c11 };
}

/** Expected full-day hours for a scaled feature value, or null before the first sample. */
export function predict(m: RuntimeModel, t: number): number | null {
  const c = solve(m);
  return c ? c.a + c.kT * t : null;
}

/** Leverage of a feature value under the trained sums (prediction-interval width term). */
export function leverage(m: RuntimeModel, t: number): number {
  const c = solve(m);
  if (!c) return 0;
  return 1 / m.w + ((t - c.m1) * (t - c.m1)) / c.c11;
}

/** False when the day's weather is far from anything the model has seen (only judged from 5 samples). */
export function inRange(m: RuntimeModel, t: number): boolean {
  const c = solve(m);
  if (!c || m.n < 5) return true;
  const sd = Math.sqrt(Math.max(c.c11 / m.w, 0));
  return Math.abs(t - c.m1) <= RANGE_SD * sd;
}

export type NightlyOutcome =
  | 'skipped_same_day'
  | 'skipped_no_data'
  | 'off_day'
  | 'learned';

export interface NightlyInput {
  /** Today's runtime hours; null when unknown. */
  runtimeHours: number | null;
  /** Today's scaled outdoor feature; null when the outdoor pair is missing. */
  t: number | null;
  /** Local date YYYY-MM-DD. */
  today: string;
  /** Forgetting factor. */
  lam: number;
  /** Alert margin percent (relative floor under the spike rule). */
  marginPct: number;
  /** The thermostat's live mode at the nightly close; only heat, cool and heat_cool count. */
  mode?: string;
}

/**
 * One nightly step. Mirrors the generated learning automation exactly: score
 * against LAST night's model, then update. Returns the new model and what
 * happened; the alert kind lives in the model (`a`) for the alert automation.
 */
const LEARN_MODES = ['heat', 'cool', 'heat_cool'];

export function nightlyStep(prev0: RuntimeModel, input: NightlyInput): { model: RuntimeModel; outcome: NightlyOutcome } {
  if (prev0.d === input.today) return { model: prev0, outcome: 'skipped_same_day' };
  if (input.runtimeHours == null || input.t == null) return { model: prev0, outcome: 'skipped_no_data' };
  // A switch between heating and cooling modes restarts learning: a straight
  // line in temperature cannot serve both sides of a balance point, and the
  // drift rule would read the change as a fault. Off, dry or fan keep the
  // recorded mode; an old season name (pre contract v2) is adopted, no reset.
  const season = LEARN_MODES.includes(input.mode ?? '') ? input.mode! : prev0.s;
  const prev: RuntimeModel = LEARN_MODES.includes(prev0.s) && prev0.s !== season ? { ...EMPTY_MODEL } : prev0;
  const y = input.runtimeHours;
  const t = input.t;
  if (y < OFF_DAY_HOURS) {
    return { model: { ...prev, d: input.today, y, e: predict(prev, t) ?? 0, z: 0, a: '', s: season }, outcome: 'off_day' };
  }
  const expected = predict(prev, t);
  const trusted = prev.n >= WARMUP_SPIKE && prev.sc > 0;
  let resid = 0;
  let z = 0;
  let alert: AlertKind = '';
  let ch = prev.ch;
  let cl = prev.cl;
  let sc = prev.sc;
  let yUsed = y;
  if (expected != null) {
    resid = y - expected;
    if (trusted) {
      const h = leverage(prev, t);
      z = resid / (prev.sc * Math.sqrt(1 + h));
      const ec = Math.max(-3 * prev.sc, Math.min(3 * prev.sc, resid));
      yUsed = expected + ec;
      sc = Math.max(SCALE_FLOOR, (1 - SCALE_ALPHA) * prev.sc + SCALE_ALPHA * MAD_TO_SIGMA * Math.abs(ec));
      const range = inRange(prev, t);
      if (range && z > Z_SPIKE && y > expected * (1 + input.marginPct / 100)) alert = 'spike';
      // Drift accumulates only on in-range days and only once drift alerts
      // are eligible: an out-of-range day is a model gap, not a fault, and
      // sums gathered before the scale settled fired on the first eligible
      // night (review 2026-09-26, M1 and m4).
      if (range && prev.n >= WARMUP_DRIFT) {
        ch = Math.max(0, prev.ch + z - CUSUM_K);
        cl = Math.max(0, prev.cl - z - CUSUM_K);
        if (ch > CUSUM_H) {
          alert = alert || 'drift_up';
          ch = 0;
        } else if (cl > CUSUM_H) {
          alert = alert || 'drift_down';
          cl = 0;
        }
      }
    } else {
      // Scale is still forming: plain EW of the absolute residual, no clipping,
      // no CUSUM, no alerts.
      const abs = Math.abs(resid) * MAD_TO_SIGMA;
      sc = prev.n <= 1 ? Math.max(SCALE_FLOOR, abs) : Math.max(SCALE_FLOOR, (1 - SCALE_ALPHA) * prev.sc + SCALE_ALPHA * abs);
    }
  }
  const lam = input.lam;
  const model: RuntimeModel = {
    v: MODEL_VERSION,
    w: lam * prev.w + 1,
    st: lam * prev.st + t,
    sy: lam * prev.sy + yUsed,
    stt: lam * prev.stt + t * t,
    sty: lam * prev.sty + t * yUsed,
    n: prev.n + 1,
    sc,
    ch,
    cl,
    d: input.today,
    y,
    e: expected ?? 0,
    z,
    a: alert,
    s: season,
  };
  return { model, outcome: 'learned' };
}
