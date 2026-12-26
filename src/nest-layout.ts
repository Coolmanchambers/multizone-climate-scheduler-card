// `layout: nest` renderer: the classic round-dial look, opt-in. Reads state
// through the same adapter as the default layout and writes only through the
// existing climate / timer services. The engine is not touched.

import { html, css, nothing, svg, type TemplateResult } from 'lit';
import type { ZoneConfig } from './types';
import type { DailyRuntimeDay } from './lib/segments';
import type { HassLike } from './ha-types';
import {
  entityExists,
  fanTimerActive,
  hvacModes,
  ecoActive,
  setHvacMode,
  setEco,
  startFanTimer,
  type ClimateSummary,
} from './ha-adapter';
import { slugify, zoneEntityId } from './lib/naming';
import {
  tileModel,
  heroModel,
  dialAngle,
  dialRange,
  DIAL_A0,
  DIAL_A1,
  sensorRows,
  quietFor,
  historyRows,
  usageLabel,
  usingLine,
  modeSections,
  NEST_MODE_LABEL,
  ecoAvailable,
  fanKind,
  fanSpeeds,
  fanLabel,
  type SensorRow,
} from './lib/nest-view';

export interface NestRoom {
  key: string;
  name: string;
  temp: number | null;
  ageMs?: number;
  stale?: boolean;
}

export interface NestState {
  view: 'home' | 'zone';
  /** Heat-Cool: which target the chevrons move ('' = none picked yet) */
  sel: '' | 'low' | 'high';
  sheet: '' | 'mode' | 'eco' | 'fan';
  page: '' | 'schedule' | 'history';
  fanDur: number;
}

export interface NestCtx {
  hass: HassLike;
  zones: ZoneConfig[];
  zoneIndex: number;
  state: NestState;
  /** entity id of the room sensor a zone is using ('' = the thermostat) */
  using: (zone: ZoneConfig) => string;
  /** the zone's numbers as shown: the target, not the command, under room control */
  summary: (zone: ZoneConfig) => ClimateSummary;
  /** pick a room ('' = the thermostat); absent = the list is display-only */
  pick?: (key: string) => void;
  canPick: Set<string>;
  roomNotes: string[];
  /** the off-peak chip (status plus "treat today as normal" / undo), or nothing */
  offPeak: (zone: ZoneConfig) => unknown;
  rooms: (zone: ZoneConfig) => NestRoom[];
  ecoOn: (zone: ZoneConfig) => boolean;
  set: (patch: Partial<NestState>) => void;
  selectZone: (i: number) => void;
  openSetup: () => void;
  nudge: (delta: number) => void;
  /** send a command; a failure shows as `error` */
  run: (command: Promise<unknown>) => Promise<void>;
  error?: string;
  prefix: string;
  /** thermostat preset the Eco button toggles; null = Eco disabled in config */
  ecoPreset: string | null;
  fanDurations: number[];
  /** the bubble schedule, drawn inside the Schedule page */
  renderSchedule: (zone: ZoneConfig) => unknown;
  /** runtime days from the recorder (the card loads them); undefined while loading */
  history: (zone: ZoneConfig) => { rows: DailyRuntimeDay[]; error?: string } | undefined;
  hasHistory: (zone: ZoneConfig) => boolean;
  /** today's verdict and the 10 / 30-day switch */
  historyHead: (zone: ZoneConfig) => unknown;
  /** the 30-day statistics view when picked, else null */
  history30: (zone: ZoneConfig) => unknown;
  isDayOpen: (day: number) => boolean;
  toggleDay: (zone: ZoneConfig, day: number) => void;
  renderDayDetail: (day: number) => unknown;
}

const FAN_DEFAULT_DURATIONS = [15, 30, 45, 60, 120, 240, 480, 720];

function fanTimerId(ctx: NestCtx, zone: ZoneConfig): string {
  return zoneEntityId('fan_timer', ctx.prefix, slugify(zone.name));
}

