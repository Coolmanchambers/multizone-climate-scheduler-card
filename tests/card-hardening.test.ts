import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { normalizeCardConfig } from '../src/types';
import { serializeCustomTheme, customSeedFrom, THEME_PRESETS } from '../src/lib/theme';
import type { MzcsCardConfig } from '../src/types';

/**
 * 0.7.7 fresh review (2026-09-01): card-side findings. Pure parts are
 * executed; the guards that live inside Lit handlers are pinned by source
 * scan, the pattern render-gate.test.ts established.
 */
const CARD_SRC = readFileSync(new URL('../src/multizone-climate-scheduler-card.ts', import.meta.url), 'utf8');
const EXEC_SRC = readFileSync(new URL('../src/provision-exec.ts', import.meta.url), 'utf8');

const bodyOf = (method: string): string => {
  const start = CARD_SRC.indexOf(`${method}(`);
  expect(start, method).toBeGreaterThan(-1);
  const next = CARD_SRC.indexOf('\n  private ', start + 1);
  return CARD_SRC.slice(start, next < 0 ? undefined : next);
};

describe('C6: malformed config shapes are refused at the boundary, not inside render', () => {
  const base = (): MzcsCardConfig =>
    ({ type: 'custom:x', zones: [{ entity: 'climate.a', name: 'A' }] }) as unknown as MzcsCardConfig;

  it('a non-list seasons block is refused with a readable message', () => {
    for (const seasons of [{}, 'summer', 5]) {
      const cfg = { ...base(), seasons } as unknown as MzcsCardConfig;
      expect(() => normalizeCardConfig(cfg), JSON.stringify(seasons)).toThrow(/seasons must be a list/);
    }
  });

  it('a null season row (a bare "-" in YAML) is refused', () => {
    const cfg = { ...base(), seasons: [null] } as unknown as MzcsCardConfig;
    expect(() => normalizeCardConfig(cfg)).toThrow(/Every seasons entry/);
  });

  it('a scalar room_sensors (one-line YAML typo) is refused, naming the zone', () => {
    const cfg = { ...base(), zones: [{ entity: 'climate.a', name: 'A', room_sensors: 'sensor.x' }] } as unknown as MzcsCardConfig;
    expect(() => normalizeCardConfig(cfg)).toThrow(/Zone 1: room_sensors must be a list/);
  });

  it('a null zone row is refused', () => {
    const cfg = { ...base(), zones: [null] } as unknown as MzcsCardConfig;
    expect(() => normalizeCardConfig(cfg)).toThrow(/Zone 1 must be/);
  });

  it('valid shapes (absent, empty list, string and object room sensors) still pass unchanged', () => {
    expect(() => normalizeCardConfig(base())).not.toThrow();
    const ok = {
      ...base(),
      seasons: [],
      zones: [{ entity: 'climate.a', name: 'A', room_sensors: ['sensor.x', { entity: 'sensor.y', name: 'Y' }] }],
    } as unknown as MzcsCardConfig;
    expect(normalizeCardConfig(ok).zones[0]!.room_sensors).toHaveLength(2);
  });
});

