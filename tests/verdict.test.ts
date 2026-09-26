import { describe, it, expect } from 'vitest';
import { computeVerdict } from '../src/lib/verdict';

const learned = { samples: 30, scale: 0.5 };

describe('computeVerdict (engine v2)', () => {
  it('no weather entity beats everything else', () => {
    expect(computeVerdict(3, 10, 20, 12, learned, false).status).toBe('noweather');
  });

  it('learning until five samples, or while the expectation is missing', () => {
    expect(computeVerdict(3, 10, 20, 12, { samples: 0, scale: 0 })).toEqual({
      status: 'learning',
      label: 'learning · 5 more days',
    });
    expect(computeVerdict(3, 10, 20, 12, { samples: 4, scale: 0 }).label).toBe('learning · 1 more day');
    expect(computeVerdict(3, NaN, 20, 12, learned).status).toBe('learning');
    expect(computeVerdict(3, 0, 20, 12, learned).status).toBe('learning');
  });

  it('pending early in the day - no verdict before 6h elapsed, and none when today is unknown', () => {
    expect(computeVerdict(1, 10, 20, 3, learned).status).toBe('pending');
    expect(computeVerdict(NaN, 10, 20, 12, learned).status).toBe('pending');
  });

  it('normal when within the margin of the paced expectation', () => {
    // expected 10h/day, at 12h elapsed pace = 5h; margin 20% -> threshold 6
    expect(computeVerdict(5.9, 10, 20, 12, learned).status).toBe('normal');
  });

  it('high when over the margin AND outside the zone\'s own paced band', () => {
    // pace 5h, band = max(0.5, 3 * 0.5 * 0.5) = 0.75; 6.5 clears both
    expect(computeVerdict(6.5, 10, 20, 12, learned).status).toBe('high');
  });

  it('a noisy zone earns a wider band: the same excess stays normal', () => {
    // scale 3h -> band = 3 * 3 * 0.5 = 4.5h; 6.5 vs pace 5 is inside it
    expect(computeVerdict(6.5, 10, 20, 12, { samples: 30, scale: 3 }).status).toBe('normal');
    expect(computeVerdict(10, 10, 20, 12, { samples: 30, scale: 3 }).status).toBe('high');
  });

  it('sub-half-hour exceedances stay normal even on a tiny zone (noise guard)', () => {
    // expected 1h/day, 12h elapsed pace 0.5h, threshold 0.6; today 0.9 exceeds
    // the threshold but only by 0.4 over pace -> under the 0.5h floor
    expect(computeVerdict(0.9, 1, 20, 12, { samples: 30, scale: 0.05 }).status).toBe('normal');
  });

  it('a forming scale (0) falls back to the half-hour floor', () => {
    expect(computeVerdict(6.5, 10, 20, 12, { samples: 6, scale: 0 }).status).toBe('high');
  });

  it('caps pace at full day', () => {
    expect(computeVerdict(9, 10, 20, 30, learned).status).toBe('normal');
  });
});
