import { describe, it, expect } from 'vitest';
import { canonicalInput, allPayloads } from './fixtures/canonical-config';
import { scheduleInForce, type ScheduleAttrs } from '../src/lib/holiday';

/**
 * 0.7.16 - the ONE rule the card uses for "which rows is the engine running,
 * and what would it write for them".
 *
 * Three separate card-side re-derivations of this had drifted apart by 0.7.15
 * and two of them told the user something false: the off-peak chip named a
 * holiday source whose twin had no current block (so the engine was on the
 * season rows), and the deviation chips fell back to the thermostat's live
 * setpoint - the steering pilot's commanded number - while labelling it "the
 * zone's scheduled setpoint". Every one of those was shipped with only a
 * source-text assertion behind it. These are behavioural.
 */

type A = ScheduleAttrs;
const cool = (block: string, t: number): A => ({ block, mode: 'cool', cool_temp: t, heat_temp: null });
const heat = (block: string, t: number): A => ({ block, mode: 'heat', cool_temp: null, heat_temp: t });
const none: A = { block: null };

const run = (o: Partial<Parameters<typeof scheduleInForce>[0]>) =>
  scheduleInForce({
    offPeakActive: true,
    source: 'Weekend rows',
    holiday: cool('Saturday Day', 78),
    season: cool('Day', 80),
    ...o,
  });

describe('scheduleInForce: which rows are in force (the engine `hol` rule)', () => {
  it('follows the holiday twin when off-peak is active, the source is not the default, and the twin has a block', () => {
    expect(run({})).toEqual({ holidayRows: true, block: 'Saturday Day', setpoint: 78 });
  });

  it('follows the SEASON rows on the default source, however comfortable the twin looks', () => {
    expect(run({ source: 'Weekday rows' })).toEqual({ holidayRows: false, block: 'Day', setpoint: 80 });
  });

  it('follows the SEASON rows when off-peak is not active (a normal day, or paused)', () => {
    expect(run({ offPeakActive: false })).toEqual({ holidayRows: false, block: 'Day', setpoint: 80 });
  });

  it('falls back to the season rows when the twin has NO current block - the empty/gapped Custom case', () => {
    // This is the case the 0.7.13 chip got wrong: it named "Custom" while the
    // engine was reading the season schedule.
    expect(run({ source: 'Custom', holiday: none })).toEqual({ holidayRows: false, block: 'Day', setpoint: 80 });
    expect(run({ source: 'Custom', holiday: undefined })).toEqual({ holidayRows: false, block: 'Day', setpoint: 80 });
  });

  it('treats an unknown/unavailable/garbage select exactly as the engine does - as the default', () => {
    for (const src of ['unknown', 'unavailable', '', undefined, 'Funday']) {
      expect(run({ source: src }), String(src)).toEqual({ holidayRows: false, block: 'Day', setpoint: 80 });
    }
  });

  it('a named day behaves like any non-default source', () => {
    expect(run({ source: 'Sunday', holiday: cool('Sunday Day', 76) })).toEqual({
      holidayRows: true,
      block: 'Sunday Day',
      setpoint: 76,
    });
  });

  it('reports no block at all when neither schedule has one', () => {
    expect(run({ source: 'Custom', holiday: none, season: none })).toEqual({
      holidayRows: false,
      block: null,
      setpoint: null,
    });
    expect(run({ season: undefined, holiday: undefined, source: 'Weekday rows' })).toEqual({
      holidayRows: false,
      block: null,
      setpoint: null,
    });
  });
});

