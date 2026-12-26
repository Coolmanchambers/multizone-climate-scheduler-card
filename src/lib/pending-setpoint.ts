// +/- taps count from what the card last asked for, not from what the thermostat
// last reported: a cloud thermostat reports a change seconds later, and every tap
// in between used to resend the same number (10 taps moved a Nest 4 degrees).
// Pure functions; the card holds the one pending value and sends it.

import type { ClimateSummary } from '../ha-adapter';

/** Taps are sent once they pause this long. */
export const SEND_DELAY_MS = 1_000;
/** A sent value the thermostat never reports is forgotten after this long. */
export const PENDING_MS = 30_000;

export interface PendingSet {
  entity: string;
  /** the hvac mode the value was made for */
  mode: string;
  /** the applied-block marker at the tap: a new block ends the value */
  marker?: string;
  setpoint: number | null;
  targetLow: number | null;
  targetHigh: number | null;
  /** ms of the last tap, then of the send */
  at: number;
  /** sent and waiting for the thermostat to report it */
  sent?: boolean;
}

// Only the fields that were sent; a converted unit can report 22.500000000000004.
const near = (a: number | null, b: number | null): boolean => a !== null && b !== null && Math.abs(a - b) < 0.05;
const reports = (s: ClimateSummary, p: PendingSet): boolean =>
  p.setpoint !== null ? near(s.setpoint, p.setpoint) : near(s.targetLow, p.targetLow) && near(s.targetHigh, p.targetHigh);

/** Whether a pending value still stands: same thermostat and mode, not yet reported, not too old. */
export function pendingLive(s: ClimateSummary, p: PendingSet | null | undefined, entity: string, now: number): p is PendingSet {
  return !!p && p.entity === entity && p.mode === s.mode && now - p.at <= PENDING_MS && !reports(s, p);
}

/** The summary with a standing pending value in place of the reported targets. */
export function withPending(s: ClimateSummary, p: PendingSet | null | undefined, entity: string, now: number): ClimateSummary {
  if (!pendingLive(s, p, entity, now)) return s;
  return p.setpoint !== null ? { ...s, setpoint: p.setpoint } : { ...s, targetLow: p.targetLow, targetHigh: p.targetHigh };
}
