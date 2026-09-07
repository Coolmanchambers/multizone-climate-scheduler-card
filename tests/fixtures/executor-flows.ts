/**
 * Item 38 remainder: executor Jinja goldens.
 *
 * The template / history_stats / statistics sensors are NOT automations: their
 * bodies are written once at creation by `provision-exec.ts` through config
 * flows, never signed, never compared, never regenerated. Until now nothing
 * outside `provision-exec.test.ts`'s spot checks pinned what those flows carry,
 * so a changed running-sensor template, a mirror that stopped mirroring, or a
 * next-block regex that stopped anchoring would have shipped silently.
 *
 * This drives the REAL executor (not a transcription - the 0.7.7 adversary
 * showed a mirror can drift from its source) over every template/stats create
 * the differ desires for a config, with a capturing hass that answers the
 * flow protocol the way Home Assistant does, and returns what each flow was
 * fed, keyed by the CONTRACT entity id the executor renamed it to.
 */
import { buildDesired, plan, type ProvisionInput } from '../../src/lib/provisioning';
import { executePlan, execContextFor } from '../../src/provision-exec';
import type { HassLike } from '../../src/ha-types';

export interface CapturedFlow {
  handler: string;
  /** the template flow's menu choice; null for history_stats/statistics */
  menu: string | null;
  fields: Record<string, unknown>;
}

const slug = (n: string) => n.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');

/** Every field name any executor flow may send - the fake form asks for all of them at once. */
const FIELDS = [
  'name',
  'state',
  'device_class',
  'unit_of_measurement',
  'state_class',
  'entity_id',
  'type',
  'start',
  'end',
  'state_characteristic',
  'sampling_size',
  'max_age',
  'keep_last_sample',
  'percentile',
  'precision',
  // trend (item 66)
  'attribute',
  'invert',
  'max_samples',
  'min_gradient',
  'min_samples',
  'sample_duration',
];

export async function captureFlows(
  input: ProvisionInput,
  states: HassLike['states'] = {},
): Promise<Record<string, CapturedFlow>> {
  const desired = buildDesired(input);
  const p = plan(desired, []);
  // Only the flow-created kinds; helpers, schedules and automations are
  // covered by the inventory goldens and the automation goldens.
  p.create = p.create.filter((a) => a.kind === 'template_sensor' || a.kind === 'stats_sensor');

  let flowN = 0;
  const flows = new Map<string, { handler: string; menu: string | null; fields: Record<string, unknown> }>();
  const entryOf = new Map<string, string>(); // flow id -> entry id
  const entityOf = new Map<string, string>(); // entry id -> current entity id
  const registry = new Map<string, string>(); // entity id -> entry id

  const hass: HassLike = {
    states,
    callService: async () => undefined,
    callWS: async (msg) => {
      const t = String(msg.type);
      if (t === 'config/entity_registry/get_entries') {
        const ids = (msg.entity_ids as string[]) ?? [];
        return Object.fromEntries(
          ids.map((id) => [id, registry.has(id) ? { config_entry_id: registry.get(id), labels: [] } : null]),
        );
      }
      if (t === 'config/entity_registry/update' && msg.new_entity_id) {
        const from = String(msg.entity_id);
        const to = String(msg.new_entity_id);
        const entry = registry.get(from);
        if (entry) {
          registry.delete(from);
          registry.set(to, entry);
          entityOf.set(entry, to);
        }
        return {};
      }
      return {};
    },
    callApi: async (method, path, data) => {
      if (method === 'POST' && path === 'config/config_entries/flow') {
        const id = `f${++flowN}`;
        const handler = String(data?.handler);
        flows.set(id, { handler, menu: null, fields: {} });
        return handler === 'template'
          ? { flow_id: id, type: 'menu', step_id: 'user' }
          : { flow_id: id, type: 'form', step_id: 'user', data_schema: FIELDS.map((name) => ({ name })) };
      }
      const m = path.match(/^config\/config_entries\/flow\/(f\d+)$/);
      if (m) {
        const id = m[1]!;
        const f = flows.get(id)!;
        if (data && 'next_step_id' in data) {
          f.menu = String(data.next_step_id);
          return { flow_id: id, type: 'form', step_id: f.menu, data_schema: FIELDS.map((name) => ({ name })) };
        }
        Object.assign(f.fields, data ?? {});
        const entryId = `e_${id}`;
        entryOf.set(id, entryId);
        const domain = f.menu === 'binary_sensor' || f.handler === 'trend' ? 'binary_sensor' : 'sensor';
        const entity = `${domain}.${slug(String(f.fields.name))}`;
        registry.set(entity, entryId);
        entityOf.set(entryId, entity);
        return { flow_id: id, type: 'create_entry', result: { entry_id: entryId } };
      }
      if (method === 'GET' && path.startsWith('states/')) return {};
      throw new Error(`unexpected ${method} ${path}`);
    },
  };

  const log: string[] = [];
  const res = await executePlan(hass, p, execContextFor(input, (l) => log.push(l)));
  if (!res.ok) throw new Error(`captureFlows: executor failed: ${log.join(' | ')}`);
  const out: Record<string, CapturedFlow> = {};
  for (const [id, f] of flows) {
    const entity = entityOf.get(entryOf.get(id)!)!;
    out[entity] = { handler: f.handler, menu: f.menu, fields: f.fields };
  }
  // Deterministic key order for the golden file.
  return Object.fromEntries(Object.entries(out).sort(([a], [b]) => a.localeCompare(b)));
}
