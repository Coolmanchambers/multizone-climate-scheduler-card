import { describe, it, expect } from 'vitest';
import { decideRoom, roomLimits, ROOM_HOLD_MAX_S, type RoomHold, type RoomInput, type RoomState } from '../src/lib/room-control';
import type { TemperatureUnits } from '../src/types';

/**
 * Days and nights at one thermostat, walked through decideRoom() inside a model of
 * the automations' own steps. The generated conditions the model stands for are
 * pinned as exact strings in room-control.test.ts and engine-invariants.test.ts.
 */
type Block = { name: string; h?: number; c?: number };
type Attrs = { sp: number | null; lo: number | null; hi: number | null; t: number; step: number };
const MIN = 60;

class Zone {
  now = 1_800_000_000;
  /** a schedule block; 'off' = an Off period; null = the schedule cannot be read */
  sched: Block | 'off' | null = null;
  marker = '';
  hold: RoomHold = {};
  st: RoomState = {};
  pick = -1;
  room: number | null = null;
  seen = 0;
  period = 'none';
  periodRoom = -1;
  a: Attrs;
  sent: number[][] = [];
  answer = (cmd: number[]): Partial<Attrs> => (cmd.length === 2 ? { lo: cmd[0]!, hi: cmd[1]! } : { sp: cmd[0]! });
  constructor(
    public mode: 'heat' | 'cool' | 'heat_cool' = 'heat',
    a: Partial<Attrs> = {},
    public units: TemperatureUnits = 'F',
  ) {
    this.a = { sp: 60, lo: null, hi: null, t: 70, step: 1, ...a };
  }
  private mark(b: Block): string {
    return `${this.mode}|${b.name}|${this.mode}|${b.c}|${b.h}`;
  }
  /** One run of the plain engine; returns what it sent. */
  engine(minutes = 0): number[] | null {
    this.now += minutes * MIN;
    if (this.sched === 'off') this.marker = '';
    if (!this.sched || this.sched === 'off' || this.mark(this.sched) === this.marker) return null;
    this.marker = this.mark(this.sched);
    this.a.sp = this.sched.h!;
    return [this.a.sp];
  }
  /** One run of the room automation; returns what it sent. */
  run(minutes = 0): number[] | null {
    this.now += minutes * MIN;
    if (this.room !== null) this.seen = this.now;
    if (!this.sched || this.sched === 'off') {
      if (this.sched === 'off') [this.hold, this.marker] = [{}, ''];
      this.st = { ...this.st, k: '', x: 'noblock' };
      return null;
    }
    const isNew = this.mark(this.sched) !== this.marker;
    if (isNew) [this.hold, this.marker] = [{}, this.mark(this.sched)];
    if (this.period === 'none' ? isNew : this.period !== this.st.p) this.pick = this.periodRoom;
    const lim = roomLimits(this.units);
    const inp: RoomInput = {
      now: this.now, live_mode: this.mode, sp: this.a.sp, lo: this.a.lo, hi: this.a.hi, t: this.a.t, action: 'idle',
      dmin: this.units === 'C' ? 7 : 45, dmax: this.units === 'C' ? 35 : 90, step: this.a.step,
      blk_mode: this.mode, blk_h: this.sched.h ?? null, blk_c: this.sched.c ?? null, new: isNew, hold: this.hold,
      sel: this.pick, r: this.pick >= 0 ? this.room : null, seen: this.pick >= 0 ? this.seen : 0, period: this.period, max_bias: lim.maxBias, st: this.st,
    };
    const out = decideRoom(inp, this.units);
    if (out.hand) [this.hold, this.pick] = [{ ...out.hand, until: this.now + ROOM_HOLD_MAX_S }, -1];
    this.st = out.st;
    if (!out.write) return null;
    this.sent.push(out.cmd);
    Object.assign(this.a, this.answer(out.cmd));
    const live = out.cmd.length === 2 ? [this.a.lo, this.a.hi] : [this.a.sp];
    if (live.every((v, n) => v === out.cmd[n])) this.st = { ...this.st, ok: 1, l: [] };
    return out.cmd;
  }
}

describe('an Off period between two equal blocks', () => {
  for (const kind of ['engine', 'run'] as const) {
    it(`${kind === 'run' ? 'room control' : 'engine'}: the block applies again after it, and nothing is sent during it`, () => {
      const z = new Zone();
      z.sched = { name: 'Day', h: 70 };
      expect(z[kind]()).toEqual([70]);
      z[kind](1);
      z.a.sp = 74; // by hand in the evening
      expect(z[kind](900)).toBeNull();
      z.sched = 'off';
      for (let i = 0; i < 3; i++) expect(z[kind](15)).toBeNull();
      z.a.sp = 62; // by hand for the night
      expect(z[kind](15)).toBeNull();
      z.sched = { name: 'Day', h: 70 };
      expect(z[kind](400)).toEqual([70]);
      expect(z[kind](15)).toBeNull();
      expect(z.hold).toEqual({});
    });

    it(`${kind === 'run' ? 'room control' : 'engine'}: a schedule that cannot be read ends nothing`, () => {
      const z = new Zone();
      z.sched = { name: 'Day', h: 70 };
      z[kind]();
      z[kind](1);
      z.a.sp = 74;
      z[kind](1);
      z.sched = null;
      z[kind](5);
      z.sched = { name: 'Day', h: 70 };
      z[kind](5);
      z[kind](5);
      expect(z.a.sp).toBe(74);
    });
  }
});

