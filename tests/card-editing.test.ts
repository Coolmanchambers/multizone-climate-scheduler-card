import { describe, it, expect, beforeAll, afterEach, vi } from 'vitest';
import { zoneEntityId, zoneScheduleId } from '../src/lib/naming';
import { addBlock, stepTemp, tempLimits } from '../src/lib/nest-schedule';
import { rangesToDayBlocksWithGaps } from '../src/lib/schedule-view';
import { sensorRows } from '../src/lib/nest-view';

/** The card's own methods against a fake hass: no DOM, the real element class. */
let Card: any;
beforeAll(async () => {
  (globalThis as any).__MZCS_DEV__ = false;
  (globalThis as any).window ??= globalThis;
  Card = ((await import('../src/multizone-climate-scheduler-card')) as any).MzcsCard;
});
afterEach(() => vi.useRealTimers());

const row = (temp: number, mode = 'heat') => [{ from: '00:00:00', to: '24:00:00', data: { block: 'Day', mode, [`${mode}_temp`]: temp } }];
const DAYS = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
const weekOf = (t: number, mode?: string): any => Object.fromEntries(DAYS.map((d) => [d, row(t, mode)]));
const HEAT = zoneScheduleId('climate', 'upstairs', 'heat');
const COOL = zoneScheduleId('climate', 'upstairs', 'cool');
const block = (t: number, mode = 'heat') => [{ time: '00:00', name: 'Day', mode, cool_temp: mode === 'cool' ? t : null, heat_temp: mode === 'heat' ? t : null }];
const tick = (ms = 0) => new Promise((r) => setTimeout(r, ms));

function card(states: Record<string, any> = {}, callWS: (m: any) => Promise<any> = async () => ({}), cfg: any = {}) {
  const el = new Card();
  el.requestUpdate = () => {};
  el.setConfig({ type: 'x', prefix: 'climate', zones: [{ entity: 'climate.up', name: 'Upstairs' }], ...cfg });
  const calls: any[] = [];
  el.hass = {
    states: {
      'climate.up': { state: 'heat', attributes: { temperature: 68, min_temp: 50, max_temp: 90 } },
      [HEAT]: { state: 'on', attributes: {} },
      [COOL]: { state: 'on', attributes: {} },
      ...states,
    },
    callWS,
    callService: async (d: string, s: string, data: any) => void calls.push([`${d}.${s}`, data]),
  };
  return { el, calls, set: (id: string, st: any) => (el.hass = { ...el.hass, states: { ...el.hass.states, [id]: st } }) };
}
const open = (el: any, id: string, week: any) => Object.assign(el, { _schedLoadedFor: id, _schedWeek: week, _schedName: 'n' });

describe('schedule temperatures', () => {
  it('ignores limits the thermostat reports in the other unit', () => {
    const lim = tempLimits({ min_temp: 7, max_temp: 35, temperature: 80, current_temperature: 78 }, 'F');
    expect(stepTemp({ time: '00:00', name: 'Day', mode: 'cool', cool_temp: 80, heat_temp: null }, 'cool_temp', 1, lim).cool_temp).toBe(81);
    expect(tempLimits({ min_temp: 50, max_temp: 90, temperature: null, current_temperature: 95, target_temp_low: 66 }, 'F')).toMatchObject({ lo: 50, hi: 90 });
    expect(tempLimits({ min_temp: 7, max_temp: 30, temperature: 21 }, 'C')).toMatchObject({ lo: 7, hi: 30 });
    expect(tempLimits({ min_temp: 7, max_temp: 35 }, 'F')).toMatchObject({ lo: 45, hi: 95 });
    expect(tempLimits({ min_temp: 50, max_temp: 90, temperature: 21 }, 'C')).toMatchObject({ lo: 5, hi: 35 });
  });

  it('keeps the limits of a thermostat that is off in a room outside them', () => {
    expect(tempLimits({ min_temp: 50, max_temp: 90, temperature: null, current_temperature: 91 }, 'F')).toMatchObject({ lo: 50, hi: 90 });
    expect(tempLimits({ min_temp: 61, max_temp: 86, current_temperature: 58 }, 'F')).toMatchObject({ lo: 61, hi: 86 });
    expect(tempLimits({ min_temp: 10, max_temp: 32, current_temperature: 9.5 }, 'C')).toMatchObject({ lo: 10, hi: 32 });
    // A metric install whose card config never set `units`.
    expect(tempLimits({ min_temp: 7, max_temp: 35, temperature: 21 }, 'F')).toMatchObject({ lo: 7, hi: 35 });
  });

  it('reads a row without a mode by the temperatures it has', () => {
    const one = (data: any) => rangesToDayBlocksWithGaps([{ from: '00:00:00', to: '24:00:00', data }] as any)[0]!.mode;
    expect(one({ heat_temp: 68 })).toBe('heat');
    expect(one({ cool_temp: 78 })).toBe('cool');
    expect(one({ heat_temp: 66, cool_temp: 78 })).toBe('heat_cool');
  });
});

