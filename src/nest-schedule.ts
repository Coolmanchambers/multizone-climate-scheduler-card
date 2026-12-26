// `layout: nest` Schedule page: seven day rows of bubbles. A tapped bubble
// grows into a pill (drag sideways for time, arrows or up/down drag for
// temperature). Draws and reports edits; the card does the saving.

import { html, css, nothing, type TemplateResult } from 'lit';
import { ALL_DAYS, type DayKey, type ScheduleBlock } from './lib/schedule-ranges';
import { timeToMin } from './lib/schedule-view';
import {
  addBlock,
  blockFields,
  moveTime,
  removeBlock,
  stepTemp,
  type TempField,
  type TempLimits,
} from './lib/nest-schedule';

export interface NestSchedState {
  sel: { day: DayKey; idx: number } | null;
  adding: boolean;
  drag: {
    x0: number;
    y0: number;
    width: number;
    field: TempField | null;
    axis: 'x' | 'y' | null;
    base: ScheduleBlock[];
    preview: ScheduleBlock[];
  } | null;
  /** when the last drag ended, so its trailing click does not deselect */
  draggedAt: number;
}

const justDragged = (s: NestSchedState) => Date.now() - s.draggedAt < 300;

export const NEW_NEST_SCHED: NestSchedState = { sel: null, adding: false, drag: null, draggedAt: 0 };

export interface NestSchedCtx {
  day: (d: DayKey) => ScheduleBlock[];
  today: DayKey;
  /** read live: a gesture's events can land before the next redraw */
  state: () => NestSchedState;
  lim: TempLimits;
  set: (patch: Partial<NestSchedState>) => void;
  /** a day's new block list; `now` saves at once instead of after a pause */
  edit: (day: DayKey, blocks: ScheduleBlock[], now?: boolean) => void;
  copyDay: (day: DayKey) => void;
  /** what Add starts from on a day with no real block */
  seed: () => ScheduleBlock | undefined;
}

const ROW_H = 46;
const DRAG_PX = 8;
const PX_PER_DEGREE = 12;
const AXIS = ['12A', '4A', '8A', '12P', '4P', '8P', '12A'];

const dayName = (d: DayKey) => d.charAt(0).toUpperCase() + d.slice(1);
const clock = (time: string) => {
  const [h = 0, m = 0] = time.split(':').map(Number);
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
};
const left = (time: string) => `${(timeToMin(time) / 1440) * 100}%`;
const tone = (f: TempField) => (f === 'cool_temp' ? 'cc' : 'hc');
const stop = (e: Event) => e.stopPropagation();

/** The round mark for one block: split cool-over-heat, or one number. */
function face(b: ScheduleBlock): TemplateResult {
  const fields = blockFields(b);
  return fields.length === 2
    ? html`<i class="cc">${b.cool_temp ?? '–'}</i><i class="hc">${b.heat_temp ?? '–'}</i>`
    : html`<i class=${fields[0] ? tone(fields[0]) : 'oc'}>${fields[0] ? (b[fields[0]] ?? '–') : 'Off'}</i>`;
}

const label = (day: DayKey, b: ScheduleBlock) =>
  `${dayName(day)} ${clock(b.time)}${blockFields(b)
    .map((f) => `, ${f === 'cool_temp' ? 'cool' : 'heat'} ${b[f] ?? 'unset'}`)
    .join('')}`;

function changed(ctx: NestSchedCtx, day: DayKey, idx: number, next: ScheduleBlock): ScheduleBlock[] {
  return ctx.day(day).map((b, i) => (i === idx ? next : b));
}

function nudgeTemp(ctx: NestSchedCtx, day: DayKey, idx: number, field: TempField, delta: number): void {
  const b = ctx.day(day)[idx]!;
  const next = stepTemp(b, field, delta, ctx.lim);
  if (next !== b) ctx.edit(day, changed(ctx, day, idx, next));
}

function nudgeTime(ctx: NestSchedCtx, day: DayKey, idx: number, delta: number): void {
  const blocks = ctx.day(day);
  const next = moveTime(blocks, idx, timeToMin(blocks[idx]!.time) + delta);
  if (next[idx]!.time !== blocks[idx]!.time) ctx.edit(day, next);
}

