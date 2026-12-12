import { describe, it, expect } from 'vitest';
import { decideRoom, roomEligible } from '../src/lib/room-control';
import { roomDecisionTemplate } from '../src/lib/automation-payloads';
import { BASE, SCENARIOS } from './fixtures/room-scenarios';

describe('room control decision', () => {
  for (const s of SCENARIOS) {
    it(s.name, () => {
      const out = decideRoom({ ...BASE, ...s.in });
      expect(out.write).toBe(s.write);
      if (s.cmd) expect(out.cmd).toEqual(s.cmd);
      if (s.x !== undefined) expect(out.st.x ?? '').toBe(s.x);
      if (s.st) expect(out.st).toMatchObject(s.st);
      if (s.hand) expect(out.hand).toMatchObject(s.hand);
      else expect(out.hand).toBeNull();
    });
  }

  it('stored state stays under the helper limit with long floats, at 1 decimal', () => {
    const out = decideRoom({
      ...BASE, period: '1800000000|12', sel: 12, new: true, action: 'heating', lo: 68.00000000000001, hi: 78.00000000000001,
      blk_h: 68.33333333333334, blk_c: 78.66666666666667, t: 72.00000000000001, r: 60.00000000000001,
      dmin: 44.599999999999994, dmax: 82.40000000000002,
    });
    const text = JSON.stringify(out.st);
    expect(text).not.toMatch(/\.\d{2,}/);
    expect(text.length).toBeLessThan(255);
  });

  it('keys a float target the way JavaScript writes it (mirrored with %g in Jinja)', () => {
    expect(roomDecisionTemplate('F')).toContain("['%g' % w]");
    expect(decideRoom({ ...BASE, blk_h: 70.0, blk_c: 80.0 }).st.k).toBe('heat_cool|70|80|0');
  });

  it('stored state fits an input_text helper', () => {
    const out = decideRoom({ ...BASE, period: '1800000000|12', new: true, action: 'heating', blk_h: 68.5, blk_c: 78.5 });
    expect(JSON.stringify(out.st).length).toBeLessThan(230);
  });

  it('picker eligibility: range and report age', () => {
    expect(roomEligible(70, 60 * 60000, 'F')).toBe(true);
    expect(roomEligible(70, 66 * 60000, 'F')).toBe(false);
    expect(roomEligible(200, 0, 'F')).toBe(false);
    expect(roomEligible(null, 0, 'F')).toBe(false);
    expect(roomEligible(21, 0, 'C')).toBe(true);
  });
});
