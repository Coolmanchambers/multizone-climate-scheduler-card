// The pre-Apply snapshot (contract v2, delete safety). Before an Apply that
// updates or deletes anything, the card reads every managed object's live
// configuration into one JSON file and downloads it; Apply refuses to run when
// the snapshot cannot be built. The format is documented in
// docs/apply-snapshot.md so the objects can be restored by hand.
import type { HassLike } from './ha-types';
import type { ExistingObject } from './lib/provisioning';
import { isNotFound } from './provision-exec';

export const SNAPSHOT_FORMAT = 'mzcs-apply-snapshot';

export interface SnapshotObject {
  /** Entity id, or `automation:<unique id>` for automations. */
  id: string;
  kind: ExistingObject['kind'];
  /** Storage collection item (helpers, schedules) or automation config, exactly as HA returned it. */
  config?: Record<string, unknown>;
  /** Live state and attributes (helpers, schedules, sensors). */
  state?: string | null;
  attributes?: Record<string, unknown>;
  /** Flow-created sensors: the owning config entry. */
  config_entry_id?: string;
  /** An automation with an entity but no stored config (YAML, or removed):
   * Apply never writes it, so there is nothing to restore. */
  not_stored?: true;
}

export interface ApplySnapshot {
  format: typeof SNAPSHOT_FORMAT;
  version: 1;
  created: string;
  card_version: string;
  prefix: string;
  /** The card's YAML config at Apply time. */
  card_config: unknown;
  objects: SnapshotObject[];
}

const COLLECTIONS = ['schedule', 'input_select', 'input_number', 'input_text', 'input_boolean', 'timer'];

/**
 * Every managed object in `existing`, read live. Throws on any read that
 * fails or comes back empty: a partial snapshot is not a restore point.
 */
export async function buildApplySnapshot(
  hass: HassLike,
  existing: ExistingObject[],
  meta: { prefix: string; cardVersion: string; cardConfig: unknown; now?: Date },
): Promise<ApplySnapshot> {
  const managed = existing.filter((e) => e.managed);
  const entityIds = managed.filter((e) => !e.id.startsWith('automation:')).map((e) => e.id);
  const registry = entityIds.length
    ? ((await hass.callWS!({ type: 'config/entity_registry/get_entries', entity_ids: entityIds })) as Record<
        string,
        { unique_id?: string; config_entry_id?: string } | null
      >)
    : {};
  const lists = new Map<string, Array<Record<string, unknown>>>();
  for (const domain of COLLECTIONS) {
    if (!entityIds.some((id) => id.startsWith(`${domain}.`))) continue;
    const items = await hass.callWS!({ type: `${domain}/list` });
    if (!Array.isArray(items)) throw new Error(`${domain}/list did not return a list`);
    lists.set(domain, items as Array<Record<string, unknown>>);
  }
  const objects: SnapshotObject[] = [];
  for (const e of managed) {
    if (e.id.startsWith('automation:')) {
      const uid = e.id.slice('automation:'.length);
      let config: Record<string, unknown>;
      try {
        config = (await hass.callApi!('GET', `config/automation/config/${uid}`)) as Record<string, unknown>;
      } catch (err) {
        // The executor keeps such an automation as it is (it "no longer exists").
        if (!isNotFound(err)) throw err;
        objects.push({ id: e.id, kind: e.kind, not_stored: true });
        continue;
      }
      if (!config || typeof config !== 'object') throw new Error(`${e.id} could not be read`);
      objects.push({ id: e.id, kind: e.kind, config });
      continue;
    }
    const domain = e.id.slice(0, e.id.indexOf('.'));
    const st = hass.states[e.id];
    const live = { state: st?.state ?? null, attributes: { ...(st?.attributes ?? {}) } };
    if (COLLECTIONS.includes(domain)) {
      const storageId = registry?.[e.id]?.unique_id ?? e.id.slice(domain.length + 1);
      const config = lists.get(domain)?.find((i) => i.id === storageId);
      if (!config) throw new Error(`${e.id} has no ${domain} storage item "${storageId}"`);
      objects.push({ id: e.id, kind: e.kind, config, ...live });
    } else {
      const entry = registry?.[e.id]?.config_entry_id;
      objects.push({ id: e.id, kind: e.kind, ...live, ...(entry ? { config_entry_id: entry } : {}) });
    }
  }
  return {
    format: SNAPSHOT_FORMAT,
    version: 1,
    created: (meta.now ?? new Date()).toISOString(),
    card_version: meta.cardVersion,
    prefix: meta.prefix,
    card_config: meta.cardConfig,
    objects,
  };
}

/** `mzcs-snapshot-<prefix>-<YYYYMMDD-HHMMSS>.json` (local time). */
export function snapshotFileName(s: ApplySnapshot, at: Date = new Date(s.created)): string {
  const p = (n: number) => String(n).padStart(2, '0');
  const stamp = `${at.getFullYear()}${p(at.getMonth() + 1)}${p(at.getDate())}-${p(at.getHours())}${p(at.getMinutes())}${p(at.getSeconds())}`;
  return `mzcs-snapshot-${s.prefix}-${stamp}.json`;
}