function pill(ctx: NestSchedCtx, day: DayKey, row: number, idx: number, b: ScheduleBlock): TemplateResult {
  const fields = blockFields(b);
  const height = fields.length === 2 ? 168 : 84;
  // Held inside the grid, so a bottom-row pill never covers the axis or footer.
  const top = Math.max(-row * ROW_H, Math.min(ROW_H / 2 - height / 2, (ALL_DAYS.length - row) * ROW_H - height));
  const arrow = (f: TempField, v: 1 | -1) => html`<button
    class="ar"
    aria-label="${f === 'cool_temp' ? 'Cool' : 'Heat'} ${v > 0 ? 'up' : 'down'}"
    @click=${(e: Event) => { stop(e); nudgeTemp(ctx, day, idx, f, v); }}
  ><svg viewBox="0 0 16 16"><polyline points=${v > 0 ? '3,11 8,5 13,11' : '3,5 8,11 13,5'}></polyline></svg></button>`;

  const down = (e: PointerEvent) => {
    const target = e.target as HTMLElement;
    if (target.closest('.ar')) return;
    const el = e.currentTarget as HTMLElement;
    const circle = target.closest('.cir') as HTMLElement | null;
    el.setPointerCapture?.(e.pointerId);
    const blocks = ctx.day(day);
    ctx.set({
      drag: {
        x0: e.clientX,
        y0: e.clientY,
        width: el.parentElement!.getBoundingClientRect().width,
        // In Heat-Cool a vertical drag belongs to the circle it starts on.
        field: fields.length === 2 ? ((circle?.dataset.f as TempField | undefined) ?? null) : (fields[0] ?? null),
        axis: null,
        base: blocks,
        preview: blocks,
      },
    });
  };
  const move = (e: PointerEvent) => {
    const d = ctx.state().drag;
    if (!d) return;
    const dx = e.clientX - d.x0;
    const dy = e.clientY - d.y0;
    let axis = d.axis;
    if (!axis) {
      if (Math.max(Math.abs(dx), Math.abs(dy)) < DRAG_PX) return;
      axis = Math.abs(dy) > Math.abs(dx) && d.field ? 'y' : 'x';
    }
    e.preventDefault();
    const from = d.base[idx]!;
    let preview = d.base;
    if (axis === 'x') {
      const mins = (dx / d.width) * 1440;
      if (Math.round(mins / 15) !== 0) preview = moveTime(d.base, idx, timeToMin(from.time) + mins);
    } else {
      const next = stepTemp(from, d.field!, Math.round(-dy / PX_PER_DEGREE), ctx.lim);
      preview = d.base.map((x, i) => (i === idx ? next : x));
    }
    ctx.set({ drag: { ...d, axis, preview } });
  };
  const up = () => {
    const d = ctx.state().drag;
    if (!d) return;
    ctx.set({ drag: null, ...(d.axis ? { draggedAt: Date.now() } : {}) });
    const a = d.base[idx]!;
    const z = d.preview[idx]!;
    if (a.time !== z.time || a.cool_temp !== z.cool_temp || a.heat_temp !== z.heat_temp) ctx.edit(day, d.preview, true);
  };

  return html`<div
    class="pill"
    role="group"
    aria-label=${label(day, b)}
    style="left:${left(b.time)};top:${top}px"
    @pointerdown=${down}
    @pointermove=${move}
    @pointerup=${up}
    @pointercancel=${() => ctx.set({ drag: null })}
    @click=${(e: Event) => {
      stop(e);
      if (!justDragged(ctx.state())) ctx.set({ sel: null });
    }}
  >
    ${fields.map((f, i) => html`${i ? html`<span class="gap"></span>` : nothing}${arrow(f, 1)}<span class="cir ${tone(f)}" data-f=${f}>${b[f] ?? '–'}</span>${arrow(f, -1)}`)}
  </div>`;
}

