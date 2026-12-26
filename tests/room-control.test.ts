import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { decideRoom, roomEligible, ROOM_HOLD_MAX_S } from '../src/lib/room-control';
import { roomAutomation, roomDecisionTemplate, type ZoneRef } from '../src/lib/automation-payloads';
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
    // The longest each field gets; `l` and `r` are never both filled.
    const t = 1_800_000_000;
    const worst = { p: `${t}|10`, s: 10, run: t, seen: t, fb: t, k: 'heat_cool|68.5|78.5|10', b: -2.5, c: [70.5, 80.5], ok: 0, at: t, n: 1, x: 'capped', l: [68.5, 78.5], r: [] };
    expect(JSON.stringify(worst).length).toBeLessThan(255);
  });

  it('picker eligibility: range and report age', () => {
    expect(roomEligible(70, 60 * 60000, 'F')).toBe(true);
    expect(roomEligible(70, 66 * 60000, 'F')).toBe(false);
    expect(roomEligible(200, 0, 'F')).toBe(false);
    expect(roomEligible(null, 0, 'F')).toBe(false);
    expect(roomEligible(21, 0, 'C')).toBe(true);
  });
});

describe('beta.8: a hold ends with its block, not by the clock', () => {
  const room = roomAutomation(
    'climate',
    { slug: 'up', name: 'Up', climate: 'climate.up', rooms: [{ entity: 'sensor.a', label: 'A' }] } as unknown as ZoneRef,
  );
  const text = JSON.stringify(room);
  it('a change at the thermostat stores the 24-hour fallback, not the next schedule event (midnight split, block-time race)', () => {
    expect(ROOM_HOLD_MAX_S).toBe(86400);
    expect(text).toContain(`dict(out.hand, until=inp.now + ${ROOM_HOLD_MAX_S}) | to_json`);
    expect(text).not.toContain('blk_next');
  });
  it('the generated decision drops the hold on a new block, like decideRoom', () => {
    expect(roomDecisionTemplate('F')).toContain(
      "{% set hold = inp.hold if inp.hold.get('until', 0) > inp.now and not inp.new else {} %}",
    );
  });
  it('an Off period ends the hold and the block, so neither returns after it; an unreadable schedule does not', () => {
    const steps = JSON.parse(text.slice(text.indexOf('{"alias":"An Off period ends the block and the hold"')).split(',{"alias":"Remember why')[0]!);
    expect(steps.if).toEqual([
      {
        condition: 'template',
        value_template:
          "{{ sm != '' and (blk_mode == 'off' or is_state('schedule.climate_' ~ repeat.item.zone ~ '_' ~ sm, 'off')) and (state_attr('schedule.climate_' ~ repeat.item.zone ~ '_' ~ sm, 'next_event') is none or as_timestamp(state_attr('schedule.climate_' ~ repeat.item.zone ~ '_' ~ sm, 'next_event')) - as_timestamp(now()) > 300) and (states(repeat.item.hold) not in ['', 'unknown', 'unavailable'] or states(repeat.item.marker) not in ['', 'unknown', 'unavailable']) }}",
      },
    ]);
    expect(steps.then).toEqual(
      ['hold', 'marker'].map((h) => ({ action: 'input_text.set_value', target: { entity_id: `{{ repeat.item.${h} }}` }, data: { value: '' } })),
    );
  });
  it('a stretch over midnight keeps its room pick; a new stretch, or a row for the whole day, picks its room', () => {
    const at = room as any;
    const steps = at.actions[0].repeat.sequence.at(-1).else as any[];
    const period = steps.find((x) => x.alias === 'Read the sensor period').variables;
    expect(period.period).toBe(
      "{{ st.get('p', 'none') if states[repeat.item.periods] is not none and states(repeat.item.periods) in ['unknown', 'unavailable'] else (((as_timestamp(state_attr(repeat.item.periods, 'next_event')) | int) ~ '|' ~ ('off' if is_state(repeat.item.periods, 'off') else dp_idx)) if state_attr(repeat.item.periods, 'next_event') is not none else 'none') }}",
    );
    expect(period.carry).toBe(
      "{% set was = (st.get('p') or 'none') ~ '' %}{% set a = was.split('|') %}{% set b = (period ~ '').split('|') %}{{ a | length == 2 and b | length == 2 and a[1] == b[1] and (a[0] | int(0)) | timestamp_custom('%H:%M') == '00:00' and 0 < (b[0] | int(0)) - (a[0] | int(0)) < 82800 }}",
    );
    expect(steps.find((x) => String(x.alias).startsWith('A new sensor period')).if[0].value_template).toBe(
      "{{ (period != 'none' and period != st.get('p') and not carry) or (period == 'none' and new_block) }}",
    );
  });
  it("passes the thermostat's own step to the decision, the card's step when it reports none", () => {
    expect(text).toContain("step=state_attr(repeat.item.climate, 'target_temp_step') | float(1), ");
    expect(JSON.stringify(roomAutomation('climate', { slug: 'up', name: 'Up', climate: 'climate.up', rooms: [{ entity: 'sensor.a', label: 'A' }] } as unknown as ZoneRef, 'eco', null, 'C'))).toContain("'target_temp_step') | float(0.5), ");
  });
  it('+/- on the card stores the same fallback', () => {

    const card = readFileSync(new URL('../src/multizone-climate-scheduler-card.ts', import.meta.url), 'utf8');
    expect(card).toContain('holdValue(rc, end, value, Math.floor(Date.now() / 1000) + ROOM_HOLD_MAX_S, this._units())');
  });
});