/** Minutes left on the zone's fan timer, from finishes_at or the remaining attribute. */
function fanMinutesLeft(ctx: NestCtx, zone: ZoneConfig): number {
  const id = fanTimerId(ctx, zone);
  if (!fanTimerActive(ctx.hass, id)) return 0;
  const a = ctx.hass.states[id]?.attributes ?? {};
  const fin = typeof a.finishes_at === 'string' ? Date.parse(a.finishes_at) : NaN;
  if (Number.isFinite(fin)) return Math.max(1, Math.ceil((fin - Date.now()) / 60_000));
  const m = typeof a.remaining === 'string' ? /^(\d+):(\d+):(\d+)/.exec(a.remaining) : null;
  return m ? Math.max(1, Math.ceil((+m[1]! * 3600 + +m[2]! * 60 + +m[3]!) / 60)) : 1;
}

const CX = 160;
const CY = 160;
const pt = (a: number, r: number): [number, number] => {
  const x = (a * Math.PI) / 180;
  return [+(CX + r * Math.sin(x)).toFixed(1), +(CY - r * Math.cos(x)).toFixed(1)];
};
const tick = (a: number, r0: number, r1: number, w: number, c: string) => {
  const p = pt(a, r0);
  const q = pt(a, r1);
  return svg`<line x1=${p[0]} y1=${p[1]} x2=${q[0]} y2=${q[1]} stroke=${c} stroke-width=${w}></line>`;
};
const sector = (a0: number, a1: number, r0: number, r1: number) => {
  const a = pt(a0, r1);
  const b = pt(a1, r1);
  const c = pt(a1, r0);
  const d = pt(a0, r0);
  return `M${a} A${r1} ${r1} 0 0 1 ${b} L${c} A${r0} ${r0} 0 0 0 ${d}Z`;
};

function dial(ctx: NestCtx, zone: ZoneConfig, s: ClimateSummary, ecoOn: boolean, rows: SensorRow[]): TemplateResult {
  const attrs = ctx.hass.states[zone.entity]?.attributes;
  const { lo, hi } = dialRange(attrs, s.inside, s.setpoint ?? s.targetLow);
  const hero = heroModel(s, ecoOn);
  const noTarget = hero.numbers.length === 0;
  const range = s.setpoint == null && s.targetLow != null && s.targetHigh != null;
  const usingRow = rows.find((r) => r.inUse);
  const cur = usingRow?.temp ?? s.inside;
  const ticks: TemplateResult[] = [];
  for (let a = DIAL_A0; a <= DIAL_A1 + 0.01; a += 2.25) ticks.push(tick(a, 120, 150, 1.3, '#ffffff55'));
  const targets = noTarget ? [] : hero.numbers;
  const chevOff = noTarget || (range && !ctx.state.sel);
  const dn = pt(201.5, 135);
  const up = pt(158.5, 135);
  const lbl = cur != null ? pt(dialAngle(cur, lo, hi) + (dialAngle(cur, lo, hi) > 0 ? -9 : 9), 102) : null;
  const dis = chevOff ? 'chev dis' : 'chev';
  const pair = hero.numbers.length === 2;
  return html`
    <div class="n-dialwrap">
      <svg viewBox="0 0 320 320" role="img" aria-label="Thermostat dial">
        ${ticks}
        ${cur != null && !noTarget ? tick(dialAngle(cur, lo, hi), 120, 150, 4, '#ffffff99') : nothing}
        ${lbl && !noTarget
          ? svg`<text x=${lbl[0]} y=${lbl[1]} fill="#fff" opacity=".8" font-size="15" text-anchor="middle" dominant-baseline="middle">${Math.round(cur!)}</text>`
          : nothing}
        ${targets.map((t) => tick(dialAngle(t, lo, hi), 112, 154, 6, '#fff'))}
        <path class=${dis} d=${sector(181, 222, 116, 154)} @click=${() => !chevOff && ctx.nudge(-1)}></path>
        <path class=${dis} d=${sector(138, 179, 116, 154)} @click=${() => !chevOff && ctx.nudge(1)}></path>
        <path d="M${dn[0] - 9} ${dn[1] - 4}l9 8 9-8" stroke="#fff" stroke-width="2.4" fill="none" opacity=${chevOff ? 0.35 : 1} pointer-events="none"></path>
        <path d="M${up[0] - 9} ${up[1] + 4}l9-8 9 8" stroke="#fff" stroke-width="2.4" fill="none" opacity=${chevOff ? 0.35 : 1} pointer-events="none"></path>
      </svg>
      <div class="n-center">
        <div class="n-cap">${hero.caption}</div>
        ${hero.word
          ? html`<div class="n-big word ${ecoOn ? 'eco' : ''}">${hero.word}</div>`
          : pair
            ? html`<div class="n-big pair">
                <button class=${ctx.state.sel === 'low' ? 'on' : ''} aria-label="Heat target" @click=${() => ctx.set({ sel: ctx.state.sel === 'low' ? '' : 'low' })}>${hero.numbers[0]}</button>·<button class=${ctx.state.sel === 'high' ? 'on' : ''} aria-label="Cool target" @click=${() => ctx.set({ sel: ctx.state.sel === 'high' ? '' : 'high' })}>${hero.numbers[1]}</button>
              </div>`
            : html`<div class="n-big">${hero.numbers[0] ?? '–'}</div>`}
        <div class="n-hint">${pair ? (ctx.state.sel === 'low' ? 'HEAT SELECTED' : ctx.state.sel === 'high' ? 'COOL SELECTED' : 'TAP TO SELECT') : ''}</div>
      </div>
    </div>
  `;
}

