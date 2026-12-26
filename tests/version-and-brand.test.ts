import { describe, it, expect, beforeAll } from 'vitest';
import { readFileSync } from 'node:fs';
import { CARD_VERSION } from '../src/const';

const read = (p: string) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');

describe('one version everywhere', () => {
  it('package.json, the lockfile and the card agree', () => {
    const lock = JSON.parse(read('package-lock.json'));
    expect([JSON.parse(read('package.json')).version, lock.version, lock.packages[''].version]).toEqual([CARD_VERSION, CARD_VERSION, CARD_VERSION]);
  });

  it('a release stops when its tag is another version, before anything is published', () => {
    const yml = read('.github/workflows/release.yml');
    const check = yml.indexOf('test "$GITHUB_REF_NAME" = "v$(node -p "require(\'./package.json\').version")"');
    expect(check).toBeGreaterThan(-1);
    expect(check).toBeLessThan(yml.indexOf('softprops/action-gh-release'));
  });
});

describe('brand-neutral words', () => {
  let Card: any;
  beforeAll(async () => {
    (globalThis as any).__MZCS_DEV__ = false;
    (globalThis as any).window ??= globalThis;
    Card = ((await import('../src/multizone-climate-scheduler-card')) as any).MzcsCard;
  });
  const notes = (platform: string) => {
    const el = new Card();
    el.requestUpdate = () => {};
    el.setConfig({ type: 'x', zones: [{ entity: 'climate.up', name: 'Upstairs', room_sensors: ['sensor.a'] }] });
    el.hass = { states: { 'climate.up': { state: 'heat', attributes: {} } }, entities: { 'climate.up': { platform } }, callService: async () => {} };
    return [el._nestCtx().roomNotes.join(), el._hasNest()];
  };
  it('only a Nest zone gets Nest wording', () => {
    expect(notes('nest')).toEqual(['Choose in Google Home', true]);
    expect(notes('ecobee')).toEqual(['', false]);
  });
});
