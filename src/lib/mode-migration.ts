// Contract v2 migration: seed each zone's mode schedules from its OLD season
// schedules, read live at plan time. Pure; the result is creation-only `meta`.
//
// Rule (PER-MODE plan, section c):
// 1. Mode M takes the season whose rows cover the most minutes in mode M
//    (tie = config order).
// 2. No season has M: heat and cool take the season with the most heat_cool
//    time and use its heat or cool temperature; heat_cool with none gets the
//    default seed.
// 3. A row keeps its times and name and takes the temperatures M needs. A row
//    without them (an `off` row, a cool row in a heat schedule) is dropped:
//    the gap is "no block", so the thermostat holds its last setpoint, as the
//    Nest did. Every drop is noted.
// 4. The holiday twin seeds from the SAME season's twin by the same rule, so a
//    Custom twin survives.
import { MODE_KEYS, MODE_LABELS, zoneEntityId, zoneHolidayScheduleId, zoneModes, zoneScheduleId, type ScheduleMode } from './naming';
import { defaultSeasons } from './provisioning';
import type { DayKey, TimeRange } from './schedule-ranges';

export type SeedWeek = Partial<Record<DayKey, TimeRange[]>>;

export interface ModeSeeds {
  /** zone slug -> mode or `<mode>_holiday` -> week */
  seedWeeks: Record<string, Record<string, SeedWeek>>;
  /** one line per seeded schedule, plus one per dropped-row group */
  notes: string[];
}

const DAYS: DayKey[] = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

function minutes(t: string): number {
  const [h, m] = t.split(':').map(Number);
  return (h ?? 0) * 60 + (m ?? 0);
}

function minutesIn(week: SeedWeek, mode: string): number {
  let total = 0;
  for (const d of DAYS) {
    for (const r of week[d] ?? []) {
      if (r?.data?.mode === mode) total += Math.max(0, minutes(r.to) - minutes(r.from));
    }
  }
  return total;
}

const num = (v: unknown): number | undefined => (typeof v === 'number' && Number.isFinite(v) ? v : undefined);

/** One season week as mode M's week, and how many rows had to go. */
export function convertWeek(week: SeedWeek, m: ScheduleMode): { week: SeedWeek; dropped: number } {
  const out: SeedWeek = {};
  let dropped = 0;
  for (const d of DAYS) {
    const rows = week[d];
    if (!rows) continue;
    out[d] = [];
    for (const r of rows) {
      const heat = num(r?.data?.heat_temp);
      const cool = num(r?.data?.cool_temp);
      const off = r?.data?.mode === 'off';
      const ok = !off && (m === 'heat' ? heat !== undefined : m === 'cool' ? cool !== undefined : heat !== undefined && cool !== undefined);
      if (!ok) {
        dropped++;
        continue;
      }
      out[d]!.push({
        from: r.from,
        to: r.to,
        data: {
          block: String(r.data.block ?? ''),
          mode: m,
          ...(m !== 'cool' ? { heat_temp: heat } : {}),
          ...(m !== 'heat' ? { cool_temp: cool } : {}),
        },
      });
    }
  }
  return { week: out, dropped };
}

/** Which old season seeds mode M for one zone, or null (default seed). */
function pickSeason(weeks: Array<{ key: string; week: SeedWeek; gone?: boolean }>, m: ScheduleMode): string | null {
  const bestOf = (mode: string, gone: boolean): string | null => {
    let key: string | null = null;
    let most = 0;
    for (const s of weeks) {
      if (!!s.gone !== gone) continue;
      const n = minutesIn(s.week, mode);
      if (n > most) {
        most = n;
        key = s.key;
      }
    }
    return key;
  };
  // A season the config still names wins over one that left it.
  const best = (mode: string) => bestOf(mode, false) ?? bestOf(mode, true);
  return best(m) ?? (m === 'heat_cool' ? null : best('heat_cool'));
}

