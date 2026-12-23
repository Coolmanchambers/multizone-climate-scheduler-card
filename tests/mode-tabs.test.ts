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
    expect(bodyOf('private _scheduleEntityId')).toContain('const mode = this._viewMode(zone);');
    expect(bodyOf('private _holidayEditable')).toContain('const mode = this._viewMode(zone);');
  });

  it('unsaved edits pin their tab against a live mode change', () => {
    const view = bodyOf('private _viewMode');
    // a finished round-dial autosave leaves an empty pending map: that is no pin
    expect(view).toContain('(this._nsPending?.schedId === loaded && this._nsPending.days.size > 0)');
    // the pin sits after an explicit pick and before the live-mode fallback
    expect(view.indexOf('picked && modes.includes(picked)')).toBeLessThan(view.indexOf('const loaded'));
    expect(view.indexOf('const loaded')).toBeLessThan(view.indexOf('return this._liveMode(zone) ?? modes[0] ?? null;'));
  });

  it('the next-block line uses live holiday rows only on the live tab', () => {
    const row = bodyOf('private _renderNextLine');
    expect(row).toContain('const week = !editingHoliday && viewIsLive && this._holidayInUse(zone) ? this._holidayWeek : this._schedWeek;');
    expect(row).toContain('const viewIsLive = !!viewMode && viewMode === this._liveMode(zone);');
    // the off-peak chip is live status, whatever tab is on screen
    expect(bodyOf('private _renderOffPeakChip')).toContain('const holLive = this._holidayInUse(zone);');
  });

  it('a tab switch saves a waiting edit on the rows it was made on first', () => {
    const tabs = bodyOf('private _renderModeTabs');
    expect(tabs.indexOf('this._nsClose();')).toBeLessThan(tabs.indexOf('this._modeTab = new Map(this._modeTab).set(slug, m);'));
  });

  it('a modes: [] zone shows the no-schedule state', () => {
    expect(bodyOf('private _renderNestSchedule')).toContain('zoneModes(zone).length === 0');
  });
});
