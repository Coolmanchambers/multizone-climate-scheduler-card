// Daytime runtime verdict (engine v2, 2026-09-26). Pure.
//
// The nightly close scores the full day; this is the in-day chip. It compares
// today's hours so far against the expectation paced to the hours elapsed,
// and calls it high only when the excess is outside the zone's own learned
// band (three times its typical nightly miss, paced the same way) AND above
// the relative margin. A zone whose days swing by hours earns a wide band; a
// steady zone keeps a narrow one - the same rule that keeps the nightly alert
// quiet on normal days.

export type VerdictStatus = 'learning' | 'noweather' | 'pending' | 'normal' | 'high';

export interface Verdict {
  status: VerdictStatus;
  label: string;
}

export interface VerdictModel {
  /** Samples learned so far (the blob's `n`). */
  samples: number;
  /** Learned residual scale, hours (the blob's `sc`); 0 while forming. */
  scale: number;
}

/** Samples before the chip stops saying "learning". */
export const CHIP_LEARNING_SAMPLES = 5;

export function computeVerdict(
  todayHours: number,
  expectedFullDayHours: number,
  marginPct: number,
  hoursElapsed: number,
  model: VerdictModel,
  hasOutdoor = true,
): Verdict {
  if (!hasOutdoor) {
    return { status: 'noweather', label: 'no weather entity' };
  }
  if (model.samples < CHIP_LEARNING_SAMPLES || !Number.isFinite(expectedFullDayHours) || expectedFullDayHours <= 0) {
    const left = Math.max(0, CHIP_LEARNING_SAMPLES - model.samples);
    return { status: 'learning', label: left > 0 ? `learning · ${left} more ${left === 1 ? 'day' : 'days'}` : 'learning' };
  }
  // No verdict without data: an unknown runtime sensor must not read "normal".
  if (!Number.isFinite(todayHours) || hoursElapsed < 6) {
    return { status: 'pending', label: '' };
  }
  const frac = Math.min(hoursElapsed, 24) / 24;
  const paceExpected = expectedFullDayHours * frac;
  const threshold = paceExpected * (1 + marginPct / 100);
  // The band: three learned sigmas paced to the day, never under half an hour
  // (sub-hour noise), which is also the rule while the scale is still forming.
  const band = Math.max(0.5, 3 * (Number.isFinite(model.scale) ? model.scale : 0) * frac);
  if (todayHours > threshold && todayHours - paceExpected > band) {
    return { status: 'high', label: 'running high for the weather' };
  }
  return { status: 'normal', label: 'normal for the weather' };
}