export function renderNestSchedule(ctx: NestSchedCtx): TemplateResult {
  const { sel, adding, drag } = ctx.state();
  const blocksOf = (d: DayKey) => (drag && sel?.day === d ? drag.preview : ctx.day(d));
  const chosen = sel ? blocksOf(sel.day)[sel.idx] : undefined;

  const track = (day: DayKey) => (e: MouseEvent) => {
    stop(e);
    if (!adding) return ctx.set({ sel: null });
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const res = addBlock(ctx.day(day), ((e.clientX - r.left) / r.width) * 1440, ctx.seed());
    if (!res) return;
    ctx.edit(day, res.blocks);
    ctx.set({ sel: { day, idx: res.idx }, adding: false });
  };

  const remove = (e: Event) => {
    stop(e);
    if (!sel) return;
    const next = removeBlock(ctx.day(sel.day), sel.idx);
    if (!next) return;
    ctx.edit(sel.day, next);
    ctx.set({ sel: null });
  };

  const stepper = (name: string, value: string, minus: () => void, plus: () => void) => html`<div class="stp">
    <span>${name}</span>
    <div>
      <button aria-label="${name} down" @click=${minus}>−</button>
      <b>${value}</b>
      <button aria-label="${name} up" @click=${plus}>+</button>
    </div>
  </div>`;

  return html`<div class="ns" @click=${() => { if (sel && !justDragged(ctx.state())) ctx.set({ sel: null }); }}>
    <div class="grid">
      ${ALL_DAYS.map((day, row) => html`<div class="drow ${day === ctx.today ? 'today' : ''} ${sel?.day === day ? 'sel' : ''}">
        <span class="dl">${dayName(day).slice(0, 3)}</span>
        <div class="trk ${adding ? 'adding' : ''}" data-day=${day} @click=${track(day)}>
          ${blocksOf(day).map((b, idx) =>
            sel?.day === day && sel.idx === idx
              ? pill(ctx, day, row, idx, b)
              : html`<button class="bub" style="left:${left(b.time)}" aria-label=${label(day, b)}
                  @click=${(e: Event) => { stop(e); ctx.set({ sel: { day, idx }, adding: false }); }}>${face(b)}</button>`,
          )}
        </div>
      </div>`)}
    </div>
    <div class="axis">
      ${AXIS.map((l, i) => html`<span style="left:calc(52px + (100% - 66px) * ${i / 6})">${l}</span>`)}
      ${chosen ? html`<div class="hdl" style="left:calc(52px + (100% - 66px) * ${timeToMin(chosen.time) / 1440})">${clock(chosen.time)}</div>` : nothing}
    </div>
    <div class="tools" @click=${stop}>
      ${sel && chosen
        ? html`<span class="sx">
            <button class="a" @click=${() => ctx.copyDay(sel.day)}>Copy</button>
            <span class="mini" aria-hidden="true">${face(chosen)}</span>
            <span>${dayName(sel.day)} ${clock(chosen.time)}</span>
          </span>`
        : html`<span></span>`}
      <span class="acts">
        <button class="a ${adding ? 'act' : ''}" aria-pressed=${adding} @click=${() => ctx.set({ adding: !adding, sel: null })}>Add</button>
        <button class="r" ?disabled=${!sel || ctx.day(sel.day).length <= 1} @click=${remove}>Remove</button>
      </span>
    </div>
    <p class="note">${adding ? 'Tap a day row where the new change should go.' : 'Tap a bubble to change its time or temperature.'} The last bubble of a day also covers that day’s early hours.</p>
    ${sel && chosen
      ? html`<div class="editor" @click=${stop}>
          <h3>${dayName(sel.day)}</h3>
          ${stepper('Time', clock(chosen.time), () => nudgeTime(ctx, sel.day, sel.idx, -15), () => nudgeTime(ctx, sel.day, sel.idx, 15))}
          ${[...blockFields(chosen)].reverse().map((f) =>
            stepper(f === 'heat_temp' ? 'Heat to' : 'Cool to', `${chosen[f] ?? '–'}°`, () => nudgeTemp(ctx, sel.day, sel.idx, f, -1), () => nudgeTemp(ctx, sel.day, sel.idx, f, 1)),
          )}
          <button class="all" @click=${() => ctx.copyDay(sel.day)}>Copy this day to every day</button>
        </div>`
      : nothing}
  </div>`;
}

