import { HRA_BASIC_SHARE, HRA_RENT_OFFSET } from '../data/taxRules';

/**
 * HRA exemption is the lowest of:
 * 1. HRA actually received
 * 2. Rent paid minus 10% of basic pay
 * 3. 50% of basic (metro) or 40% (non-metro)
 * All amounts are yearly.
 */
export function calculateHraExemption({ basic, hraReceived, rentPaid, metro }) {
  if (!hraReceived || !rentPaid) return 0;

  const rentMinusTenPercent = rentPaid - HRA_RENT_OFFSET * basic;
  const basicShare = (metro ? HRA_BASIC_SHARE.metro : HRA_BASIC_SHARE.nonMetro) * basic;

  const exemption = Math.min(hraReceived, rentMinusTenPercent, basicShare);
  return Math.max(0, Math.round(exemption));
}
