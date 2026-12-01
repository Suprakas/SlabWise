import {
  CESS_RATE,
  DEDUCTION_LIMITS,
  NEW_REGIME,
  OLD_REGIME,
  SURCHARGE_THRESHOLD,
} from '../data/taxRules';
import { calculateHraExemption } from './hra';

/**
 * Tax on each slab, plus the total.
 * Returns every slab (even untouched ones) so the UI can show the full table.
 */
export function calculateSlabTax(taxableIncome, slabs) {
  let lowerLimit = 0;
  let total = 0;

  const breakdown = slabs.map(({ upTo, rate }) => {
    const amountInSlab = Math.max(0, Math.min(taxableIncome, upTo) - lowerLimit);
    const tax = amountInSlab * rate;
    const row = { from: lowerLimit, to: upTo, rate, amountInSlab, tax };
    total += tax;
    lowerLimit = upTo;
    return row;
  });

  return { total, breakdown };
}

/**
 * Section 87A rebate, plus marginal relief where the regime allows it.
 */
export function applyRebate(taxableIncome, tax, rebateRule) {
  const { incomeLimit, maxRebate, marginalRelief } = rebateRule;

  if (taxableIncome <= incomeLimit) {
    const rebate = Math.min(tax, maxRebate);
    return { rebate, marginalRelief: 0, taxAfterRebate: tax - rebate };
  }

  if (marginalRelief) {
    const incomeAboveLimit = taxableIncome - incomeLimit;
    if (tax > incomeAboveLimit) {
      return {
        rebate: 0,
        marginalRelief: tax - incomeAboveLimit,
        taxAfterRebate: incomeAboveLimit,
      };
    }
  }

  return { rebate: 0, marginalRelief: 0, taxAfterRebate: tax };
}

/**
 * Old-regime deductions, each capped at its legal limit.
 */
export function calculateDeductions(inputs) {
  const capped = (key) => Math.min(inputs[key] || 0, DEDUCTION_LIMITS[key]);

  const items = {
    hraExemption: calculateHraExemption(inputs),
    sec80C: capped('sec80C'),
    sec80DSelf: capped('sec80DSelf'),
    sec80DParents: capped('sec80DParents'),
    sec80CCD1B: capped('sec80CCD1B'),
    homeLoanInterest: capped('homeLoanInterest'),
  };

  const total = Object.values(items).reduce((sum, value) => sum + value, 0);
  return { items, total };
}

/**
 * Full calculation for one regime.
 */
export function calculateRegime(inputs, regime) {
  const salary = inputs.salary || 0;
  const otherIncome = inputs.otherIncome || 0;
  const grossIncome = salary + otherIncome;

  // Standard deduction only applies to salary, and never more than the salary.
  const standardDeduction = Math.min(regime.standardDeduction, salary);
  const deductions = regime.allowsDeductions
    ? calculateDeductions(inputs)
    : { items: {}, total: 0 };

  const taxableIncome = Math.max(0, grossIncome - standardDeduction - deductions.total);

  const slabTax = calculateSlabTax(taxableIncome, regime.slabs);
  const { rebate, marginalRelief, taxAfterRebate } = applyRebate(
    taxableIncome,
    slabTax.total,
    regime.rebate,
  );

  const cess = taxAfterRebate * CESS_RATE;
  const totalTax = Math.round(taxAfterRebate + cess);

  return {
    regimeId: regime.id,
    regimeName: regime.name,
    grossIncome,
    standardDeduction,
    deductions,
    taxableIncome,
    slabBreakdown: slabTax.breakdown,
    taxOnSlabs: Math.round(slabTax.total),
    rebate: Math.round(rebate),
    marginalRelief: Math.round(marginalRelief),
    cess: Math.round(cess),
    totalTax,
    effectiveRate: grossIncome > 0 ? totalTax / grossIncome : 0,
    surchargeNotIncluded: taxableIncome > SURCHARGE_THRESHOLD,
  };
}

/**
 * Both regimes side by side, plus which one is cheaper.
 */
export function compareRegimes(inputs) {
  const oldRegime = calculateRegime(inputs, OLD_REGIME);
  const newRegime = calculateRegime(inputs, NEW_REGIME);
  const difference = Math.abs(oldRegime.totalTax - newRegime.totalTax);

  let winner = 'same';
  if (oldRegime.totalTax < newRegime.totalTax) winner = 'old';
  if (newRegime.totalTax < oldRegime.totalTax) winner = 'new';

  return { oldRegime, newRegime, winner, difference };
}
