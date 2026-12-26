// Prints a Home Assistant template that renders the GENERATED room-control
// decision for every behaviour scenario and reports where it differs from
// decideRoom(). Paste it into Developer tools > Template (read-only):
//   npx tsx scripts/room-parity.ts
// Expected output: "checked N mismatches:" with nothing after it.
import { roomDecisionTemplate } from '../src/lib/automation-payloads';
import { decideRoom, type RoomInput } from '../src/lib/room-control';
import { BASE, SCENARIOS } from '../tests/fixtures/room-scenarios';

const lit = (v: unknown): string => JSON.stringify(v).replace(/([:[,])null/g, '$1none');
const diff = (a: object, b: object): Record<string, unknown> =>
  Object.fromEntries(Object.entries(a).filter(([k, v]) => JSON.stringify(v) !== JSON.stringify((b as Record<string, unknown>)[k])));

const cases = SCENARIOS.map((s) => {
  const inp: RoomInput = { ...BASE, ...s.in };
  const o = decideRoom(inp);
  const fresh = Object.keys(inp.st).length === 0;
  const { st, ...over } = diff(inp, BASE) as { st?: unknown };
  void st;
  const exp = [o.write, o.cmd, o.st.x ?? '', o.st.b ?? null, o.st.c ?? null, o.st.ok ?? null, o.st.n ?? null, o.st.fb ?? null, o.st.l ?? null, o.st.r ?? null, o.hand ? [o.hand.h, o.hand.c] : null];
  const floats = s.floats ? ['blk_h', 'blk_c', 'lo', 'hi', 'sp'] : [];
  return [over, fresh ? 0 : diff(inp.st, BASE.st), exp, floats];
});

const body = roomDecisionTemplate('F').replace(/\{\{ dict\(/g, '{% set out = dict(').replace(/\) \}\}/g, ') %}');

console.log(
  `{% set base0 = ${lit(BASE)} %}{% set cases = ${lit(cases)} %}{% set bad = namespace(v=[]) %}` +
    '{% for o, os, e, fl in cases %}' +
    '{% set inp = dict(base0, **o) %}{% set inp = dict(inp, st=({} if os == 0 else dict(base0.st, **os))) %}' +
    '{% for k in fl %}{% if inp[k] is not none %}{% set inp = dict(inp, **{k: inp[k] | float}) %}{% endif %}{% endfor %}' +
    body +
    "{% set h = [out.hand.h, out.hand.c] if out.hand is not none else none %}" +
    "{% set got = [out.write, out.cmd, out.st.get('x') or '', out.st.get('b'), out.st.get('c'), out.st.get('ok'), out.st.get('n'), out.st.get('fb'), out.st.get('l'), out.st.get('r'), h] %}" +
    '{% if got != e %}{% set bad.v = bad.v + [[loop.index0, got, e]] %}{% endif %}' +
    '{% endfor %}checked {{ cases | length }} mismatches: {{ bad.v if bad.v else "" }}',
);