describe('C1: the theme helper can hold every custom theme', () => {
  it('every preset serialises to more than HA\'s default 100 but within the executor\'s 255', () => {
    // 12 tokens x 7 chars + 11 commas + 'custom:' = 102: HA's default max of
    // 100 refused it, silently, on every executor-provisioned install.
    for (const [key, p] of Object.entries(THEME_PRESETS)) {
      const s = serializeCustomTheme(customSeedFrom(p.tokens));
      expect(s.length, key).toBeGreaterThan(100);
      expect(s.length, key).toBeLessThanOrEqual(255);
    }
  });

  it('the executor creates input_text helpers with the spec cap, 255 by default (backlog 55: the cap IS in spec now)', () => {
    expect(EXEC_SRC).toMatch(/if \(domain === 'input_text'\) Object\.assign\(body, \{ max: typeof spec\.max === 'number' \? spec\.max : 255 \}\);/);
  });

  it('a refused theme write is caught and shown, never an unhandled rejection', () => {
    const body = bodyOf('private _renderThemePicker');
    expect(body).toMatch(/callService\('input_text', 'set_value', \{ entity_id: themeId, value \}\)\.catch\(/);
    expect(body).toContain('this._themeError = `Could not save the theme');
  });
});

describe('C2/C3: runtime drawer freshness and zone isolation', () => {
  it('_openDay stores a result only while its zone is still the loaded one', () => {
    const body = bodyOf('private async _openDay');
    const guard = body.indexOf('if (this._rtLoadedFor !== runningId) return;');
    const store = body.indexOf('this._rtDayCache.set(dayStart, detail)');
    expect(guard).toBeGreaterThan(-1);
    expect(store).toBeGreaterThan(guard);
  });

  it('the daily history is keyed on the zone AND the local day, and today is re-read on open', () => {
    const rt = bodyOf('private _renderRuntime');
    expect(rt).toContain('this._rtLoadedFor !== runningId || this._rtLoadedDay !== dayKey');
    const od = bodyOf('private async _openDay');
    expect(od).toContain('this._rtDayCache.has(dayStart) && dayClose <= Date.now()');
  });

  it('an external schedule edit re-reads the week when nothing is drafted', () => {
    const wu = bodyOf('protected willUpdate');
    expect(wu).toContain('this._schedDrafts.size > 0) return;');
    expect(wu).toContain('prev.states[schedId] === this.hass.states[schedId]) return;');
    expect(wu).toMatch(/queueMicrotask\(\(\) => void this\._loadWeek\(zone\)\)/);
  });
});

describe('C4/C7: block-name bound, setConfig resets', () => {
  it('0.7.10 QA reviewer C: the day drill-in cuts over the server window, past/today by the day CLOSE, + bound per units, leaving Custom asks, units clears (M1/m2/m3/m1)', () => {
    const openDay = bodyOf('private async _openDay');
    expect(openDay).toContain('const winStart = dayOpen;');
    expect(openDay).toMatch(/extractRunSegments\([a-zA-Z_.]+,\s*winStart,\s*dayEnd/);
    expect(openDay).toContain('start: winStart, end: dayClose');
    const runtime = bodyOf('private _renderRuntime');
    expect(runtime).toContain('closeOf(d) <= nowMs && d.coverage');
    expect(runtime).not.toContain("d.day < today.getTime()");
    // 0.7.16: the card no longer re-derives the engine's rule here - both
    // "which rows are in force" and "what would it write" come from the ONE
    // shared resolver, which has behavioural tests of its own
    // (tests/schedule-in-force.test.ts). Wiring only, pinned.
    const inUse = bodyOf('private _holidayInUse');
    expect(inUse).toContain('return this._inForce(zone).holidayRows;');
    const inForce = bodyOf('private _inForce');
    expect(inForce).toContain('return scheduleInForce({');
    // ...from the schedule ENTITIES' live attributes, never a fetched week:
    // the collapsed card has no week loaded, and the fetch race showed one
    // frame of the wrong answer.
    expect(inForce).toContain('zoneHolidayScheduleId(this._prefix, slug, mode)]?.attributes');
    expect(inForce).toContain('zoneScheduleId(this._prefix, slug, mode)]?.attributes');
    expect(inUse).not.toContain('currentBlockAt');
    // Under room control the number the card shows - and measures the rooms
    // against - is the TARGET, never the compensated command the thermostat got
    // (tests/room-card.test.ts covers the values; wiring pinned here).
    expect(bodyOf('protected render')).toContain('const s = this._summary(zone);');
    // A tap not yet reported shows only where the card writes the thermostat itself.
    expect(bodyOf('private _summary')).toContain('const s = shownSummary(climateSummary(this.hass!, zone.entity), rc);');
    expect(bodyOf('private _summary')).toContain('return rc?.enabled ? s : withPending(s, this._setPending, zone.entity, Date.now());');
    expect(bodyOf('protected render')).toContain('this._renderRooms(zone, s.setpoint)');
    expect(bodyOf('private _renderRooms')).toContain('deviationColor(Math.round(r.temp - setpoint), greenMax, amberMax)');
    // ...and +/- on a room-controlled zone never writes the thermostat.
    expect(bodyOf('private _nudge')).toContain("if (rc?.enabled) return rc.holds ? this._hold(");
    expect(bodyOf('private _nestNudge')).toContain("if (rc?.enabled) return rc.holds ? this._hold(");
    const setSource = bodyOf('private async _setHolidaySource');
    expect(setSource).toContain('!this._confirmLeaveCustom(zone, source)');
    const editor = readFileSync(new URL('../src/editor.ts', import.meta.url), 'utf8');
    expect(editor).toContain("this._emit({ units: v === 'C' || v === 'F' ? v : undefined } as Partial<MzcsCardConfig>);");
  });

  it('0.7.11 (reported on mobile): the off-peak chip sits on its own line, and the drawer badges the day actually in force', () => {
    const sched = bodyOf('private _renderSchedule');
    // The chips are their own row under the next-block line - the long
    // "Off-peak · Weekend rows" chip wrapped mid-chip on a phone.
    expect(sched).toContain('<span class="schedrow-main">');
    expect(sched).toContain('<span class="schedrow-next">');
    expect(sched).toContain('<span class="schedrow-chips">');
    expect(CARD_SRC).toContain('.schedrow-chips .opchip,');
    expect(CARD_SRC).toContain('white-space: nowrap;');
    // The drawer's "today" badge follows the holiday source while its rows run.
    const body = bodyOf('private _renderScheduleBody');
    // 0.7.13 (maintainer): every zone badges the holiday while off-peak is in
    // force, and the set badged is the one actually running.
    expect(body).toContain("const holToday = this._schedTarget === 'rows' && !!this._offPeakState()?.active && this._viewMode(zone) === this._liveMode(zone);");
    expect(body).toContain('holToday && this._holidayInUse(zone) ? holidayDayKey(holSrcNow, realTodayKey) : realTodayKey');
    expect(body).toContain("const todayBadge = holToday ? 'today · holiday' : 'today';");
    // ...and the chip names a source for every zone, Weekday rows included
    // (0.7.13) - but 0.7.16 makes it name the rows ACTUALLY IN FORCE, so a
    // zone whose non-default twin has no current block is not labelled with a
    // source the engine is not reading.
    expect(sched).toContain('offPeak.active && holSource');
    expect(sched).toContain('`Off-peak · ${holLive || !holidayRowsInUse(holSource) ? holSource : HOLIDAY_DEFAULT}`');
    expect(body).not.toMatch(/const isToday = days\.includes\(todayKey\)/);
  });

  it('block names are bounded to 40 characters (they live inside the composed marker)', () => {
    expect(CARD_SRC).toContain('maxlength="40"');
    expect(CARD_SRC).toContain('.value.slice(0, 40)');
  });

  it('setConfig resets the Danger tab arming and the Objects tab key', () => {
    const sc = bodyOf('public setConfig');
    for (const line of ['this._tdAsk = false;', 'this._tdArmed = false;', "this._tdConfirm = '';", 'this._objectsLoadedFor = undefined;']) {
      expect(sc).toContain(line);
    }
  });

  it('the next-block line shows the block value itself - no off-peak preview arithmetic (0.7.12)', () => {
    const sched = bodyOf('private _renderSchedule');
    expect(sched).toContain('${nextTemp != null ? ` → ${nextTemp}°` : \'\'}');
    expect(sched).not.toContain('previewOffset');
    expect(sched).not.toContain('offPeak.offset');
  });
});

describe('backlog 52: granularity switch refuses rather than drops an edit made under the drafted grouping', () => {
  it('_switchGranularity checks edited sets against the STORED detection and refuses with a notice', () => {
    const src = readFileSync(resolve(__dirname, '../src/multizone-climate-scheduler-card.ts'), 'utf8');
    const body = src.slice(src.indexOf('private _switchGranularity('), src.indexOf('private async _saveSchedDrafts('));
    expect(body).toContain('this._activeDet(week).granularity !== storedDet.granularity && this._schedEdited.size > 0');
    expect(body).toContain('Save or discard your edits before switching how days are grouped.');
    // the refusal returns BEFORE the transition is computed
    expect(body.indexOf('Save or discard your edits')).toBeLessThan(body.indexOf('transitionSets('));
    // ...and only for a REAL change: a no-op edit must not dead-end the drawer (QA 2026-09-05)
    expect(body).toContain('const dirty = draftsChangeWeek(week, this._activeDet(week), this._schedDrafts, this._schedEdited);');
    expect(body.indexOf('const dirty = draftsChangeWeek(')).toBeLessThan(body.indexOf('Save or discard your edits'));
  });
});