function homeView(ctx: NestCtx): TemplateResult {
  return html`
    <div class="n-screen n-home">
      <div class="n-top"><span></span><button class="n-icon" aria-label="Setup" @click=${ctx.openSetup}>⚙</button></div>
      <div class="n-tiles">
        ${ctx.zones.map((z, i) => {
          const s = ctx.summary(z);
          const inUse = sensorRows({ name: z.name, temp: s.inside }, ctx.rooms(z), ctx.using(z)).find((r) => r.inUse);
          const t = tileModel(s, ctx.ecoOn(z), inUse?.temp ?? s.inside);
          return html`<button class="n-tile" @click=${() => { ctx.selectZone(i); ctx.set({ view: 'zone', sel: '', page: '', sheet: '' }); }}>
            <span class="n-c ${t.kind} ${t.active}"><span class="n-now">${t.now}</span><span class="n-set">${t.set}</span></span>
            <span class="n-name">${z.name}${t.active ? html`<i class="n-act ${t.active}">${t.active === 'heat' ? 'Heating' : 'Cooling'}</i>` : nothing}</span>
          </button>`;
        })}
      </div>
    </div>
  `;
}

function zoneView(ctx: NestCtx): TemplateResult {
  const zone = ctx.zones[ctx.zoneIndex]!;
  const s = ctx.summary(zone);
  const eco = ctx.ecoOn(zone);
  const thermoName = zone.name;
  const rows = sensorRows(
    { name: thermoName, temp: s.inside },
    ctx.rooms(zone),
    ctx.using(zone),
  );
  const using = usingLine(rows);
  const tint = s.action === 'heating' ? 'heat' : s.action === 'cooling' ? 'cool' : '';
  return html`
    <div class="n-screen n-zone ${tint}">
      <div class="n-zhead">
        <button class="n-icon" aria-label="Back" @click=${() => ctx.set({ view: 'home', sel: '', page: '', sheet: '' })}>‹</button>
        <h1>${zone.name}</h1>
        <button class="n-icon" aria-label="Setup" @click=${ctx.openSetup}>⚙</button>
      </div>
      ${dial(ctx, zone, s, eco, rows)}
      <div class="n-using">${using}</div>
      ${ctx.error ? html`<div class="n-note" role="alert">${ctx.error}</div>` : nothing}
      <div class="n-opline">${ctx.offPeak(zone)}</div>
      ${sensorList(ctx, rows)}
      ${bar(ctx, zone)}
    </div>
  `;
}

/**
 * Sensor list: reading, age chip, a dot on the one in use. Under room control a
 * row picks that room; otherwise taps do nothing on purpose (a control that does
 * not control is the bug to avoid).
 */
