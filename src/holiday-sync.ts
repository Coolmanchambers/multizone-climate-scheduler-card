// Item 63: keeps a zone x season's HOLIDAY schedule in step with the main
// schedule for the derived sources (everything but Custom). The engine can
// only read a schedule entity's current block, so "follow the weekend rows on
// a holiday" is realised by a real schedule entity that holds a copy of those
// rows - and a copy is only right while somebody keeps it right. That is this
// module: called after every Save of a main schedule, after Apply, when the
// zone's source select changes, and as a drift check when the gear settings open.
//
// Reads are STRICT (a schedule that cannot be read is never written from a
// guess - the daypart editor's QA finding 1), writes happen only when the
// derived week differs from what is stored, and Custom is never touched.
import type { HassLike } from './ha-types';
import { zoneEntityId, zoneHolidayScheduleId, zoneScheduleId } from './lib/naming';
import { deriveHolidayWeek, isDerivedSource, weeksMatch, HOLIDAY_CUSTOM, HOLIDAY_DEFAULT } from './lib/holiday';
import type { Week } from './lib/schedule-view';

export type HolidaySyncOutcome =
  | { status: 'written'; id: string }
  | { status: 'unchanged'; id: string }
  | { status: 'custom'; id: string }
  | { status: 'absent'; id: string }
  | { status: 'error'; id: string; error: string };

const DAY_KEYS = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'] as const;

function weekOf(item: Record<string, unknown>): Week {
  const week: Week = {};
  for (const d of DAY_KEYS) if (Array.isArray(item[d])) week[d] = item[d] as Week[typeof d];
  return week;
}

/**
 * Sync ONE zone x season holiday schedule from its main schedule.
 *
 * `source` is the zone's holiday_source select state (read by the caller from
 * hass.states so the same value drives the whole batch). A Custom source, or
 * anything that is not a known source, is left alone: the rows are the
 * user's. A missing holiday entity (not provisioned yet) is `absent`.
 */
export async function syncHolidaySchedule(
  hass: HassLike,
  prefix: string,
  zoneSlug: string,
  seasonKey: string,
  source: string,
): Promise<HolidaySyncOutcome> {
  const holId = zoneHolidayScheduleId(prefix, zoneSlug, seasonKey);
  const mainId = zoneScheduleId(prefix, zoneSlug, seasonKey);
  if (!isDerivedSource(source)) return { status: 'custom', id: holId };
  if (!hass.callWS) return { status: 'error', id: holId, error: 'Home Assistant connection unavailable.' };
  try {
    // Existence comes from the LIVE list, not the hass snapshot: right after
    // Apply the snapshot predates the objects it just created (QA reviewer
    // A, m4), and a twin missing from the list is simply not provisioned.
    const items = (await hass.callWS({ type: 'schedule/list' })) as Array<Record<string, unknown>>;
    const main = items.find((i) => i.id === mainId.split('.')[1]);
    const hol = items.find((i) => i.id === holId.split('.')[1]);
    if (!hol) return { status: 'absent', id: holId };
    if (!main) throw new Error(`the season schedule (${mainId}) could not be read`);
    const derived = deriveHolidayWeek(weekOf(main), source);
    if (!derived) return { status: 'custom', id: holId };
    if (weeksMatch(derived, weekOf(hol))) return { status: 'unchanged', id: holId };
    const payload: Record<string, unknown> = {
      type: 'schedule/update',
      schedule_id: String(hol.id),
      name: String(hol.name ?? holId.split('.')[1]),
    };
    for (const d of DAY_KEYS) payload[d] = derived[d] ?? [];
    await hass.callWS(payload);
    return { status: 'written', id: holId };
  } catch (e) {
    return { status: 'error', id: holId, error: e instanceof Error ? e.message : String(e) };
  }
}

/**
 * Sync every zone x season pair given. Sources are read from hass.states
 * (the zone's holiday_source select); a zone without the select is skipped
 * (feature not provisioned). Pairs run sequentially - each one lists the
 * schedules, and the list is what a second device could be editing.
 */
export async function syncHolidaySchedules(
  hass: HassLike,
  prefix: string,
  pairs: Array<{ zone: string; season: string }>,
): Promise<HolidaySyncOutcome[]> {
  const out: HolidaySyncOutcome[] = [];
  for (const { zone, season } of pairs) {
    // A select missing from the snapshot right after Apply was just created
    // at Home Assistant's default = options[0] = HOLIDAY_DEFAULT; the sync
    // then finds out from the live list whether the twin exists.
    const source = hass.states[zoneEntityId('holiday_source', prefix, zone)]?.state ?? HOLIDAY_DEFAULT;
    out.push(await syncHolidaySchedule(hass, prefix, zone, season, source));
  }
  return out;
}

/** One line for a log or notice: "2 holiday schedules updated, 4 unchanged". */
export function describeHolidaySync(outcomes: HolidaySyncOutcome[]): string | null {
  const written = outcomes.filter((o) => o.status === 'written').length;
  const unchanged = outcomes.filter((o) => o.status === 'unchanged').length;
  const custom = outcomes.filter((o) => o.status === 'custom').length;
  const errors = outcomes.filter((o): o is Extract<HolidaySyncOutcome, { status: 'error' }> => o.status === 'error');
  if (!written && !unchanged && !custom && !errors.length) return null;
  const parts: string[] = [];
  if (written) parts.push(`${written} holiday schedule${written === 1 ? '' : 's'} updated`);
  if (unchanged) parts.push(`${unchanged} unchanged`);
  if (custom) parts.push(`${custom} ${HOLIDAY_CUSTOM.toLowerCase()} (left as edited)`);
  if (errors.length) parts.push(`${errors.length} could not be synced: ${errors.map((e) => e.error).join('; ')}`);
  return parts.join(', ');
}