describe('a thermostat that rounds, or answers late', () => {
  it('whole degrees Celsius: 21.5 shown as 22 is no hand change, the next step is', () => {
    const z = new Zone('heat', { sp: 20, t: 21 }, 'C');
    z.answer = (c) => ({ sp: Math.round(c[0]!) });
    Object.assign(z, { sched: { name: 'Day', h: 21 }, period: 'on|0', periodRoom: 0, room: 20.5 });
    expect(z.run()).toEqual([21.5]);
    for (let i = 0; i < 30; i++) expect(z.run(1)).toBeNull();
    expect(z.hold).toEqual({});
    expect(z.pick).toBe(0);
    z.a.sp = 23;
    expect(z.run(1)).toBeNull();
    expect(z.hold.h).toBe(23);
    expect(z.pick).toBe(-1);
    for (let i = 0; i < 30; i++) expect(z.run(1)).toBeNull();
    z.sched = { name: 'Night', h: 18 };
    expect(z.run(1)).toEqual([18]);
  });

  it('whole degrees Celsius in Heat-Cool, one end reported after the other, is no hand change', () => {
    const z = new Zone('heat_cool', { sp: null, lo: 21, hi: 24, t: 22 }, 'C');
    z.answer = () => ({});
    z.sched = { name: 'Day', h: 21.5, c: 24.5 };
    expect(z.run()).toEqual([21.5, 24.5]);
    z.a.lo = 22;
    expect(z.run(1)).toBeNull();
    z.a.hi = 25;
    for (let i = 0; i < 20; i++) expect(z.run(1)).toBeNull();
    expect(z.hold).toEqual({});
    z.a.hi = 26;
    z.run(1);
    expect(z.hold.c).toBe(26);
  });

  it('a one-step hand change while the command is still pending is kept', () => {
    const z = new Zone('heat', { sp: 60 });
    z.answer = () => ({});
    z.sched = { name: 'Day', h: 70 };
    z.run();
    z.a.sp = 71;
    expect(z.run(1)).toBeNull();
    expect(z.hold.h).toBe(71);
  });

  it('Heat-Cool reporting its low end first is no hand change; moving an end afterwards is', () => {
    const z = new Zone('heat_cool', { sp: null, lo: 66, hi: 80 });
    z.answer = () => ({});
    z.sched = { name: 'Day', h: 68, c: 78 };
    expect(z.run()).toEqual([68, 78]);
    z.a.lo = 68;
    expect(z.run(1)).toBeNull();
    z.a.hi = 78;
    z.run(1);
    z.run(1);
    expect(z.hold).toEqual({});
    z.a.hi = 82;
    z.run(1);
    expect(z.hold.c).toBe(82);
    expect(z.sent).toHaveLength(1);
  });

  it('a command that got lost is still retried once', () => {
    const z = new Zone('heat', { sp: 60 });
    z.answer = () => ({});
    z.sched = { name: 'Day', h: 70 };
    z.run();
    expect(z.run(6)).toEqual([70]);
    expect(z.run(6)).toBeNull();
    expect(z.hold).toEqual({});
  });
});

describe('a hand change while the room sensor is out', () => {
  const steering = () => {
    const z = new Zone('heat', { sp: 60, t: 70 });
    Object.assign(z, { sched: { name: 'Day', h: 68 }, period: 'on|0', periodRoom: 0, room: 66 });
    expect(z.run()).toEqual([72]);
    z.run(1);
    return z;
  };
  it('is kept after the zone falls back to the thermostat', () => {
    const z = steering();
    z.room = null;
    z.run(5);
    z.a.sp = 75;
    expect(z.run(1)).toBeNull();
    expect(z.hold.h).toBe(75);
    expect(z.run(70)).toBeNull();
    expect(z.a.sp).toBe(75);
  });
  it('is kept when it was made after the fallback was already due', () => {
    const z = steering();
    z.room = null;
    z.a.sp = 75;
    expect(z.run(70)).toBeNull();
    expect(z.hold.h).toBe(75);
  });
  it('is kept when it goes back to the value from before a command that was confirmed late', () => {
    const z = new Zone('heat', { sp: 68, t: 70 });
    z.answer = () => ({});
    Object.assign(z, { sched: { name: 'Day', h: 68 }, period: 'on|0', periodRoom: 0, room: 66 });
    expect(z.run()).toEqual([72]);
    z.room = null;
    z.a.sp = 72;
    z.run(1);
    z.a.sp = 68;
    z.run(1);
    expect(z.hold.h).toBe(68);
    expect(z.run(66)).toBeNull();
  });
  it('without one, the zone falls back to the plain target', () => {
    const z = steering();
    z.room = null;
    expect(z.run(70)).toEqual([68]);
    expect(z.hold).toEqual({});
  });
});