function sensorList(ctx: NestCtx, rows: SensorRow[]): TemplateResult | typeof nothing {
  if (rows.length < 2) return nothing;
  const cells = (r: SensorRow) => html`
    <span class="t"><span class="n">${r.name}</span>${r.stale && r.ageMs !== undefined ? html`<span class="d">No reading for ${quietFor(r.ageMs)}</span>` : nothing}</span>
    ${r.chip ? html`<span class="n-age ${r.chip.level}">${r.chip.label}</span>` : nothing}
    <span class="v">${r.temp != null ? `${Math.round(r.temp)}°` : '–'}</span>
    <span class="n-radio ${r.inUse ? 'on' : ''}" aria-label=${r.inUse ? 'In use' : ''}></span>`;
  return html`<div class="n-sect">TEMPERATURE SENSORS</div>
    <div class="n-sensors">
      ${rows.map((r) =>
        ctx.pick
          ? html`<button class="n-row ${r.stale ? 'stale' : ''}" ?disabled=${!ctx.canPick.has(r.key)} @click=${() => ctx.pick!(r.key)}>${cells(r)}</button>`
          : html`<div class="n-row ${r.stale ? 'stale' : ''}">${cells(r)}</div>`,
      )}
    </div>
    ${ctx.roomNotes.map((n) => html`<div class="n-note">${n}</div>`)}`;
}

const ICON = {
  mode: svg`<svg viewBox="0 0 24 24"><path d="M3 8c3-2.4 6 2.4 9 0s6-2.4 9 0M3 12.5c3-2.4 6 2.4 9 0s6-2.4 9 0M3 17c3-2.4 6 2.4 9 0s6-2.4 9 0"></path></svg>`,
  eco: svg`<svg viewBox="0 0 24 24"><path d="M4 20c0-10 6-15 16-16 0 10-5 15-13 15M4 20c3-6 7-9 11-11"></path></svg>`,
  fan: svg`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="1.6"></circle><path d="M12 10.4c-1.5-3.6-.6-7 2.2-7s3.4 4 .1 6.8M13.6 12c3.6-1.5 7-.6 7 2.2s-4 3.4-6.8.1M12 13.6c1.5 3.6.6 7-2.2 7s-3.4-4-.1-6.8M10.4 12c-3.6 1.5-7 .6-7-2.2s4-3.4 6.8-.1"></path></svg>`,
  sched: svg`<svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="15" rx="2.5"></rect><path d="M8 3v4M16 3v4M12 10.5v3.5l2.5 1.5"></path></svg>`,
  hist: svg`<svg viewBox="0 0 24 24"><path d="M12 7v5l3.2 2M20 12a8 8 0 1 1-2.6-5.9"></path><path d="M20 4v3.5h-3.5"></path></svg>`,
};

function bar(ctx: NestCtx, zone: ZoneConfig): TemplateResult {
  const attrs = ctx.hass.states[zone.entity]?.attributes;
  const eco = ecoAvailable(attrs, ctx.ecoPreset);
  const fk = fanKind(attrs, entityExists(ctx.hass, fanTimerId(ctx, zone)));
  const left = fanMinutesLeft(ctx, zone);
  const open = (sheet: NestState['sheet']) => () => ctx.set({ sheet });
  return html`<div class="n-bar">
    <button @click=${open('mode')}>${ICON.mode}MODE</button>
    <button class=${eco ? (ecoActive(ctx.hass, zone.entity, ctx.ecoPreset!) ? 'on' : '') : 'hide'} @click=${open('eco')}>${ICON.eco}ECO</button>
    <button class=${fk === 'none' ? 'hide' : left > 0 ? 'on' : ''} @click=${open('fan')}>${ICON.fan}FAN</button>
    <button @click=${() => ctx.set({ page: 'schedule' })}>${ICON.sched}SCHEDULE</button>
    ${ctx.hasHistory(zone) ? html`<button @click=${() => ctx.set({ page: 'history' })}>${ICON.hist}HISTORY</button>` : nothing}
  </div>`;
}