describe('scheduleInForce: what the engine would WRITE (the seam singleExpr rule)', () => {
  it('a heat block writes heat_temp, not cool_temp (item 51)', () => {
    expect(run({ source: 'Weekday rows', season: { block: 'Night', mode: 'heat', cool_temp: 74, heat_temp: 68 } }).setpoint).toBe(68);
  });

  it('a cool block writes cool_temp, falling back to heat_temp when there is no cool value', () => {
    expect(run({ source: 'Weekday rows', season: cool('Day', 80) }).setpoint).toBe(80);
    expect(run({ source: 'Weekday rows', season: { block: 'Day', mode: 'cool', cool_temp: null, heat_temp: 70 } }).setpoint).toBe(70);
  });

  it('a heat_cool block has NO single setpoint - the engine writes a pair', () => {
    // 0.7.15 showed the cooling high as "the setpoint" while the zone heated
    // to the low; a badge measured against it is meaningless.
    const r = run({ source: 'Weekday rows', season: { block: 'Day', mode: 'heat_cool', cool_temp: 78, heat_temp: 70 } });
    expect(r.block).toBe('Day');
    expect(r.setpoint).toBeNull();
  });

  it('an `off` block has no setpoint - the engine writes a mode', () => {
    const r = run({ source: 'Weekday rows', season: { block: 'Away', mode: 'off', cool_temp: null, heat_temp: null } });
    expect(r.block).toBe('Away');
    expect(r.setpoint).toBeNull();
  });

  it('non-numeric and empty attribute values never leak a NaN or a 0', () => {
    for (const bad of ['', 'unavailable', null, undefined, {}, []]) {
      const r = run({ source: 'Weekday rows', season: { block: 'Day', mode: 'cool', cool_temp: bad, heat_temp: bad } });
      expect(r.setpoint, JSON.stringify(bad)).toBeNull();
    }
    // a numeric STRING is what a schedule attribute actually carries sometimes
    expect(run({ source: 'Weekday rows', season: { block: 'Day', mode: 'cool', cool_temp: '80' } }).setpoint).toBe(80);
  });

  it('the block name must be a non-empty string - a bare range with no data is not a block', () => {
    // A range written in HA's own schedule editor can carry no data at all.
    expect(run({ source: 'Custom', holiday: { block: '' }, season: cool('Day', 80) })).toEqual({
      holidayRows: false,
      block: 'Day',
      setpoint: 80,
    });
  });
});

describe('the card rule and the ENGINE rule are the same rule', () => {
  // Pinned so a generator change forces a look at lib/holiday.ts. If either
  // string below moves, `scheduleInForce` must move with it.
  const eng = allPayloads(canonicalInput({ features: { off_peak_entity: 'binary_sensor.off_peak_today' } }))[
    'climate_mzcs_engine'
  ] as Record<string, unknown>;
  const walk = (n: unknown): Record<string, unknown>[] => {
    const out: Record<string, unknown>[] = [];
    const go = (x: unknown): void => {
      if (Array.isArray(x)) x.forEach(go);
      else if (x && typeof x === 'object') {
        out.push(x as Record<string, unknown>);
        Object.values(x as Record<string, unknown>).forEach(go);
      }
    };
    go(n);
    return out;
  };

  it("the engine's `hol` is: off-peak day AND source not default/unknown/unavailable AND the twin has a block", () => {
    const resolve = walk(eng).find((n) => (n.variables as Record<string, unknown> | undefined)?.hol)!;
    expect((resolve.variables as Record<string, string>).hol).toBe(
      "{{ op_day and states(repeat.item.holiday_source) not in ['Weekday rows', 'unknown', 'unavailable'] and state_attr(hol_id, 'block') is not none }}",
    );
  });

  // Contract v2 (engine side): the setpoint follows the LIVE mode, not the
  // block's mode. `scheduleInForce` still reads the season rows by block mode;
  // moving it to the live mode is the Schedule page stage (P2).
  it("the engine's single-target writes are: heat_temp in heat, cool_temp in cool", () => {
    const temps = walk(eng)
      .filter((n) => n.action === 'climate.set_temperature' && (n.data as Record<string, unknown> | undefined)?.temperature)
      .map((n) => (n.data as Record<string, string>).temperature);
    expect(temps).toEqual(['{{ blk_heat }}', '{{ blk_cool }}']);
  });

  it('the dual-range branch writes a PAIR, which is why heat_cool has no single setpoint card-side', () => {
    const dual = walk(eng).find(
      (n) => n.action === 'climate.set_temperature' && (n.data as Record<string, unknown> | undefined)?.target_temp_high,
    )!;
    expect(dual.data).toEqual({
      target_temp_high: '{{ blk_cool }}',
      target_temp_low: '{{ blk_heat }}',
    });
  });
});
