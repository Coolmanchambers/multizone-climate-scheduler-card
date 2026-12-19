import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';

// Contract v2 Schedule page wiring. The behaviour was driven through the DOM in
// the dev harness (375x812, both layouts); these pins stop the load-bearing
// lines being quietly changed. Second-class evidence, like card-hardening.
const CARD = readFileSync(new URL('../src/multizone-climate-scheduler-card.ts', import.meta.url), 'utf8');
const EDITOR = readFileSync(new URL('../src/editor.ts', import.meta.url), 'utf8');

const bodyOf = (method: string): string => {
  const start = CARD.indexOf(`${method}(`);
  if (start < 0) throw new Error(`${method} not found`);
  const next = CARD.indexOf('\n  private ', start + 1);
  return CARD.slice(start, next < 0 ? undefined : next);
};

describe('contract v2 Schedule page', () => {
  it('no UI path reads a season object: no season select, no season reminder, no season picker', () => {
    expect(CARD).not.toMatch(/season_select|season_mode/);
    expect(CARD).not.toContain('_activeSeasonKey');
    expect(CARD).not.toContain('_renderSeasonPicker');
    expect(CARD).not.toContain('_seasonReminder');
    expect(EDITOR).not.toMatch(/seasons|season_switch/);
  });

  it('what runs follows the LIVE mode; what is on screen follows the tab', () => {
    expect(bodyOf('private _liveMode')).toContain('return zoneModes(zone).find((m) => m === st) ?? null;');
    expect(bodyOf('private _inForce')).toContain('const mode = this._liveMode(zone);');
    expect(bodyOf('private _nextChange')).toContain('const mode = this._liveMode(zone);');
    expect(bodyOf('private _scheduleEntityId')).toContain('const mode = this._viewMode(zone);');
    expect(bodyOf('private _holidayEditable')).toContain('const mode = this._viewMode(zone);');
  });

  it('unsaved edits pin their tab against a live mode change', () => {
    const view = bodyOf('private _viewMode');
    // a finished round-dial autosave leaves an empty pending map: that is no pin
    expect(view).toContain('this._schedEdited.size > 0 || (this._nsPending?.schedId === loaded && this._nsPending.days.size > 0)');
    // the pin sits after an explicit pick and before the live-mode fallback
    expect(view.indexOf('picked && modes.includes(picked)')).toBeLessThan(view.indexOf('const loaded'));
    expect(view.indexOf('const loaded')).toBeLessThan(view.indexOf('return this._liveMode(zone) ?? modes[0] ?? null;'));
  });

  it('the next-block line uses live holiday rows only on the live tab', () => {
    const row = bodyOf('private _renderSchedule');
    expect(row).toContain('const holLive = !editingHoliday && this._holidayInUse(zone);');
    expect(row).toContain('const holInUse = viewIsLive && holLive;');
    // the off-peak chip is live status, whatever tab is on screen
    expect(row).toContain('? `Off-peak · ${holLive || !holidayRowsInUse(holSource)');
    expect(bodyOf('private _renderScheduleBody')).toContain('this._viewMode(zone) === this._liveMode(zone)');
  });

  it('a tab switch is refused while edits would be lost', () => {
    const tabs = bodyOf('private _renderModeTabs');
    expect(tabs).toContain("this._schedNotice = 'Save or discard your edits before switching mode.';");
    expect(tabs).toContain('this._nsClose();');
  });

  it('a modes: [] zone shows the no-schedule state in both layouts', () => {
    expect(bodyOf('private _renderNestSchedule')).toContain('zoneModes(zone).length === 0');
    expect(bodyOf('private _renderSchedulePanel')).toContain('zoneModes(zone).length === 0');
    expect(bodyOf('private _renderSchedule')).toContain('if (zoneModes(zone).length === 0)');
  });
});