export const nestScheduleStyles = css`
  .n-root .ns { background: #f1f1ef; color: #444; }
  .ns .grid { background: #fff; position: relative; }
  .ns .drow { display: flex; align-items: center; height: 46px; border-bottom: 1px solid #dcdcdc; }
  .ns .dl { width: 52px; flex: none; padding-left: 6px; box-sizing: border-box; font-size: 13px; color: #666; }
  .ns .trk { flex: 1; height: 100%; position: relative; background: #efefee; margin-right: 14px; }
  .ns .trk.adding { cursor: copy; }
  .ns .drow.today .dl { font-weight: 700; color: #222; }
  .ns .drow.sel { background: #e6ebf4; }
  .ns .drow.sel .trk { background: #dde2ea; }
  .n-root .ns .bub { position: absolute; top: 50%; width: 30px; height: 30px; margin: -15px 0 0 -15px; border-radius: 50%; overflow: hidden; display: flex; flex-direction: column; font-size: 11.5px; font-weight: 600; color: #fff; text-align: center; line-height: 15px; z-index: 1; }
  .ns .bub i, .ns .mini i { font-style: normal; flex: 1; }
  .ns .bub i:only-child { line-height: 30px; font-size: 13px; }
  .ns .hc { background: #ec6a00; }
  .ns .cc { background: #0055ff; }
  .ns .oc { background: #8d9096; }
  .ns .axis { display: flex; height: 20px; align-items: center; position: relative; font-size: 9.5px; color: #777; font-weight: 600; }
  .ns .axis span { position: absolute; transform: translateX(-50%); }
  .ns .hdl { position: absolute; top: 50%; transform: translate(-50%, -50%); background: #555; color: #fff; border-radius: 10px; padding: 2px 8px; font-size: 11px; font-weight: 600; z-index: 2; white-space: nowrap; }
  .ns .tools { display: flex; justify-content: space-between; align-items: center; gap: 10px; padding: 4px 16px; font-size: 15px; }
  .ns .sx { display: flex; align-items: center; gap: 8px; font-size: 14px; color: #333; min-width: 0; }
  .ns .mini { width: 24px; height: 24px; border-radius: 50%; overflow: hidden; flex: none; display: flex; flex-direction: column; font-size: 9.5px; font-weight: 600; color: #fff; text-align: center; line-height: 12px; }
  .ns .mini i:only-child { line-height: 24px; }
  .ns .acts { display: flex; gap: 10px; margin-left: auto; flex: none; }
  .n-root .ns .a, .n-root .ns .r, .n-root .ns .all { padding: 10px 4px; }
  .n-root .ns .a { color: #1a66e8; }
  .n-root .ns .a.act { font-weight: 700; text-decoration: underline; }
  .n-root .ns .r { color: #e0526a; }
  .n-root .ns .r:disabled { opacity: 0.4; cursor: default; }
  .ns .note { font-size: 13px; color: #777; padding: 4px 16px 12px; margin: 0; line-height: 1.4; }
  .ns .pill { position: absolute; transform: translateX(-50%); width: 38px; border-radius: 19px; background: #8d9096; display: flex; flex-direction: column; align-items: center; padding: 3px 0; z-index: 6; touch-action: none; cursor: grab; box-shadow: 0 2px 6px #0004; user-select: none; -webkit-user-select: none; }
  .ns .pill .cir { width: 30px; height: 30px; border-radius: 50%; color: #fff; font-weight: 600; font-size: 14px; display: grid; place-items: center; }
  .ns .pill .gap { height: 6px; }
  .n-root .ns .ar { width: 34px; height: 24px; display: grid; place-items: center; touch-action: none; }
  .ns .ar svg { width: 16px; height: 16px; stroke: #fff; fill: none; stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
  .ns .editor { background: #fff; border-top: 1px solid #ddd; padding: 12px 16px 18px; }
  .ns .editor h3 { margin: 0 0 10px; font-size: 15px; font-weight: 600; color: #222; }
  .ns .stp { display: flex; align-items: center; justify-content: space-between; padding: 6px 0; font-size: 15px; color: #333; }
  .ns .stp div { display: flex; align-items: center; gap: 14px; }
  .ns .stp b { min-width: 74px; text-align: center; font-size: 17px; }
  .n-root .ns .stp button { width: 40px; height: 40px; border-radius: 50%; border: 1px solid #bbb; font-size: 20px; color: #333; }
  .n-root .ns .all { display: block; margin: 8px 0 0 auto; color: #1a66e8; font-size: 15px; }
`;