describe('Add on a day with no block', () => {
  const seed: any = { time: '06:00', name: 'Wake', mode: 'heat', cool_temp: null, heat_temp: 67 };
  it('starts from the given block', () => {
    const empty = rangesToDayBlocksWithGaps([]);
    expect(addBlock(empty, 8 * 60, seed)!.blocks).toEqual([empty[0], { ...seed, time: '08:00', name: 'New block 1' }]);
    // On the start of the off period it takes its place.
    expect(addBlock(empty, 0, seed)!.blocks).toEqual([{ ...seed, time: '00:00', name: 'New block 1' }]);
  });
  it('the page offers another day, else the default for the tab', () => {
    const { el } = card();
    const w = weekOf(64);
    w.monday = [];
    open(el, HEAT, w);
    expect(el._addSeed(el._zone())).toMatchObject({ mode: 'heat', heat_temp: 64 });
    open(el, HEAT, {});
    expect(el._addSeed(el._zone())).toMatchObject({ mode: 'heat', heat_temp: 68, cool_temp: null });
  });
});

describe('saving a schedule day', () => {
  it('writes nothing when the stored schedule cannot be read, keeps the edit and says why', async () => {
    const updates: any[] = [];
    let up = false;
    const stored = { id: HEAT.split('.')[1], name: 'n', ...weekOf(68), tuesday: row(74) };
    const { el } = card({}, async (m) => {
      if (m.type === 'schedule/list') {
        if (!up) throw new Error('timeout');
        return [stored];
      }
      updates.push(m);
    });
    open(el, HEAT, weekOf(68));
    el._nsEdit('monday', block(70), true);
    await el._nsChain;
    expect(updates).toEqual([]);
    expect(el._draftError()).toContain('could not be read');
    expect(el._nsPending.days.get('monday')).toEqual(block(70));
    up = true;
    el._nsRetry();
    await el._nsChain;
    expect(updates[0].monday[0].data.heat_temp).toBe(70);
    expect(updates[0].tuesday[0].data.heat_temp).toBe(74);
    expect(el._draftError()).toBeUndefined();
    expect(el._nsPending.days.size).toBe(0);
  });

  it('an edit that could not be saved survives editing another schedule, with its error, and is written only from its own page', async () => {
    let down = true;
    const updates: any[] = [];
    const stored: any = { [HEAT]: weekOf(68), [COOL]: weekOf(78, 'cool') };
    const { el } = card({}, async (m) => {
      if (m.type === 'schedule/list') {
        if (down) throw new Error('timeout');
        return Object.entries(stored).map(([id, w]: any) => ({ id: id.split('.')[1], name: 'n', ...w }));
      }
      updates.push(m);
      Object.assign(stored[`schedule.${m.schedule_id}`], { monday: m.monday, tuesday: m.tuesday });
    });
    const show = async (mode: string) => {
      el._modeTab = new Map([['upstairs', mode]]);
      el._renderNestWeek(el._zone());
      await tick(5);
    };
    el._modeTab = new Map([['upstairs', 'heat']]);
    open(el, HEAT, weekOf(68));
    el._nsEdit('monday', block(71), true);
    await el._nsChain;
    await show('cool');
    el._schedWeek = weekOf(78, 'cool');
    down = false;
    el._nsEdit('tuesday', block(80, 'cool'), true);
    await el._nsChain;
    expect(updates.map((u) => u.schedule_id)).toEqual([COOL.split('.')[1]]);
    expect(el._draftError()).toBeUndefined();
    down = true;
    await show('heat');
    expect(el._nsPending.days.get('monday')).toEqual(block(71));
    expect(el._draftError()).toContain('could not be read');
    down = false;
    el._nsRetry();
    await el._nsChain;
    expect(updates[1]).toMatchObject({ schedule_id: HEAT.split('.')[1], monday: row(71) });
    expect(el._draftError()).toBeUndefined();
  });

  describe('a draft that could not be saved', () => {
    /** Monday 68, edited to 71 while Home Assistant does not answer; another device then sets 65. */
    const waiting = async (elsewhere: number | null = 65) => {
      const net = { down: true };
      const stored: any = { id: HEAT.split('.')[1], name: 'n', ...weekOf(68) };
      const sent: any[] = [];
      const { el, set } = card({}, async (m) => {
        if (m.type === 'schedule/list') {
          if (net.down) throw new Error('timeout');
          return [structuredClone(stored)];
        }
        sent.push(m);
        for (const d of DAYS) stored[d] = m[d];
      });
      open(el, HEAT, weekOf(68));
      el._nsEdit('monday', block(71), true);
      await el._nsChain;
      if (elsewhere !== null) stored.monday = row(elsewhere);
      net.down = false;
      return { el, set, stored, sent, net };
    };
    const temp = (day: any) => day[0].data.heat_temp;

    it('is never sent by leaving the page, another tab, another day, the timer or a disconnect', async () => {
      const { el, stored, sent } = await waiting();
      el._nestCtx().set({ page: 'schedule' });
      el._renderNestWeek(el._zone());
      el._nestCtx().set({ page: '' });
      el._nsClose();
      el._nestCtx().selectZone(0);
      el.disconnectedCallback();
      await el._nsChain;
      expect(sent).toEqual([]);
      el._nsEdit('tuesday', block(70));
      await tick(750);
      await el._nsChain;
      expect(sent).toHaveLength(1);
      expect([temp(stored.monday), temp(stored.tuesday)]).toEqual([65, 70]);
      expect(el._nsPending.days.has('monday')).toBe(true);
      expect(el._draftError()).toContain('could not be read');
    });

    it('Try again tells about a change made elsewhere; a second time sends it', async () => {
      const { el, stored, sent } = await waiting();
      el._nsRetry();
      await el._nsChain;
      expect(sent).toEqual([]);
      expect(el._draftError()).toMatch(/Monday was changed elsewhere/);
      el._nsRetry();
      await el._nsChain;
      expect(temp(stored.monday)).toBe(71);
      expect(el._draftError()).toBeUndefined();
      expect(el._nsPending.days.size).toBe(0);
    });

    it('a new edit of that day is told about it too', async () => {
      const { el, stored, sent } = await waiting();
      el._nsEdit('monday', block(72), true);
      await el._nsChain;
      expect(sent).toEqual([]);
      expect(el._draftError()).toMatch(/Monday was changed elsewhere/);
      expect(temp(stored.monday)).toBe(65);
    });

    it('Try again just saves when nothing changed elsewhere', async () => {
      const { el, stored } = await waiting(null);
      el._nsRetry();
      await el._nsChain;
      expect(temp(stored.monday)).toBe(71);
      expect(el._draftError()).toBeUndefined();
    });

    it('can be dropped: the stored day shows again', async () => {
      const { el, sent } = await waiting();
      el._nsDrop(el._zone());
      await tick(5);
      expect(sent).toEqual([]);
      expect(temp(el._schedWeek.monday)).toBe(65);
      expect(el._draftError()).toBeUndefined();
      expect(el._nsPending).toBeUndefined();
    });

    it('stays within reach when the week cannot be loaded either: Try again loads it', async () => {
      const { el, net } = await waiting(null);
      net.down = true;
      Object.assign(el, { _schedLoadedFor: COOL });
      el._modeTab = new Map([['upstairs', 'heat']]);
      el._renderNestWeek(el._zone());
      await tick(5);
      expect(el._schedWeek).toBeUndefined();
      const html = JSON.stringify(el._renderNestWeek(el._zone()));
      expect(html).toContain('Try again');
      net.down = false;
      el._reloadWeek(el._zone());
      await tick(5);
      expect(temp(el._schedWeek.monday)).toBe(68);
      expect(el._nsPending.days.get('monday')).toEqual(block(71));
    });

    it('an edit whose save has not failed is still sent by leaving the page', async () => {
      const { el, stored } = await waiting(null);
      el._nsEdit('monday', block(73));
      el._nestCtx().set({ page: '' });
      await el._nsChain;
      expect(temp(stored.monday)).toBe(73);
    });
  });

  it('coming back to a mode waits for its running save before reading the week', async () => {
    let release!: () => void;
    const gate = new Promise<void>((r) => (release = r));
    const store: any = { id: COOL.split('.')[1], name: 'n', ...weekOf(78, 'cool') };
    const { el } = card({}, async (m) => {
      if (m.type === 'schedule/list') return [structuredClone(store)];
      await gate;
      Object.assign(store, { monday: m.monday });
    });
    el._modeTab = new Map([['upstairs', 'cool']]);
    open(el, COOL, weekOf(78, 'cool'));
    el._nsEdit('monday', block(81, 'cool'), true);
    await tick();
    open(el, HEAT, weekOf(68)); // looked at Heat meanwhile
    el._renderNestWeek(el._zone()); // back on Cool: starts its load
    await tick(5);
    expect(el._schedWeek).toBeUndefined(); // the old rows are never offered for editing
    release();
    await tick(5);
    expect(el._schedWeek.monday[0].data.cool_temp).toBe(81);
  });

  it('"Not saved" goes away once that day is saved, and only then', async () => {
    const stored = { id: HEAT.split('.')[1], name: 'n', ...weekOf(68) };
    let fail = true;
    const { el } = card({}, async (m) => {
      if (m.type === 'schedule/list') return [stored];
      if (fail) throw new Error('boom');
    });
    open(el, HEAT, weekOf(68));
    el._nsEdit('monday', block(69), true);
    await el._nsChain;
    expect(el._draftError()).toBe('boom');
    fail = false;
    el._nsPending.days.set('tuesday', block(71));
    el._nsFlush();
    await el._nsChain;
    expect(el._draftError()).toBe('boom');
    el._nsEdit('monday', block(70), true);
    await el._nsChain;
    expect(el._draftError()).toBeUndefined();
  });

  it('a failed re-read keeps the week on screen, so a waiting edit still saves', async () => {
    let down = true;
    const updates: any[] = [];
    const { el } = card({}, async (m) => {
      if (down) throw new Error('down');
      if (m.type === 'schedule/list') return [{ id: HEAT.split('.')[1], name: 'n', ...weekOf(68) }];
      updates.push(m);
    });
    open(el, HEAT, weekOf(68));
    el._nsEdit('monday', block(70));
    await el._loadWeek(el._zone());
    down = false;
    el._nsFlush();
    await el._nsChain;
    expect(updates).toHaveLength(1);
  });
});

