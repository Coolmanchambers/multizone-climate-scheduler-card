import '../src/multizone-climate-scheduler-card';
import { MockHass } from './mock-hass';
import { FakeHa, type HaDump } from '../tests/fixtures/fake-ha';
import install0717 from '../tests/fixtures/install-0717.json';
import type { MzcsCardConfig } from '../src/types';

// ha-card doesn't exist outside HA; give it a minimal look so the harness renders.
if (!customElements.get('ha-card')) {
  customElements.define(
    'ha-card',
    class extends HTMLElement {
      connectedCallback() {
        this.style.display = 'block';
        this.style.background = '#1c262e';
        this.style.borderRadius = '14px';
      }
    },
  );
}

const config: MzcsCardConfig = {
  type: 'custom:multizone-climate-scheduler-card',
  prefix: 'climate',
  zones: [
    { entity: 'climate.downstairs_thermostat', name: 'Downstairs' },
    {
      entity: 'climate.upstairs_thermostat',
      name: 'Upstairs',
      room_sensors: [
        // Item 36: the full age range - "now", minutes, tens of minutes, amber
        // hours, and a device dead for a day.
        { entity: 'sensor.bedroom_3_temperature', name: 'Bedroom 3', last_seen: 'sensor.bedroom_3_last_seen' },
        { entity: 'sensor.bedroom_1_temperature', name: 'Bedroom 1', last_seen: 'sensor.bedroom_1_last_seen' },
        { entity: 'sensor.bedroom_2_temperature', last_seen: 'sensor.bedroom_2_last_seen' },
        { entity: 'sensor.landing_temperature', last_seen: 'sensor.landing_last_seen' },
        { entity: 'sensor.dead_sensor_temperature', last_seen: 'sensor.dead_sensor_last_seen' },
      ],
    },
    // Item 66: a power zone, so the Runtime row's running readout and the
    // stale-feed chip are drivable in the harness. Contract v2: it has
    // `modes: []`, the "no schedule for this zone" state.
    { entity: 'climate.studio_mini_split', name: 'Studio', power_entity: 'sensor.studio_power', modes: [] },
  ],
  // Item 7: off-peak comfort, fixtured ON so the chip, the adjusted next-block
  // line and the pause-for-today flow are drivable in the harness.
  // Room control ON so picking a room and the +/- hold are drivable.
  features: { off_peak_entity: 'binary_sensor.off_peak_today', steering: true },
};


