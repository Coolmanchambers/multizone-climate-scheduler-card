import { describe, it, expect } from 'vitest';
import { withModeSeeds, type SeedWeek } from '../src/lib/mode-migration';
import { buildDesired, provisionInputFromConfig, plan, type ExistingObject } from '../src/lib/provisioning';
import { normalizeCardConfig, type MzcsCardConfig } from '../src/types';
import { slugify } from '../src/lib/naming';
import { defaultSchedules } from '../src/lib/default-schedules';

// A v0.7.17 card config: two seasons, the classic layout and the retired display keys.
const V0717 = {
  type: 'custom:multizone-climate-scheduler-card',
  prefix: 'climate',
  layout: 'classic',
  display: { last_seen: 'ageing', ageing_minutes: 30 },
  zones: [
    { entity: 'climate.zone_a', name: 'Upstairs' },
    { entity: 'climate.zone_b', name: 'Downstairs' },
  ],
  seasons: [
    { key: 'summer', name: 'Summer' },
    { key: 'winter', name: 'Winter' },
  ],
} as unknown as MzcsCardConfig;

const day = (block: string, mode: 'cool' | 'heat_cool', cool: number, heat?: number) => [
  { from: '06:00:00', to: '24:00:00', data: { block, mode, cool_temp: cool, ...(heat ? { heat_temp: heat } : {}) } },
];
const week = (rows: ReturnType<typeof day>): SeedWeek =>
  Object.fromEntries(['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'].map((d) => [d, rows]));

const inputOf = (cfg: MzcsCardConfig) => {
  const c = normalizeCardConfig(cfg);
  return provisionInputFromConfig({ ...c, prefix: 'climate' }, defaultSchedules(c.zones.map((z) => slugify(z.name))), slugify);
};

describe('beta.8 upgrade from a v0.7.17 config with seasons', () => {
  it('the retired layout and display keys change nothing the card provisions', () => {
    const bare = { ...V0717 } as Record<string, unknown>;
    delete bare.layout;
    delete bare.display;
    expect(buildDesired(inputOf(V0717))).toEqual(buildDesired(inputOf(bare as unknown as MzcsCardConfig)));
  });

  it('the dry-run plans what beta.7 planned: mode schedules seeded from the seasons, season schedules deleted', () => {
    const input = inputOf(V0717);
    // The season schedules as v0.7.17 left them, managed by the card.
    const seasonIds = ['upstairs', 'downstairs'].flatMap((z) => ['summer', 'winter'].map((s) => `schedule.climate_${z}_${s}`));
    const existing: Array<ExistingObject & { week: SeedWeek }> = seasonIds.map((id) => ({
      id,
      kind: 'schedule',
      spec: { name: id },
      managed: true,
      week: id.endsWith('summer') ? week(day('Day', 'cool', 76)) : week(day('Day', 'heat_cool', 80, 68)),
    }));
    const seeded = withModeSeeds(input, existing);
    const p = plan(buildDesired(seeded), existing);
    for (const id of seasonIds) expect(p.delete.map((a) => a.id)).toContain(id);
    for (const z of ['upstairs', 'downstairs'])
      for (const m of ['heat', 'cool', 'heat_cool']) expect(p.create.map((a) => a.id)).toContain(`schedule.climate_${z}_${m}`);
    const cool = p.create.find((a) => a.id === 'schedule.climate_upstairs_cool')!;
    expect(JSON.stringify(cool.meta)).toContain('"cool_temp":76');
  });
});