describe('mode tab', () => {
  it('goes back to the live mode when the Schedule page is left', () => {
    const { el } = card();
    el._modeTab = new Map([['upstairs', 'cool']]);
    expect(el._viewMode(el._zone())).toBe('cool');
    el._nestCtx().set({ page: '' });
    expect(el._viewMode(el._zone())).toBe('heat');
  });
});

describe('+/- on the dial', () => {
  const marker = zoneEntityId('applied_block_marker', 'climate', 'upstairs');
  it('a waiting tap is dropped when a new block was applied meanwhile', () => {
    vi.useFakeTimers();
    const { el, calls, set } = card({ [marker]: { state: 'heat|Day|heat|None|68', attributes: {} } });
    el._nudge(1);
    set(marker, { state: 'heat|Night|heat|None|62', attributes: {} });
    vi.advanceTimersByTime(2000);
    expect(calls).toEqual([]);
    el._nudge(1);
    vi.advanceTimersByTime(2000);
    expect(calls).toHaveLength(1);
  });

  it('Heat-Cool stops at the thermostat limits', () => {
    const { el } = card({ 'climate.up': { state: 'heat_cool', attributes: { target_temp_low: 50, target_temp_high: 89, min_temp: 50, max_temp: 90 } } });
    el._nest = { ...el._nest, sel: 'high' };
    el._nestNudge(1);
    expect(el._setPending.targetHigh).toBe(90);
    el._nestNudge(1);
    expect(el._setPending.targetHigh).toBe(90);
    el._setPending = null;
    el._nest = { ...el._nest, sel: 'low' };
    el._nestNudge(-1);
    expect(el._setPending).toBeNull();
    clearTimeout(el._setTimer);
  });

  const room = (mode: string, k: string) => {
    const id = (c: any) => zoneEntityId(c, 'climate', 'upstairs');
    return {
      'climate.up': { state: mode, attributes: { min_temp: 50, max_temp: 90, temperature: 70, target_temp_low: 68, target_temp_high: 78 } },
      [id('room_state')]: { state: JSON.stringify({ k, x: '' }), attributes: {} },
      [id('room_hold')]: { state: '', attributes: {} },
      [id('zone_enabled')]: { state: 'on', attributes: {} },
    };
  };
  const holds = (calls: any[]) => calls.map(([, d]) => { const { h, c } = JSON.parse(d.value); return [h, c]; });

  it('room control: quick taps add up before Home Assistant answers', () => {
    const { el, calls } = card(room('heat', 'heat|68|Thermostat'));
    for (let i = 0; i < 3; i++) el._nudge(1);
    expect(holds(calls)).toEqual([[69, null], [70, null], [71, null]]);
  });

  it('room control: Heat-Cool keeps both ends', () => {
    const { el, calls } = card(room('heat_cool', 'heat_cool|68|78|Thermostat'));
    el._nest = { ...el._nest, sel: 'low' };
    el._nestNudge(1);
    el._nest = { ...el._nest, sel: 'high' };
    el._nestNudge(-1);
    expect(holds(calls)[1]).toEqual([69, 77]);
  });

  it('room control: once a tap was reported, a later hold from someone else counts', () => {
    const { el, calls, set } = card(room('heat', 'heat|68|Thermostat'));
    const id = zoneEntityId('room_hold', 'climate', 'upstairs');
    const until = Math.floor(Date.now() / 1000) + 3600;
    el._nudge(1);
    el._nudge(1);
    set(id, { state: calls[0][1].value, attributes: {} }); // the first tap's report: the second still counts
    expect(el._summary(el._zone()).setpoint).toBe(70);
    set(id, { state: calls[1][1].value, attributes: {} });
    expect(el._summary(el._zone()).setpoint).toBe(70);
    set(id, { state: JSON.stringify({ h: 74, c: null, until }), attributes: {} });
    expect(el._summary(el._zone()).setpoint).toBe(74);
    el._nudge(1);
    expect(JSON.parse(calls[2][1].value).h).toBe(75);
  });

  it('room control: another hold that lands before the tap was seen counts too', () => {
    const { el, set } = card(room('heat', 'heat|68|Thermostat'));
    el._nudge(1);
    set(zoneEntityId('room_hold', 'climate', 'upstairs'), { state: JSON.stringify({ h: 74, c: null, until: Math.floor(Date.now() / 1000) + 3600 }), attributes: {} });
    expect(el._summary(el._zone()).setpoint).toBe(74);
  });

  it('room control: a tap not answered is forgotten when the block changes', () => {
    const { el, set } = card(room('heat', 'heat|68|Thermostat'));
    el._nudge(1);
    expect(el._summary(el._zone()).setpoint).toBe(69);
    set(HEAT, { state: 'on', attributes: { block: 'Night', mode: 'heat', heat_temp: 62 } });
    expect(el._summary(el._zone()).setpoint).toBe(68);
  });
});

