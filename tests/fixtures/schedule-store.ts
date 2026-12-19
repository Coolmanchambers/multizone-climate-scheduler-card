// Wraps a fake hass.callWS so schedule helpers behave like Home Assistant's
// storage collection: create stores the days, update merges them, list returns
// them (after any items the wrapped fake lists itself), delete removes them.
// The executor reads every created schedule back (contract v2, delete safety).
import type { HassLike } from '../../src/ha-types';

type CallWS = NonNullable<HassLike['callWS']>;

export function withScheduleStore(inner: CallWS, stored = new Map<string, Record<string, unknown>>()): CallWS {
  return (async (msg: Record<string, unknown>) => {
    const t = String(msg.type);
    const res = await inner(msg as never);
    if (t === 'schedule/create') {
      const { type: _t, ...body } = msg;
      const id = String((res as { id?: unknown } | undefined)?.id ?? msg.name);
      stored.set(id, { ...body, id });
    } else if (t === 'schedule/update') {
      const id = String(msg.schedule_id);
      const { type: _t, schedule_id: _s, ...body } = msg;
      if (stored.has(id)) stored.set(id, { ...stored.get(id)!, ...body });
    } else if (t === 'schedule/delete') {
      stored.delete(String(msg.schedule_id));
    } else if (t === 'schedule/list') {
      const base = Array.isArray(res) ? (res as Array<Record<string, unknown>>) : [];
      return [...base.filter((b) => !stored.has(String(b.id))), ...stored.values()];
    }
    return res;
  }) as CallWS;
}
