// Writes tests/fixtures/install-0717.json: the install v0.7.17's OWN code
// provisions for a typical home, with some rows then edited by hand. The
// upgrade test and the `#up=` harness start from it. Rerun only to change the
// starting install:
//   git archive v0.7.17 | tar x -C <folder>
//   npx tsx scripts/capture-install.ts <folder>
import { writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { FakeHa } from '../tests/fixtures/fake-ha';

type Any = any; // the old release's modules, loaded by path
const root = process.argv[2];
if (!root) throw new Error('usage: npx tsx scripts/capture-install.ts <folder with v0.7.17 unpacked>');
const old = (p: string): Promise<Any> => import(pathToFileURL(`${root}/src/${p}`).href);

export const card_config = {
  type: 'custom:multizone-climate-scheduler-card',
  prefix: 'climate',
  layout: 'classic',
  zones: [
    { entity: 'climate.zone_a', name: 'Upstairs', room_sensors: ['sensor.bedroom_1_temperature'] },
    { entity: 'climate.zone_b', name: 'Downstairs' },
    { entity: 'climate.zone_c', name: 'Studio' },
  ],
  seasons: [
    { key: 'summer', name: 'Summer', default_mode: 'cool' },
    { key: 'winter', name: 'Winter', default_mode: 'heat' },
  ],
  features: { off_peak_entity: 'binary_sensor.off_peak_today' },
  weather_entity: 'weather.home',
};

const { normalizeCardConfig, resolveUnits } = await old('types.ts');
const { provisionInputFromConfig, buildDesired, plan, actionable } = await old('lib/provisioning.ts');
const { defaultSchedules } = await old('lib/default-schedules.ts');
const { slugify } = await old('lib/naming.ts');
const { fetchExisting } = await old('registry-read.ts');
const { executePlan, execContextFor } = await old('provision-exec.ts');

const ha = new FakeHa(undefined, new Date(2026, 6, 15, 10, 0)); // a summer Wednesday, 10:00
for (const [i, z] of card_config.zones.entries())
  ha.set(z.entity, 'cool', {
    friendly_name: `${z.name} thermostat`,
    hvac_modes: ['off', 'heat', 'cool', 'heat_cool'],
    hvac_action: 'idle',
    current_temperature: 76 + i,
    temperature: 78,
    target_temp_low: null,
    target_temp_high: null,
    min_temp: 50,
    max_temp: 90,
    fan_modes: ['on', 'off'],
    fan_mode: 'off',
    preset_modes: ['none', 'eco'],
    preset_mode: 'none',
  });
ha.set('sensor.bedroom_1_temperature', '75', { friendly_name: 'Bedroom 1 temperature', unit_of_measurement: '°F' });
ha.set('binary_sensor.off_peak_today', 'off', { friendly_name: 'Off peak today' });
ha.set('weather.home', 'sunny', { friendly_name: 'Home', temperature: 95 });

// Exactly what v0.7.17's card does on Apply.
const cfg = normalizeCardConfig(card_config);
const input = provisionInputFromConfig(
  { ...cfg, units: resolveUnits(cfg) },
  defaultSchedules(cfg.zones.map((z: Any) => slugify(z.name)), cfg.seasons),
  slugify,
);
const read = () => fetchExisting(ha.hass(), input.prefix, input.zones.map((z: Any) => z.slug), input.seasons.map((s: Any) => String(s.key)));
const log: string[] = [];
const res = await executePlan(ha.hass(), plan(buildDesired(input), await read()), execContextFor(input, (l: string) => log.push(l)));
if (!res.ok) throw new Error(log.join('\n'));
const again = actionable(plan(buildDesired(input), await read()));
if (again.length) throw new Error(`v0.7.17 does not settle: ${JSON.stringify(again)}`);

// Rows edited by hand, as the old editor saved them.
type Row = [from: string, to: string, block: string, mode: string, cool?: number, heat?: number];
const rows = (...r: Row[]) =>
  r.map(([from, to, block, mode, cool, heat]) => ({
    from: `${from}:00`,
    to: `${to}:00`,
    data: { block, mode, ...(cool !== undefined ? { cool_temp: cool } : {}), ...(heat !== undefined ? { heat_temp: heat } : {}) },
  }));
const week = (weekday: Any, weekend: Any) => ({
  monday: weekday, tuesday: weekday, wednesday: weekday, thursday: weekday, friday: weekday, saturday: weekend, sunday: weekend,
});
const edit = async (id: string, days: Any) => {
  const h = ha.hass();
  const items = (await h.callWS!({ type: 'schedule/list' })) as Any[];
  const { id: schedule_id, ...item } = items.find((i) => i.id === id);
  await h.callWS!({ type: 'schedule/update', schedule_id, ...item, ...days });
};
await edit(
  'climate_upstairs_summer',
  week(
    rows(['00:00', '06:30', 'Sleep', 'cool', 75], ['06:30', '09:00', 'Wake', 'cool', 77], ['09:00', '16:15', 'Away', 'cool', 82], ['16:15', '24:00', 'Evening', 'cool', 76]),
    rows(['00:00', '08:00', 'Sleep', 'cool', 75], ['08:00', '24:00', 'Home', 'cool', 77]),
  ),
);
await edit(
  'climate_upstairs_winter',
  week(rows(['00:00', '06:00', 'Sleep', 'heat', undefined, 63], ['06:00', '24:00', 'Day', 'heat', undefined, 69]), rows(['00:00', '24:00', 'Day', 'heat', undefined, 70])),
);
// Upstairs keeps its own holiday rows; Downstairs follows its weekend rows.
const holiday = rows(['00:00', '10:00', 'Lie in', 'cool', 74], ['10:00', '24:00', 'Holiday', 'cool', 79]);
await edit('climate_upstairs_summer_holiday', week(holiday, holiday));
// Downstairs switches off by day, and its summer weekend runs heat_cool.
await edit(
  'climate_downstairs_summer',
  week(
    rows(['00:00', '09:00', 'Morning', 'cool', 76], ['09:00', '15:00', 'Out', 'off'], ['15:00', '24:00', 'Evening', 'cool', 77]),
    rows(['00:00', '24:00', 'Weekend', 'heat_cool', 78, 68]),
  ),
);
const h = ha.hass();
await h.callService('input_select', 'select_option', { entity_id: 'input_select.climate_upstairs_holiday_source', option: 'Custom' });
await h.callService('input_select', 'select_option', { entity_id: 'input_select.climate_downstairs_holiday_source', option: 'Weekend rows' });

const dump = ha.dump();
writeFileSync('tests/fixtures/install-0717.json', `${JSON.stringify({ made_by: 'v0.7.17 via scripts/capture-install.ts', card_config, ha: dump }, null, 1)}\n`);
console.log(log.join('\n'), `\ncreated ${res.created}, states ${Object.keys(dump.states).length}`);