describe('room sensors on the dial', () => {
  it('a sensor that stopped reporting is greyed with its age, with or without a last-seen entity', () => {
    const old = new Date(Date.now() - 17 * 3600_000).toISOString();
    const now = new Date().toISOString();
    const { el } = card(
      { 'climate.up': { state: 'heat', attributes: {}, last_reported: now }, 'sensor.bed': { state: '71.2', attributes: { friendly_name: 'Bed' }, last_updated: old, last_reported: old } },
      undefined,
      { zones: [{ entity: 'climate.up', name: 'Upstairs', room_sensors: ['sensor.bed'] }] },
    );
    const rooms = el._nestCtx().rooms(el._zone());
    const bed = sensorRows({ name: 'Upstairs', temp: 70 }, rooms, 'sensor.bed')[1]!;
    expect(bed).toMatchObject({ stale: true, inUse: false, chip: { label: '17h', level: 'stale' } });
  });
});

describe('sensor schedule', () => {
  const id = (p: string) => `${p}_upstairs_sensor_schedule`;
  const day = (from: string, sensor: string) => [{ from, to: '24:00:00', data: { sensor } }];
  const item = (p: string, d: any) => ({ id: id(p), name: 'n', ...Object.fromEntries(DAYS.map((x) => [x, d])) });

  it('saves to the schedule it was opened on when the config changes meanwhile', async () => {
    let release!: () => void;
    const gate = new Promise<void>((r) => (release = r));
    let hold = false;
    const written: string[] = [];
    const { el } = card({}, async (m) => {
      if (m.type === 'schedule/list') {
        if (hold) await gate;
        return [item('climate', day('07:00:00', 'sensor.a')), item('guest', day('07:00:00', 'sensor.a'))];
      }
      written.push(m.schedule_id);
    });
    await el._loadDayparts('upstairs');
    el._dpEdit([{ from: '08:00', to: '', sensor: 'sensor.a' }]);
    hold = true;
    const p = el._saveDayparts('upstairs');
    el.setConfig({ type: 'x', prefix: 'guest', zones: [{ entity: 'climate.up', name: 'Upstairs' }] });
    hold = false;
    release();
    await p;
    expect(written).toEqual([id('climate')]);
  });

  it('still notices a change made elsewhere when the read after its last save failed', async () => {
    const stored: any = item('climate', day('07:00:00', 'sensor.a'));
    const written: any[] = [];
    let deaf = false;
    const { el } = card({}, async (m) => {
      if (m.type === 'schedule/list') {
        if (deaf) throw new Error('timeout');
        return [structuredClone(stored)];
      }
      written.push(m);
      for (const d of DAYS) stored[d] = m[d];
      deaf = true;
    });
    await el._loadDayparts('upstairs');
    el._dpEdit([{ from: '08:00', to: '', sensor: 'sensor.a' }]);
    await el._saveDayparts('upstairs');
    deaf = false;
    stored.tuesday = day('09:00:00', 'sensor.other');
    el._dpEdit([{ from: '08:00', to: '', sensor: 'sensor.b' }]);
    await el._saveDayparts('upstairs');
    expect(written).toHaveLength(1);
    expect(el._dpError).toContain('changed elsewhere');
    // Nothing changed elsewhere: the next save goes straight through.
    await el._saveDayparts('upstairs');
    deaf = false;
    el._dpEdit([{ from: '08:00', to: '', sensor: 'sensor.a' }]);
    await el._saveDayparts('upstairs');
    expect(written).toHaveLength(3);
  });

  it('asks again when the schedule was changed elsewhere since it was opened', async () => {
    const stored: any = item('climate', day('07:00:00', 'sensor.a'));
    const written: any[] = [];
    const { el } = card({}, async (m) => {
      if (m.type === 'schedule/list') return [structuredClone(stored)];
      written.push(m);
    });
    await el._loadDayparts('upstairs');
    el._dpEdit([{ from: '08:00', to: '', sensor: 'sensor.a' }]);
    stored.sunday = day('08:00:00', 'sensor.b');
    await el._saveDayparts('upstairs');
    expect(written).toEqual([]);
    expect(el._dpError).toContain('changed elsewhere');
    expect(el._dpNonUniform).toBe(true);
    await el._saveDayparts('upstairs');
    expect(written).toHaveLength(1);
  });
});