const hass = new MockHass();
// Item 36 companions, seeded relative to the real clock so the harness shows
// stable ages: fresh (3m), ageing (2h), and a device dead for a day whose temp
// entity still holds a value - the exact blind spot the feature closes.
const seenAgo = (ms: number) => new Date(Date.now() - ms).toISOString();
for (const [id, ms] of [
  ['sensor.bedroom_3_last_seen', 30 * 1000],
  ['sensor.bedroom_1_last_seen', 3 * 60_000],
  ['sensor.bedroom_2_last_seen', 20 * 60_000],
  ['sensor.landing_last_seen', 2 * 3_600_000],
  ['sensor.dead_sensor_last_seen', 26 * 3_600_000],
] as const) {
  hass.set(id, {
    state: seenAgo(ms),
    attributes: { device_class: 'timestamp', friendly_name: id },
  });
}
// Room-control fixtures: Upstairs as a post-Apply install leaves it, on a
// Summer cool block with Bedroom 3 selected and the automation compensating.
hass.set('input_boolean.climate_upstairs_enabled', {
  state: 'on',
  attributes: { friendly_name: 'Climate Upstairs enabled' },
});
hass.set('input_text.climate_upstairs_room_state', {
  state: JSON.stringify({ k: 'cool|78|0', b: -2, c: [76], ok: 1, x: '' }),
  attributes: { friendly_name: 'Climate Upstairs room state' },
});
hass.set('input_text.climate_upstairs_room_hold', { state: '', attributes: { friendly_name: 'Climate Upstairs room hold' } });
hass.set('climate.upstairs_thermostat', { attributes: { temperature: 76 } });
hass.set('input_select.climate_upstairs_target_room', {
  state: 'Bedroom 3',
  attributes: {
    friendly_name: 'Climate Upstairs target room',
    options: ['Thermostat', 'Bedroom 3', 'Bedroom 1', 'sensor.bedroom_2_temperature', 'sensor.landing_temperature', 'sensor.dead_sensor_temperature'],
  },
});
hass.set('input_number.climate_steer_max_offset', { state: '5', attributes: { friendly_name: 'Room control max correction' } });
// Item 8 stage 4: the upstairs sensor schedule (daypart editor + pilot), empty
// until saved from the Zones tab.
hass.set('schedule.climate_upstairs_sensor_schedule', {
  state: 'off',
  attributes: { friendly_name: 'Climate Upstairs sensor schedule' },
});
hass.extraSchedules.set('climate_upstairs_sensor_schedule', {
  id: 'climate_upstairs_sensor_schedule',
  name: 'Climate Upstairs sensor schedule',
});
// Item 7 fixtures: an off-peak day in progress, offset helper at 2, not paused.
hass.set('binary_sensor.off_peak_today', {
  state: 'on',
  attributes: { friendly_name: 'Off Peak Today' },
});
hass.set('input_number.climate_off_peak_offset', {
  state: '2',
  attributes: { friendly_name: 'Climate off peak offset', min: 0, max: 10, step: 1 },
});
hass.set('input_text.climate_off_peak_paused_on', {
  state: '',
  attributes: { friendly_name: 'Climate off peak paused on' },
});
// Item 63 fixtures: a per-zone holiday-source select (Upstairs on Weekend
// rows, the others on the default) and the Upstairs Summer holiday schedule
// as a post-Apply install leaves it - the seed copy, out of sync with the
// Weekend rows until the card's drift check runs.
for (const [slug, source] of [
  ['downstairs', 'Weekday rows'],
  ['upstairs', 'Weekend rows'],
  ['studio', 'Weekday rows'],
] as const) {
  hass.set(`input_select.climate_${slug}_holiday_source`, {
    state: source,
    attributes: {
      friendly_name: `Climate ${slug} holiday source`,
      options: ['Weekday rows', 'Weekend rows', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday', 'Custom'],
    },
  });
}
// Contract v2 fixtures: an upgraded install after the beta.7 Apply. The season
// select and season schedules are gone; Upstairs and Downstairs each have one
// schedule per mode (seeded from the old Summer/Winter weeks) plus holiday
// twins. Upstairs runs Cool, Downstairs runs Heat Cool.
for (const id of ['input_select.climate_season', 'schedule.climate_upstairs_summer']) delete hass.states[id];
type Row = { from: string; to: string; data: Record<string, unknown> };
const summerRows = (day: 'monday' | 'saturday') => hass.scheduleFixture[day] as Row[];
const HEAT: Record<string, number> = { Sleep: 66, Wake: 69, Away: 62, 'Pre-cool': 68, 'On-peak': 68, Evening: 69 };
const asMode = (rows: Row[], m: 'heat' | 'cool' | 'heat_cool'): Row[] =>
  rows.map((r) => {
    const cool = r.data.cool_temp as number;
    const heat = HEAT[String(r.data.block)] ?? 66;
    const data = m === 'cool' ? { block: r.data.block, mode: m, cool_temp: cool } : m === 'heat' ? { block: r.data.block, mode: m, heat_temp: heat } : { block: r.data.block, mode: m, cool_temp: cool + 2, heat_temp: heat };
    return { from: r.from, to: r.to, data };
  });
const LABEL = { heat: 'Heat', cool: 'Cool', heat_cool: 'Heat Cool' } as const;
for (const zone of ['upstairs', 'downstairs'] as const) {
  for (const m of ['heat', 'cool', 'heat_cool'] as const) {
    const wd = asMode(summerRows('monday'), m);
    const we = asMode(summerRows('saturday'), m);
    for (const twin of ['', '_holiday']) {
      const id = `climate_${zone}_${m}${twin}`;
      const name = `Climate ${zone.charAt(0).toUpperCase() + zone.slice(1)} ${LABEL[m]}${twin ? ' holiday' : ''}`;
      hass.set(`schedule.${id}`, { state: 'on', attributes: { friendly_name: name } });
      hass.extraSchedules.set(id, { id, name, monday: wd, tuesday: wd, wednesday: wd, thursday: wd, friday: wd, saturday: we, sunday: we });
    }
  }
}
hass.set('climate.downstairs_thermostat', {
  state: 'heat_cool',
  attributes: { temperature: null, target_temp_low: 69, target_temp_high: 78 },
});
// Item 66 fixtures: the Studio running sensor ON via the temperature branch
// (power at standby, room past setpoint, trend falling), with a power feed
// that last reported two hours ago.
hass.set('sensor.studio_power', {
  state: '30',
  attributes: { unit_of_measurement: 'W', friendly_name: 'Studio power', device_class: 'power' },
  last_reported: seenAgo(2 * 3_600_000),
});
hass.set('climate.studio_mini_split', { attributes: { current_temperature: 82, temperature: 80 } });
hass.set('binary_sensor.climate_studio_running', { state: 'on', attributes: { friendly_name: 'Climate Studio running' } });
hass.set('sensor.climate_studio_runtime_today', { state: '2.5', attributes: { friendly_name: 'Climate Studio runtime today' } });
// Engine v2 fixtures: a learned upstairs model (30 nights, half-hour band), the
// expectation its template predicts for today, and the outdoor mean the chip
// checks for its "no weather" state. Studio has no model yet (chip: learning).
hass.set('sensor.climate_outdoor_daily_mean', { state: '88.2', attributes: { friendly_name: 'Climate outdoor daily mean', unit_of_measurement: '°F' } });
hass.set('input_text.climate_upstairs_runtime_model', {
  state: '{"v":1,"w":14.2,"st":16.8,"sy":108.5,"stt":22.4,"sty":133.9,"n":30,"sc":0.52,"ch":0.4,"cl":0,"d":"2026-09-25","y":7.9,"e":7.6,"z":0.6,"a":""}',
  attributes: { friendly_name: 'Climate Upstairs runtime model', max: 255 },
});
hass.set('sensor.climate_upstairs_runtime_expected', { state: '7.4', attributes: { friendly_name: 'Climate Upstairs expected runtime', unit_of_measurement: 'h' } });
hass.set('sensor.climate_studio_room_temp', { state: '82', attributes: { friendly_name: 'Climate Studio room temp', unit_of_measurement: '°F' } });
hass.set('sensor.climate_studio_room_trend', { state: '-1', attributes: { friendly_name: 'Climate Studio room trend' } });
for (const [id, v] of [
  ['input_number.climate_run_power_w', '100'],
  ['input_number.climate_run_delta_deg', '1'],
  ['input_number.climate_run_trend_rate', '0.5'],
] as const) {
  hass.set(id, { state: v, attributes: { friendly_name: id } });
}
(window as unknown as { mockHass: MockHass }).mockHass = hass;
const card = document.createElement('multizone-climate-scheduler-card') as HTMLElement & {
  hass: import('../src/ha-types').HassLike;
  setConfig(c: MzcsCardConfig): void;
};
// New-user walk-through (beta.8): `#new=<F|C>-<step>` starts from the stub config a new card
// gets, under a prefix nothing exists for. Steps: empty | nostat | named | preview | schedule,
// then, after a real Apply through the card's buttons: applied | edited | control.
const fresh = new URLSearchParams(location.hash.slice(1)).get('new');
const [freshUnits, freshStep] = (fresh ?? '').split('-');
// Upgrade walk-through (0.8.0): `#up=<step>` starts from the install v0.7.17 itself provisioned.
// Steps: before | preview | off (preview inside an old `off` row), then, after Apply through the card's buttons: applied | second | schedule | zones | objects.
const up = new URLSearchParams(location.hash.slice(1)).get('up');
if (up) {
  card.setConfig(install0717.card_config as unknown as MzcsCardConfig);
} else if (fresh) {
  const units = freshUnits === 'C' ? 'C' : 'F';
  const zones =
    freshStep === 'empty' ? [] : freshStep === 'nostat' ? [{ entity: '', name: 'Zone 1' }] : [{ entity: 'climate.upstairs_thermostat', name: 'Upstairs' }];
  card.setConfig({ type: 'custom:multizone-climate-scheduler-card', prefix: 'newhome', units, zones } as unknown as MzcsCardConfig);
} else card.setConfig(config);
if (up) {
  const at = new Date();
  const ha = new FakeHa(install0717.ha as unknown as HaDump, at);
  if (up === 'off') {
    // Downstairs sits in its old `off` row, as v0.7.17's engine leaves it.
    const row = 'Summer|Siesta|off|None|None';
    ha.set('climate.zone_b', 'off');
    ha.set('input_boolean.climate_downstairs_enabled', 'on');
    ha.set('input_text.climate_downstairs_applied_block', row);
  }
  card.hass = ha.hass();
  ha.onChange(() => (card.hass = ha.hass()));
} else {
  card.hass = hass.snapshot();
  hass.onChange(() => {
    card.hass = hass.snapshot();
  });
}
document.getElementById('mount')!.appendChild(card);

// Shot mode (docs screenshots): `#shot=<view>` hides the harness chrome and
// pre-opens one panel so a headless capture gets a clean, real render.
// Views: main (home tiles) | zone | controls (mode sheet) | eco | fan | schedule | bubble | sensors | runtime | day | runtime30 | setup | tab-<setup tab> | preview
const shot = new URLSearchParams(location.hash.slice(1)).get('shot');
if (shot) {
  document.querySelectorAll('h1, .controls, pre').forEach((el) => el.remove());
  document.body.style.padding = '16px 8px';
  // Match a real dashboard column; the harness default (400px) truncates the
  // hero summary line that a live card shows in full.
  const main = document.querySelector('main') as HTMLElement | null;
  if (main) main.style.maxWidth = '500px';
  // The fixtures already carry neutral room names; only the deliberately-dead
  // fixture sensor is relabelled, so docs screenshots read as a normal home.
  hass.set('sensor.dead_sensor_temperature', {
    attributes: { friendly_name: 'Spare Sensor Temperature' },
  });
  // A realistic post-Apply install, so the Setup/Manage screenshot shows the
  // per-zone kill switches (all OFF, exactly as a fresh Apply leaves them)
  // and the full tuning set rather than the sparse fixture subset.
  for (const slug of ['downstairs', 'upstairs', 'studio']) {
    hass.set(`input_boolean.climate_${slug}_enabled`, {
      state: 'off',
      attributes: { friendly_name: `Climate ${slug} enabled` },
    });
    hass.set(`input_text.climate_${slug}_applied_block`, { state: '' });
  }
  for (const [cls, value] of [
    ['runtime_alert_margin', '35'],
    ['runtime_learn_days', '30'],
  ] as const) {
    hass.set(`input_number.climate_${cls}`, { state: value });
  }
  const c = card as unknown as Record<string, unknown>;
  const openPanel = () => {
    // Upstairs is the fully-fixtured zone (schedule + runtime + room sensors).
    c._zoneIndex = 1;
    const nest = (patch: Record<string, unknown>) => (c._nest = { ...(c._nest as object), view: 'zone', ...patch });
    if (shot === 'zone') nest({});
    if (shot === 'controls') nest({ sheet: 'mode' });
    if (shot === 'schedule') nest({ page: 'schedule' });
    if (shot === 'runtime' || shot === 'runtime30') nest({ page: 'history' });
    if (shot === 'runtime30') c._rtRange = 30;
    // Phone-pass states: one tap further in than the docs screenshots.
    const root = (card as unknown as { shadowRoot: ShadowRoot }).shadowRoot;
    if (shot === 'eco' || shot === 'fan') nest({ sheet: shot });
    if (shot === 'bubble' || shot === 'sensors') nest({ page: 'schedule' });
    if (shot === 'sensors') c._schedTab = 'sensors';
    if (shot === 'bubble') setTimeout(() => root.querySelector<HTMLButtonElement>('.ns .bub')?.click(), 300);
    if (shot === 'day') {
      nest({ page: 'history' });
      setTimeout(() => root.querySelectorAll<HTMLButtonElement>('.n-hrow')[1]?.click(), 300);
    }
    if (shot === 'setup') c._setupOpen = true;
    if (shot.startsWith('tab-')) {
      c._setupOpen = true;
      c._setupTab = shot.slice(4);
      if (shot === 'tab-objects') void (card as unknown as { _loadObjects(): Promise<void> })._loadObjects();
    }
    if (shot === 'preview') {
      c._setupOpen = true;
      c._setupTab = 'setup';
      void (card as unknown as { _runDryRun(): Promise<void> })._runDryRun();
    }
    (card as unknown as { requestUpdate(): void }).requestUpdate();
  };
  setTimeout(openPanel, 60);
  setTimeout(openPanel, 400);
}

if (fresh) {
  document.querySelectorAll('h1, .controls, pre').forEach((el) => el.remove());
  const c = card as unknown as Record<string, unknown> & { requestUpdate(): void; _openSetup(): void; _setSetupTab(t: string): void; _runDryRun(): Promise<void>; _closeSetup(): void };
  setTimeout(() => {
    if (freshStep === 'nostat' || freshStep === 'named') c._openSetup();
    if (freshStep === 'preview') {
      c._openSetup();
      c._setSetupTab('setup');
      void c._runDryRun();
    }
    if (freshStep === 'schedule') c._nest = { ...(c._nest as object), view: 'zone', page: 'schedule' };
    c.requestUpdate();
    if (['applied', 'edited', 'control'].includes(freshStep ?? '')) void afterApply(c);
  }, 300);
}

/** Apply through the real buttons, then the step's own screen. Its result is shown in a note under the card. */
async function afterApply(c: Record<string, unknown> & { requestUpdate(): void; _openSetup(): void; _setSetupTab(t: string): void; _runDryRun(): Promise<void>; _closeSetup(): void }) {
  const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
  const root = (card as unknown as { shadowRoot: ShadowRoot }).shadowRoot;
  const button = (text: string) => [...root.querySelectorAll('button')].find((b) => b.textContent!.trim().startsWith(text));
  const note = document.createElement('p');
  note.style.cssText = 'font-size:12px;color:#c8d4dc;white-space:pre-wrap;margin:10px 4px';
  document.querySelector('main')!.appendChild(note);
  c._openSetup();
  c._setSetupTab('setup');
  await c._runDryRun();
  await wait(300);
  button('Apply')!.click();
  await wait(200);
  button('Confirm: apply')!.click();
  for (let i = 0; i < 400 && !c._execResult; i++) await wait(250);
  const res = c._execResult as { ok: boolean; created: number } | undefined;
  note.textContent = `Apply: ${res?.ok ? 'ok' : 'FAILED'}, ${res?.created ?? 0} created.`;
  if (freshStep === 'applied') {
    c._setSetupTab('zones');
  } else if (freshStep === 'control') {
    c._setSetupTab('zones');
    await wait(300);
    let asked = '';
    window.confirm = (m?: string) => ((asked = String(m)), true);
    root.querySelector<HTMLButtonElement>('button[aria-label="Upstairs card control"]')!.click();
    await wait(500);
    note.textContent += `\nCard control On asked first:\n"${asked}"`;
  } else {
    c._closeSetup();
    c._nest = { ...(c._nest as object), view: 'zone', page: 'schedule' };
    c.requestUpdate();
    for (let i = 0; i < 40 && !c._schedWeek; i++) await wait(250);
    // The edit the bubble editor makes when a bubble's temperature is changed: Monday's first block, 2 degrees lower.
    const week = c._schedWeek as Record<string, Array<{ from: string; to: string; data: Record<string, unknown> }>>;
    const mon = week.monday!;
    const field = mon[0]!.data.cool_temp != null ? 'cool_temp' : 'heat_temp';
    const before = Number(mon[0]!.data[field]);
    const blocks = (await import('../src/lib/schedule-view')).rangesToDayBlocksWithGaps(mon as never);
    blocks[0] = { ...blocks[0]!, [field]: before - 2 };
    (c as unknown as { _nsEdit(d: string, b: unknown[], now: boolean): void })._nsEdit('monday', blocks, true);
    await wait(1500);
    const stored = (c._schedWeek as typeof week).monday![0]!.data[field];
    note.textContent += `\nEdited Monday ${mon[0]!.from.slice(0, 5)} ${field}: ${before} -> ${stored} (read back from the stored schedule).`;
  }
  c.requestUpdate();
}

if (up) {
  document.querySelectorAll('h1, .controls, pre').forEach((el) => el.remove());
  const c = card as unknown as Record<string, unknown> & { requestUpdate(): void; _openSetup(): void; _setSetupTab(t: string): void; _runDryRun(): Promise<void>; _closeSetup(): void };
  setTimeout(async () => {
    if (up === 'before') return;
    const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
    const button = (text: string) => [...(card as unknown as { shadowRoot: ShadowRoot }).shadowRoot.querySelectorAll('button')].find((b) => b.textContent!.trim().startsWith(text));
    c._openSetup();
    c._setSetupTab('setup');
    await c._runDryRun();
    if (up === 'preview' || up === 'off') return;
    await wait(100);
    button('Apply')!.click();
    await wait(100);
    button('Confirm: apply')!.click();
    while (c._execRunning || !c._execResult) await wait(50);
    if (up === 'second') await c._runDryRun();
    if (up === 'zones' || up === 'objects') c._setSetupTab(up);
    if (up === 'schedule') {
      c._closeSetup();
      c._nest = { ...(c._nest as object), view: 'zone', page: 'schedule' };
    }
    c.requestUpdate();
  }, 300);
}

// Harness controls
document.getElementById('btn-fan')?.addEventListener('click', () => {
  void hass.callService('timer', 'start', { entity_id: 'timer.climate_upstairs_fan' });
});
document.getElementById('btn-cool')?.addEventListener('click', () => {
  hass.set('climate.upstairs_thermostat', {
    attributes: { hvac_action: 'cooling' },
  });
});
document.getElementById('btn-dsoff')?.addEventListener('click', () => {
  hass.set('climate.downstairs_thermostat', { state: 'off' });
});
document.getElementById('btn-unavail')?.addEventListener('click', () => {
  hass.set('climate.downstairs_thermostat', { state: 'unavailable' });
});
const logEl = document.getElementById('svc-log');
setInterval(() => {
  if (logEl) logEl.textContent = hass.log
    .slice(-5)
    .map((l) => `${l.domain}.${l.service} ${JSON.stringify(l.data ?? {})}`)
    .join('\n');
}, 500);
