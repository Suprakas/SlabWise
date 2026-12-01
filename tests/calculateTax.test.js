import { describe, expect, it } from 'vitest';
import { calculateRegime, compareRegimes } from '../src/lib/calculateTax';
import { NEW_REGIME, OLD_REGIME } from '../src/data/taxRules';

// Every expected number below was worked out by hand from the FY 2026-27 slabs.
const salaryOnly = (salary) => ({ salary, otherIncome: 0 });

describe('new regime', () => {
  it('makes income up to ₹12 lakh tax-free through the 87A rebate', () => {
    // ₹12,75,000 − ₹75,000 standard deduction = ₹12,00,000 taxable
    const result = calculateRegime(salaryOnly(1_275_000), NEW_REGIME);

    expect(result.taxableIncome).toBe(1_200_000);
    expect(result.taxOnSlabs).toBe(60_000); // 0 + 20,000 + 40,000
    expect(result.rebate).toBe(60_000);
    expect(result.totalTax).toBe(0);
  });

  it('charges slab tax plus 4% cess above the rebate limit', () => {
    // ₹14,25,000 taxable: 20,000 + 40,000 + 33,750 = 93,750, cess 3,750
    const result = calculateRegime(salaryOnly(1_500_000), NEW_REGIME);

    expect(result.taxableIncome).toBe(1_425_000);
    expect(result.taxOnSlabs).toBe(93_750);
    expect(result.totalTax).toBe(97_500);
  });

  it('applies marginal relief just above ₹12 lakh', () => {
    // ₹12,10,000 taxable: slab tax 61,500 is capped at the ₹10,000 above the limit
    const result = calculateRegime(salaryOnly(1_285_000), NEW_REGIME);

    expect(result.taxableIncome).toBe(1_210_000);
    expect(result.marginalRelief).toBe(51_500);
    expect(result.totalTax).toBe(10_400); // 10,000 + 4% cess
  });
});

describe('old regime', () => {
  it('subtracts HRA and capped deductions before applying slabs', () => {
    const inputs = {
      salary: 1_000_000,
      otherIncome: 0,
      basic: 400_000,
      hraReceived: 120_000,
      rentPaid: 115_000, // HRA exemption = min(1,20,000, 75,000, 2,00,000) = 75,000
      metro: true,
      sec80C: 200_000, // only 1,50,000 counts
      sec80DSelf: 25_000,
    };
    // 10,00,000 − 50,000 − 75,000 − 1,50,000 − 25,000 = 7,00,000 taxable
    const result = calculateRegime(inputs, OLD_REGIME);

    expect(result.deductions.items.hraExemption).toBe(75_000);
    expect(result.deductions.items.sec80C).toBe(150_000);
    expect(result.taxableIncome).toBe(700_000);
    expect(result.totalTax).toBe(54_600); // 52,500 + 2,100 cess

    // New regime ignores these deductions but is still cheaper here.
    const comparison = compareRegimes(inputs);
    expect(comparison.winner).toBe('new');
    expect(comparison.difference).toBe(54_600);
  });

  it('gives a full rebate when taxable income is ₹5 lakh or less', () => {
    const result = calculateRegime(salaryOnly(550_000), OLD_REGIME);

    expect(result.taxableIncome).toBe(500_000);
    expect(result.taxOnSlabs).toBe(12_500);
    expect(result.totalTax).toBe(0);
  });
});