describe('Energy History', () => {
  const cfg = { zones: [{ entity: 'climate.a', name: 'A' }, { entity: 'climate.b', name: 'B' }] };
  const two = { 'climate.a': { state: 'heat', attributes: {} }, 'climate.b': { state: 'heat', attributes: {} } };
  const running = (z: string) => zoneEntityId('running_sensor', 'climate', z);

  it("a day still loading for one zone never shows under another", async () => {
    let release!: () => void;
    const gate = new Promise<void>((r) => (release = r));
    const { el } = card(two, async (m) => (await gate, { [m.entity_ids[0]]: [{ s: 'on', lu: 1 }] }), cfg);
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() - 2);
    el._rtLoadedFor = running('a');
    const p = el._openDay(el._config.zones[0], d.getTime());
    el._nestCtx().selectZone(1);
    release();
    await p;
    expect(el._rtDayCache.size).toBe(0);
  });

  it("today's bar follows the live runtime, and opening the page reads the days again", () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const { el } = card({ ...two, [zoneEntityId('runtime_today', 'climate', 'a')]: { state: '3', attributes: {} } }, undefined, cfg);
    Object.assign(el, {
      _rtLoadedFor: running('a'),
      _rtLoadedDay: today.getTime(),
      _rtDays: { ok: true, rows: [{ day: today.getTime(), hours: 1, coverage: 'full' }, { day: today.getTime() - 86_400_000, hours: 5, coverage: 'full' }] },
    });
    expect(el._nestHistory(el._zone()).rows.map((r: any) => r.hours)).toEqual([3, 5]);
    el._nestCtx().set({ page: 'history' });
    expect(el._rtLoadedFor).toBeUndefined();
  });
});

describe('a command that fails', () => {
  it('says so instead of doing nothing', async () => {
    const { el } = card();
    await el._nestCtx().run(Promise.reject(new Error('refused')));
    expect(el._nestCtx().error).toContain('refused');
    el._nestCtx().set({ sheet: 'mode' });
    expect(el._nestCtx().error).toBeUndefined();
    el.hass.callService = async () => { throw new Error('refused'); };
    await el._pickRoom({ selectId: 'input_select.x' }, 'Bed');
    expect(el._nestCtx().error).toContain('refused');
    await el._applyNow(el._zone());
    expect(el._schedNotice).toContain('refused');
  });
});