export function modeSeeds(
  live: ReadonlyMap<string, SeedWeek>,
  prefix: string,
  zones: Array<{ slug: string; name: string; modes?: readonly string[] }>,
  seasons: Array<{ key: string; name?: string }>,
  /** zone slug -> season keys the live engine still runs that the config no longer names */
  gone: ReadonlyMap<string, ReadonlySet<string>> = new Map(),
): ModeSeeds {
  const seedWeeks: ModeSeeds['seedWeeks'] = {};
  const notes: string[] = [];
  for (const z of zones) {
    const weeks = [
      ...seasons.map((s) => ({ key: String(s.key), name: s.name, gone: false })),
      ...[...(gone.get(z.slug) ?? [])].map((key) => ({ key, name: undefined, gone: true })),
    ]
      .map((s) => ({ key: s.key, gone: s.gone, name: s.name ?? s.key, week: live.get(zoneScheduleId(prefix, z.slug, String(s.key))) }))
      .filter((s): s is { key: string; gone: boolean; name: string; week: SeedWeek } => !!s.week);
    if (!weeks.length) continue;
    for (const m of zoneModes(z)) {
      // An old season keyed exactly like the mode already holds this id: it IS
      // the mode schedule now, kept with its rows (seeds are creation-only).
      if (weeks.some((w) => w.key === m)) {
        notes.push(`${z.name} ${MODE_LABELS[m]}: kept the old season schedule keyed "${m}" as it is`);
        continue;
      }
      const key = pickSeason(weeks, m);
      const fallback = `${z.name} ${MODE_LABELS[m]}: starts from the default (one Day block all week)`;
      if (!key) {
        notes.push(`${fallback}: no old season ran this mode`);
        continue;
      }
      const season = weeks.find((s) => s.key === key)!;
      const main = convertWeek(season.week, m);
      const hasRows = (w: SeedWeek) => Object.values(w).some((rows) => rows?.length);
      // The holiday twin is converted on its own: custom holiday rows can
      // carry temperatures the normal rows lack.
      const twin = live.get(zoneHolidayScheduleId(prefix, z.slug, key));
      const twinWeek = twin ? convertWeek(twin, m).week : undefined;
      if (twinWeek && hasRows(twinWeek)) (seedWeeks[z.slug] ??= {})[`${m}_holiday`] = twinWeek;
      // Nothing left to run: the default beats an empty schedule.
      if (!hasRows(main.week)) {
        notes.push(`${fallback}: every row of ${season.name} was dropped (no ${MODE_LABELS[m].toLowerCase()} temperature, or off)`);
        continue;
      }
      (seedWeeks[z.slug] ??= {})[m] = main.week;
      notes.push(`${z.name} ${MODE_LABELS[m]}: seeded from ${season.name}`);
      if (main.dropped) notes.push(`${z.name} ${MODE_LABELS[m]}: ${main.dropped} row(s) dropped (no ${MODE_LABELS[m].toLowerCase()} temperature, or off)`);
    }
  }
  return { seedWeeks, notes };
}

/**
 * Zones the old engine turned off with an `off` row, whose thermostat is still
 * off. The old engine turned them back on at the next block; the new one never
 * writes a mode, so they stay off after the Apply that deletes their season
 * schedules. The old marker (`season|block|mode|cool|heat`) names the row in force,
 * season or holiday copy alike. Card control off: the old engine would not have
 * turned it on either, so nothing changes and nothing is said.
 */
export function zonesLeftOff(
  states: Record<string, { state: string } | undefined>,
  prefix: string,
  zones: Array<{ slug: string; name: string; entity: string }>,
  /** the config's `seasons`; a config without the key runs the default ones */
  seasons: Array<{ key: string }> = defaultSeasons(),
  deletes: ReadonlyArray<{ id: string }>,
): string[] {
  const gone = new Set(deletes.map((d) => d.id));
  return zones
    .filter(
      (z) =>
        seasons.some((s) => gone.has(zoneScheduleId(prefix, z.slug, String(s.key)))) &&
        states[zoneEntityId('zone_enabled', prefix, z.slug)]?.state === 'on' &&
        states[z.entity]?.state === 'off' &&
        /\|off\|[^|]*\|[^|]*(\|op[^|]*)?$/.test(states[zoneEntityId('applied_block_marker', prefix, z.slug)]?.state ?? ''),
    )
    .map((z) => z.name);
}

/**
 * The provision input with its migration seeds and notes, from the registry
 * snapshot the plan is made against. Every buildDesired call that has a
 * snapshot goes through this, so the dry-run and the Apply seed identically.
 */
export function withModeSeeds<T extends { prefix: string; zones: Array<{ slug: string; name: string; modes?: readonly string[] }>; seasons: Array<{ key: string; name?: string }> }>(
  input: T,
  existing: ReadonlyArray<{ id: string; week?: SeedWeek; season?: { zone: string; key: string } }>,
): T & { seedWeeks: ModeSeeds['seedWeeks']; seedNotes: string[] } {
  const live = new Map<string, SeedWeek>();
  for (const e of existing) if (e.week) live.set(e.id, e.week);
  // A current engine watches its own mode schedules: those are not old seasons.
  const named = new Set<string>([...MODE_KEYS, ...input.seasons.map((s) => String(s.key))]);
  const gone = new Map<string, Set<string>>();
  for (const { season } of existing)
    if (season && !named.has(season.key)) gone.set(season.zone, (gone.get(season.zone) ?? new Set()).add(season.key));
  const { seedWeeks, notes } = modeSeeds(live, input.prefix, input.zones, input.seasons, gone);
  return { ...input, seedWeeks, seedNotes: notes };
}