function sheetView(ctx: NestCtx, zone: ZoneConfig): TemplateResult | typeof nothing {
  const sheet = ctx.state.sheet;
  if (!sheet) return nothing;
  const { hass } = ctx;
  const attrs = hass.states[zone.entity]?.attributes;
  const close = () => ctx.set({ sheet: '' });
  let body: TemplateResult = html``;
  if (sheet === 'mode') {
    const cur = hass.states[zone.entity]?.state;
    const { main, extra } = modeSections(hvacModes(hass, zone.entity));
    const opt = (m: string) => html`<button class="opt" @click=${() => { void ctx.run(setHvacMode(hass, zone.entity, m)); close(); }}>${NEST_MODE_LABEL[m] ?? fanLabel(m)}${cur === m ? html`<span class="chk">✓</span>` : nothing}</button>`;
    body = html`<h2>Set thermostat to:</h2>${main.map(opt)}${extra.length ? html`<div class="div"></div>${extra.map(opt)}` : nothing}`;
  } else if (sheet === 'eco' && ctx.ecoPreset) {
    const preset = ctx.ecoPreset;
    const on = ecoActive(hass, zone.entity, preset);
    if (on) {
      body = html`<h2>Eco Temperatures are on for ${zone.name}.</h2><button class="opt go" @click=${() => { void ctx.run(setEco(hass, zone.entity, false, preset)); close(); }}>Stop Eco</button>`;
    } else {
      const others = ctx.zones.filter((z) => z !== zone && ecoAvailable(hass.states[z.entity]?.attributes, preset));
      const all = () => { for (const z of [zone, ...others]) void ctx.run(setEco(hass, z.entity, true, preset)); close(); };
      body = html`<h2>Start Eco Temperatures on all thermostats, or just this one?</h2>
        <button class="opt" @click=${() => { void ctx.run(setEco(hass, zone.entity, true, preset)); close(); }}>This one</button>
        ${others.length ? html`<button class="opt" @click=${all}>All thermostats</button>` : nothing}`;
    }
  } else if (sheet === 'fan') {
    const fk = fanKind(attrs, entityExists(hass, fanTimerId(ctx, zone)));
    if (fk === 'speed') {
      const cur = attrs?.fan_mode;
      body = html`<h2>Fan speed:</h2>${fanSpeeds(attrs).map((f) => html`<button class="opt" @click=${() => { void ctx.run(hass.callService('climate', 'set_fan_mode', { entity_id: zone.entity, fan_mode: f })); close(); }}>${fanLabel(f)}${cur === f ? html`<span class="chk">✓</span>` : nothing}</button>`)}`;
    } else if (fk === 'timer') {
      const left = fanMinutesLeft(ctx, zone);
      const timer = fanTimerId(ctx, zone);
      if (left > 0) {
        // The fan-off automation listens for timer.finished, so finish (not cancel) the timer to stop.
        body = html`<h2>Fan is running. Remaining time: ${left} min</h2><button class="opt go" @click=${() => { void ctx.run(hass.callService('timer', 'finish', { entity_id: timer })); close(); }}>Stop</button>`;
      } else {
        const durs = ctx.fanDurations.length ? [...new Set([...ctx.fanDurations, ...FAN_DEFAULT_DURATIONS])].sort((a, b) => a - b) : FAN_DEFAULT_DURATIONS;
        body = html`<h2>Run fan for the next:</h2>
          <div class="durs">${durs.map((d) => html`<button class=${ctx.state.fanDur === d ? 'on' : ''} @click=${() => ctx.set({ fanDur: d })}>${d < 60 ? `${d} min` : `${d / 60} hr`}</button>`)}</div>
          <button class="opt go" @click=${() => { void ctx.run(startFanTimer(hass, zone.entity, timer, ctx.state.fanDur)); close(); }}>Start</button>`;
      }
    }
  }
  return html`<div class="n-scrim" @click=${close}><div class="n-asheet" @click=${(e: Event) => e.stopPropagation()}>${body}<button class="opt cancel" @click=${close}>Cancel</button></div></div>`;
}

/** Nest-style Energy History: one row per day, a bar and the time; tap a day for when it ran. */
function historyList(ctx: NestCtx, zone: ZoneConfig): TemplateResult {
  const thirty = ctx.history30(zone);
  return html`${ctx.historyHead(zone)}${thirty ? html`<div class="n-pad">${thirty}</div>` : historyDays(ctx, zone)}`;
}

function historyDays(ctx: NestCtx, zone: ZoneConfig): TemplateResult {
  const h = ctx.history(zone);
  if (!h) return html`<p class="n-note">Loading…</p>`;
  if (h.error) return html`<p class="n-note">Could not read history from Home Assistant, so this is unknown rather than "no usage". ${h.error}</p>`;
  const rows = historyRows(h.rows, Date.now());
  if (rows.length === 0) return html`<p class="n-note">No recorded history for this zone yet.</p>`;
  const max = Math.max(...rows.map((r) => r.hours), 1);
  const month = new Date(rows[0]!.day).toLocaleDateString(undefined, { month: 'long' });
  return html`<div class="n-month">${month}</div>
    ${rows.map((r) => html`<button class="n-hrow ${r.today ? 'today' : ''}" @click=${() => ctx.toggleDay(zone, r.day)}>
        <span class="dl">${r.today ? 'Today' : r.label}</span>
        <span class="hb">${r.hours > 0 ? html`<span class="hbar" style="width:${Math.max(8, (r.hours / max) * 70).toFixed(1)}%"></span>` : nothing}${r.partial ? '≥ ' : ''}${usageLabel(r.hours)}</span>
      </button>${ctx.isDayOpen(r.day) ? ctx.renderDayDetail(r.day) : nothing}`)}
    <p class="n-note">Tap a day to see when it ran and what the targets were.</p>`;
}

