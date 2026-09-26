import { describe, it, expect } from 'vitest';
import { buildDesired, plan, actionable, type DesiredObject, type ExistingObject } from '../src/lib/provisioning';
import { canonicalInput, VARIANTS } from './fixtures/canonical-config';

/**
 * Runtime anomaly engine v2 (0.7.17) is a declared R3 spec change
 * (docs/config-compatibility.md): an install that applied 0.7.16 plans, on its
 * next dry-run, EXACTLY
 *   Creates: one runtime model blob + one expected-runtime sensor per zone
 *   Updates: the learning automation, and the alert automation where alerts are on
 *   Deletes: the k helper + the old expected sensor per zone, and cdd_base
 * and nothing else. The numbers below are what the changelog promises.
 */
function installedAt0716(desired: DesiredObject[], prefix: string, alertsWereOn: boolean): ExistingObject[] {
  const out: ExistingObject[] = [];
  for (const d of desired) {
    const spec = d.spec as Record<string, unknown>;
    if (d.kind === 'helper' && d.id.endsWith('_runtime_model')) {
      out.push({
        id: d.id.replace('input_text.', 'input_number.').replace(/_runtime_model$/, '_k'),
        kind: 'helper',
        spec: { name: String(spec.name).replace(/ runtime model$/, ' K'), min: 0, max: 10, step: 0.01 },
        managed: true,
      });
      continue;
    }
    if (d.kind === 'template_sensor' && d.id.endsWith('_runtime_expected')) {
      out.push({ id: d.id.replace(/_runtime_expected$/, '_expected_runtime'), kind: 'template_sensor', spec: { name: spec.name }, managed: true });
      continue;
    }
    if (d.kind === 'automation' && (d.id.endsWith('_runtime_learning') || d.id.endsWith('_runtime_alert'))) {
      out.push({ id: d.id, kind: 'automation', spec: { alias: spec.alias, sig: '9060cb64' }, managed: true });
      continue;
    }
    if (d.conditional) continue; // no weather entity on the canonical fixture: the outdoor pair was never created
    out.push({ id: d.id, kind: d.kind, spec: d.spec, managed: true });
  }
  out.push({
    id: `input_number.${prefix}_cdd_base`,
    kind: 'helper',
    spec: { name: 'Climate cdd base', min: 60, max: 80, step: 1, unit: '°F' },
    managed: true,
  });
  if (alertsWereOn && !out.some((o) => o.id === `automation:${prefix}_mzcs_runtime_alert`)) {
    out.push({
      id: `automation:${prefix}_mzcs_runtime_alert`,
      kind: 'automation',
      spec: { alias: 'Climate: runtime anomaly alert', sig: '34cfb90d' },
      managed: true,
    });
  }
  return out;
}

describe('engine v2 migration from a 0.7.16 install (declared R3 change)', () => {
  it('default install: 6 Creates, 2 Updates, 7 Deletes, nothing else', () => {
    const input = canonicalInput();
    const desired = buildDesired(input);
    const p = plan(desired, installedAt0716(desired, input.prefix, true));
    expect(p.create.map((a) => a.id).sort()).toEqual([
      'input_text.climate_zone_one_runtime_model',
      'input_text.climate_zone_three_runtime_model',
      'input_text.climate_zone_two_runtime_model',
      'sensor.climate_zone_one_runtime_expected',
      'sensor.climate_zone_three_runtime_expected',
      'sensor.climate_zone_two_runtime_expected',
    ]);
    expect(p.update.map((a) => a.id).sort()).toEqual([
      'automation:climate_mzcs_runtime_alert',
      'automation:climate_mzcs_runtime_learning',
    ]);
    expect(p.delete.map((a) => a.id).sort()).toEqual([
      'input_number.climate_cdd_base',
      'input_number.climate_zone_one_k',
      'input_number.climate_zone_three_k',
      'input_number.climate_zone_two_k',
      'sensor.climate_zone_one_expected_runtime',
      'sensor.climate_zone_three_expected_runtime',
      'sensor.climate_zone_two_expected_runtime',
    ]);
    expect(p.adopt).toEqual([]);
  });

  it('alerts switched off in the config but the 0.7.16 alert automation still installed: 6 / 1 / 8', () => {
    const v = VARIANTS.find((x) => x.name === 'anomaly-alerts-off')!;
    const input = canonicalInput(v.overrides);
    const desired = buildDesired(input);
    const p = plan(desired, installedAt0716(desired, input.prefix, true));
    expect(p.create).toHaveLength(6);
    expect(p.update.map((a) => a.id)).toEqual(['automation:climate_mzcs_runtime_learning']);
    expect(p.delete).toHaveLength(8);
    expect(p.delete.map((a) => a.id)).toContain('automation:climate_mzcs_runtime_alert');
  });

  it('the migration settles: applying the plan leaves nothing actionable', () => {
    const input = canonicalInput();
    const desired = buildDesired(input);
    const existing = installedAt0716(desired, input.prefix, true);
    const p = plan(desired, existing);
    // Apply in the differ's own terms: creates and updates become managed
    // objects with the desired spec; deletes vanish.
    const after: ExistingObject[] = existing
      .filter((e) => !p.delete.some((d) => d.id === e.id))
      .map((e) => {
        const u = p.update.find((x) => x.id === e.id);
        return u ? { ...e, spec: u.spec } : e;
      });
    for (const c of p.create) after.push({ id: c.id, kind: c.kind, spec: c.spec, managed: true });
    expect(actionable(plan(desired, after))).toEqual([]);
  });
});
