import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { defaultModeScheduleSet, defaultSchedules } from '../src/lib/default-schedules';
import { buildDesired, provisionInputFromConfig, plan, type ExistingObject } from '../src/lib/provisioning';
import { slugify, zoneIsSetUp } from '../src/lib/naming';

const CARD = readFileSync(new URL('../src/multizone-climate-scheduler-card.ts', import.meta.url), 'utf8');
const EDITOR = readFileSync(new URL('../src/editor.ts', import.meta.url), 'utf8');
const bodyOf = (src: string, sig: string) => {
  const from = src.indexOf(sig);
  expect(from, sig).toBeGreaterThanOrEqual(0);
  return src.slice(from, src.indexOf('\n  }\n', from));
};

describe('beta.8 part 3: a setup a new user can finish', () => {
  it('item 1: Celsius installs get Celsius starter temperatures; °F stays as before', () => {
    expect(defaultModeScheduleSet('heat', 'C').sets.all![0]).toMatchObject({ heat_temp: 20, cool_temp: null });
    expect(defaultModeScheduleSet('cool', 'C').sets.all![0]).toMatchObject({ cool_temp: 26, heat_temp: null });
    expect(defaultModeScheduleSet('heat_cool', 'C').sets.all![0]).toMatchObject({ heat_temp: 19, cool_temp: 29 });
    expect(defaultModeScheduleSet('heat_cool').sets.all![0]).toMatchObject({ heat_temp: 66, cool_temp: 84 });
    expect(defaultSchedules(['a'])).toEqual(defaultSchedules(['a'], 'F'));
    const input = bodyOf(CARD, 'private _provisionInput');
    expect(input).toContain('defaultSchedules(zones.map((z) => slugify(z.name)), resolveUnits(cfg))');
  });

  it('item 1: a new card takes Home Assistant\'s unit; a saved config without units stays °F', () => {
    expect(bodyOf(CARD, 'public static getStubConfig')).toContain("units: hassIsMetric(hass?.config?.unit_system?.temperature) ? 'C' : 'F'");
    // The metric hint sits before the not-yet-set-up return, so it shows before the first Apply.
    const zonesTab = bodyOf(CARD, 'private _renderZonesTab');
    expect(zonesTab.indexOf('this._metricHint()')).toBeLessThan(zonesTab.indexOf('zonesEmptyGuard('));
  });

  it('item 4: a zone with no thermostat never blanks the card and gets no objects', () => {
    expect(bodyOf(CARD, 'private _zone()')).toContain("zones.find((z) => z.entity?.startsWith('climate.'))");
    expect(bodyOf(CARD, 'private _provisionInput')).toContain("if (z.entity?.startsWith('climate.')) return true;");
    expect(bodyOf(CARD, 'protected render')).toContain('if (!this._zone()) {');
  });

  it('item 5: renaming a set-up zone replaces its objects, schedules included, so the editor asks first', () => {
    const cfg = (name: string) => ({ prefix: 'climate', zones: [{ entity: 'climate.a', name }] });
    const before = buildDesired(provisionInputFromConfig(cfg('Zone One'), defaultSchedules(['zone_one']), slugify));
    const existing: ExistingObject[] = before.map((d) => ({ id: d.id, kind: d.kind, spec: d.spec, managed: true }));
    const after = plan(buildDesired(provisionInputFromConfig(cfg('Hallway'), defaultSchedules(['hallway']), slugify)), existing);
    expect(after.delete.some((d) => d.kind === 'schedule' && d.id.includes('zone_one'))).toBe(true);
    expect(after.create.some((d) => d.kind === 'schedule' && d.id.includes('hallway'))).toBe(true);
    expect(EDITOR).toContain('!window.confirm(renameWarning(old))');
    // Picking a thermostat names a placeholder zone after it.
    expect(bodyOf(EDITOR, 'private _pickThermostat')).toContain("/^Zone \\d+$/.test(cur.name)");
  });

  it('item 6: one Set up button, and pre-Apply messages say where to go', () => {
    expect(CARD).toContain('Set up: preview and apply</button>');
    expect(CARD).not.toMatch(/once the card is provisioned|Run Apply in setup/);
  });

  it('item 7: the off-peak entity is a picker that takes calendars', () => {
    expect(EDITOR).toContain("{ entity: { domain: ['binary_sensor', 'input_boolean', 'switch', 'calendar'] } }");
  });

  it('card control asks first and says why the thermostat app schedule must be off', () => {
    expect(CARD).toContain('the app keeps one schedule per mode');
    expect((CARD.match(/!this\._confirmCardControl\(\)/g) ?? []).length).toBe(2);
  });

  it('Sol review 1: a set-up zone with no thermostat blocks the preview and Apply instead of planning its deletes', () => {
    const input = bodyOf(CARD, 'private _provisionInput');
    expect(input).toContain('if (!zoneIsSetUp(ids, this._prefix, slugify(z.name))) return false;');
    expect(input).toContain('if (forWrite)');
    expect((CARD.match(/this\._provisionInput\(true\)/g) ?? []).length).toBe(2);
    expect(bodyOf(CARD, 'private async _runDryRun')).toContain('this._provisionInput(true)');
  });

  it('Sol review 2: a zone counts as set up from any of its objects, not only its switch', () => {
    expect(zoneIsSetUp(['schedule.climate_hall_heat'], 'climate', 'hall')).toBe(true);
    expect(zoneIsSetUp(['schedule.climate_hall_cool_holiday'], 'climate', 'hall')).toBe(true);
    expect(zoneIsSetUp(['input_text.climate_hall_applied_block'], 'climate', 'hall')).toBe(true);
    expect(zoneIsSetUp(['input_boolean.climate_hall_enabled'], 'climate', 'hall')).toBe(true);
    expect(zoneIsSetUp(['schedule.climate_hallway_heat'], 'climate', 'hall')).toBe(false);
    expect(zoneIsSetUp(['schedule.climate__heat'], 'climate', '')).toBe(false);
  });

  it('Sol review 3: a thermostat name that slugs to nothing is not used as the zone name', () => {
    expect(bodyOf(EDITOR, 'private _pickThermostat')).toContain('const free = !!slugify(name) &&');
  });
});