function pageView(ctx: NestCtx, zone: ZoneConfig): TemplateResult {
  const title = ctx.state.page === 'schedule' ? 'Schedule' : 'Energy History';
  return html`<div class="n-page">
    <div class="n-phead"><button class="n-icon" aria-label="Back" @click=${() => ctx.set({ page: '' })}>‹</button><h2>${zone.name} · ${title}</h2></div>
    <div class="n-pbody ${ctx.state.page}">${ctx.state.page === 'schedule' ? ctx.renderSchedule(zone) : historyList(ctx, zone)}</div>
  </div>`;
}

export function renderNest(ctx: NestCtx): TemplateResult {
  const zone = ctx.zones[ctx.zoneIndex];
  const zoneScreen = ctx.state.view === 'zone' && zone;
  const body = !zoneScreen ? homeView(ctx) : ctx.state.page ? pageView(ctx, zone) : zoneView(ctx);
  return html`<ha-card><div class="n-root">${body}${zoneScreen && !ctx.state.page ? sheetView(ctx, zone) : nothing}</div></ha-card>`;
}

export const nestStyles = css`
  /* Slotted into ha-card, so inherit would read the slot (0px), not the card. */
  .n-root { color: #fff; font-family: -apple-system, 'SF Pro Text', 'Segoe UI', Roboto, sans-serif; overflow: hidden; border-radius: calc(var(--ha-card-border-radius, 12px) - var(--ha-card-border-width, 1px)); }
  .n-root button { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; }
  .n-screen { min-height: 520px; transition: background 0.5s; padding-bottom: 16px; }
  .n-home { background: linear-gradient(#141c2b, #27344a 60%, #34435a); display: flex; flex-direction: column; align-items: center; padding: 12px 16px 36px; }
  .n-top { width: 100%; display: flex; justify-content: space-between; align-items: center; height: 40px; }
  .n-icon { font-size: 24px; line-height: 1; min-width: 40px; height: 40px; }
  .n-tiles { display: flex; flex-wrap: wrap; justify-content: center; gap: 36px 0; margin-top: 48px; width: 100%; max-width: 340px; }
  .n-tile { flex: 0 0 50%; display: flex; flex-direction: column; align-items: center; gap: 12px; font-size: 16px; }
  .n-c { width: 124px; height: 124px; box-sizing: border-box; border: 4px solid transparent; border-radius: 50%; background: linear-gradient(#4b525c, #262b33); background-origin: border-box; box-shadow: 0 2px 6px #0006; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; transition: border-color 0.4s; }
  .n-c.heat { border-color: #f58220; }
  .n-c.cool { border-color: #2d7bff; }
  .n-now { font-size: 40px; font-weight: 500; line-height: 1.1; }
  .n-set { font-size: 13px; color: #c3c8d1; min-height: 16px; }
  .n-c.eco .n-set { color: #6fe04a; }
  .n-c.unavailable { color: #aab; }
  .n-name { display: inline-flex; align-items: center; gap: 6px; }
  .n-act { font-style: normal; font-size: 12px; }
  .n-act.heat { color: #f2a46b; }
  .n-act.cool { color: #7fb0ff; }
  .n-zone { background: #39414b; }
  .n-zone.heat { background: #e8720f; }
  .n-zone.cool { background: #0b61dd; }
  .n-zhead { display: flex; align-items: center; justify-content: space-between; padding: 8px 8px 0; height: 52px; }
  .n-zhead h1 { font-size: 21px; font-weight: 400; margin: 0; }
  .n-dialwrap { position: relative; width: min(88%, 340px); margin: 6px auto 0; }
  .n-dialwrap svg { display: block; width: 100%; height: auto; }
  .n-center { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; pointer-events: none; padding-bottom: 6%; }
  .n-cap { font-size: 14px; letter-spacing: 0.4px; opacity: 0.85; min-height: 17px; }
  .n-big { font-size: 84px; font-weight: 600; line-height: 1; letter-spacing: -2px; margin-top: 2px; }
  .n-big.pair { font-size: 54px; font-weight: 300; letter-spacing: -1px; display: flex; align-items: center; gap: 6px; }
  .n-big.pair button { pointer-events: auto; font-weight: 300; padding: 6px 4px; opacity: 0.75; }
  .n-big.pair button.on { opacity: 1; font-weight: 600; }
  .n-big.word { font-size: 46px; font-weight: 400; letter-spacing: 0; }
  .n-big.eco { color: #7be552; }
  .n-hint { font-size: 12px; letter-spacing: 0.6px; opacity: 0.6; margin-top: 6px; height: 14px; }
  .chev { fill: #ffffff14; cursor: pointer; }
  .chev.dis { opacity: 0.35; cursor: default; }
  .n-opline { text-align: center; min-height: 0; }
  .n-root .n-opchip { margin-top: 6px; padding: 3px 12px; min-height: 32px; border-radius: 16px; font-size: 12px; background: #ffffff22; color: inherit; border: 1px solid #ffffff55; }
  .n-root .n-opchip.paused { opacity: 0.75; border-style: dashed; }
  .n-next { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; padding: 4px 16px 8px; font-size: 13px; color: #444; }
  .n-next span { flex: 1 1 auto; min-width: 0; }
  .n-root .n-next .n-opchip { margin: 0; background: #e6ebf4; border-color: #c4cbd8; color: #333; }
  .n-root .n-apply { color: #1a66e8; font-size: 13px; padding: 8px 4px; }
  .n-root .n-apply:disabled { opacity: 0.4; }
  .n-hhead { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; padding: 10px 16px 4px; font-size: 13px; }
  .n-hhead > span:first-child { flex: 1 1 auto; }
  .n-range { display: flex; gap: 4px; }
  .n-root .n-range button { padding: 3px 12px; min-height: 32px; border-radius: 16px; font-size: 12px; border: 1px solid #c4cbd8; color: inherit; }
  .n-root .n-range button.on { background: #1a66e8; border-color: #1a66e8; color: #fff; }
  .n-using { font-size: 12.5px; text-align: center; opacity: 0.85; min-height: 18px; margin-top: 4px; }
  .n-zone { position: relative; padding-bottom: 84px; }
  .n-sect { font-size: 12.5px; letter-spacing: 0.5px; opacity: 0.6; text-align: center; margin: 18px 0 8px; }
  .n-row { display: flex; align-items: center; gap: 12px; padding: 13px 16px; border-top: 1px solid #ffffff1c; }
  .n-row:last-child { border-bottom: 1px solid #ffffff1c; }
  .n-root button.n-row { width: 100%; padding: 13px 16px; border-top: 1px solid #ffffff1c; text-align: left; }
  .n-root button.n-row:last-child { border-bottom: 1px solid #ffffff1c; }
  .n-root button.n-row:disabled { cursor: default; }
  .n-row .t { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
  .n-row .n { font-size: 17px; }
  .n-row .d { font-size: 13px; color: #f0b429; }
  .n-row .v { font-size: 18px; }
  .n-age { font-size: 12px; line-height: 1; padding: 3px 8px; border-radius: 10px; border: 1px solid #ffffff55; opacity: 0.7; flex: none; }
  .n-age.amber, .n-age.stale { border-color: #f0b429; color: #f0b429; opacity: 1; }
  .n-row.stale .n, .n-row.stale .v { opacity: 0.4; }
  .n-radio { width: 15px; height: 15px; border-radius: 50%; border: 1.5px solid #ffffff55; flex: none; }
  .n-radio.on { background: #fff; border-color: #fff; }
  .n-row.stale .n-radio { opacity: 0.3; border-style: dashed; }
  .n-note { font-size: 12.5px; text-align: center; opacity: 0.7; margin-top: 8px; }
  .n-bar { position: sticky; bottom: 0; display: flex; justify-content: space-around; padding: 10px 4px 12px; background: inherit; z-index: 5; margin-top: 24px; }
  .n-bar button { display: flex; flex-direction: column; align-items: center; gap: 6px; font-size: 10.5px; letter-spacing: 0.4px; min-width: 56px; padding: 4px; }
  .n-bar button.hide { visibility: hidden; }
  .n-bar svg { width: 30px; height: 30px; fill: none; stroke: #fff; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
  .n-bar .on svg { stroke: #7be552; }
  .n-scrim { position: fixed; inset: 0; background: #0009; z-index: 50; display: flex; align-items: flex-end; justify-content: center; }
  .n-asheet { width: min(100%, 430px); background: #f4f4f2; color: #333; border-radius: 14px 14px 0 0; padding-bottom: env(safe-area-inset-bottom); }
  .n-asheet h2 { font-size: 14px; font-weight: 400; text-align: center; margin: 0; padding: 16px 20px; color: #555; line-height: 1.35; }
  .n-asheet .opt { display: flex; align-items: center; gap: 14px; width: 100%; padding: 15px 20px; border-top: 1px solid #ddd; font-size: 16px; color: #222; text-align: left; }
  .n-asheet .opt .chk { margin-left: auto; color: #1a66e8; font-size: 18px; }
  .n-asheet .opt.cancel { justify-content: center; color: #666; }
  .n-asheet .opt.go { justify-content: center; color: #1a66e8; font-weight: 600; }
  .n-asheet .div { height: 8px; background: #e6e6e4; border-top: 1px solid #ddd; }
  .n-asheet .durs { display: flex; gap: 8px; overflow-x: auto; padding: 4px 16px 16px; }
  .n-asheet .durs button { flex: none; padding: 9px 14px; border-radius: 18px; border: 1px solid #bbb; font-size: 14px; color: #333; }
  .n-asheet .durs button.on { background: #1a66e8; border-color: #1a66e8; color: #fff; }
  .n-page { background: var(--mzcs-bg); min-height: 520px; }
  .n-phead { display: flex; align-items: center; height: 52px; padding: 0 8px; background: #73757a; }
  .n-phead h2 { flex: 1; text-align: center; font-size: 18px; font-weight: 400; margin: 0 40px 0 0; }
  .n-pbody { padding: 12px; }
  .n-pbody.schedule { padding: 0; }
  /* The sheet runs edge to edge; the mode pills keep clear of the rounded corners. */
  .n-pbody.schedule .modetabs { margin: 8px 12px; }
  .n-pad { padding: 12px; }
  .n-root .reminder button.chip, .n-root .n-pad button.chip { padding: 6px 12px; border-radius: 14px; background: var(--mzcs-chip); border: 0.5px solid var(--mzcs-border); color: var(--mzcs-text-dim); font-size: 12px; }
  .n-root .n-pad button.chip.mode-on { background: var(--mzcs-accent); border-color: var(--mzcs-accent); color: #fff; }
  .n-sched { background: #f1f1ef; color: #444; }
  .n-stitle { margin: 0; padding: 8px 16px; background: #e0e0df; font-size: 13px; font-weight: 600; text-align: center; }
  .n-starget { display: flex; justify-content: center; gap: 8px; padding: 8px 12px 0; }
  .n-root .n-starget button { padding: 6px 12px; border-radius: 16px; border: 1px solid #bbb; font-size: 13px; color: #333; }
  .n-root .n-starget button.on { background: #1a66e8; border-color: #1a66e8; color: #fff; }
  .n-swarn { margin: 0; padding: 8px 16px; font-size: 12px; color: #666; line-height: 1.4; }
  .n-swarn.err { color: #c0203a; font-weight: 600; }
  .n-month { background: #ffffff14; text-align: center; font-size: 13px; font-weight: 600; padding: 6px; margin: 0 -12px; }
  .n-hrow { display: flex; align-items: center; min-height: 54px; width: 100%; text-align: left; border-bottom: 1px solid #ffffff1c; }
  .n-hrow .dl { width: 74px; flex: none; font-size: 14px; }
  .n-hrow.today .dl { font-weight: 700; }
  .n-hrow .hb { flex: 1; display: flex; align-items: center; gap: 10px; font-size: 13px; opacity: 0.85; }
  .n-hrow .hbar { height: 20px; border-radius: 10px; background: #ec6a00; }
`;
