// All tax numbers live here. When the Budget changes the rules,
// this is the only file that should need editing.

export const TAX_YEAR = 'FY 2026-27 (AY 2027-28)';
export const RATES_AS_OF = '1 December 2026';

export const CESS_RATE = 0.04; // Health & education cess on tax after rebate

// Surcharge applies above ₹50 lakh. This app does not calculate it.
export const SURCHARGE_THRESHOLD = 5_000_000;

export const NEW_REGIME = {
  id: 'new',
  name: 'New regime',
  standardDeduction: 75_000,
  allowsDeductions: false,
  slabs: [
    { upTo: 400_000, rate: 0 },
    { upTo: 800_000, rate: 0.05 },
    { upTo: 1_200_000, rate: 0.1 },
    { upTo: 1_600_000, rate: 0.15 },
    { upTo: 2_000_000, rate: 0.2 },
    { upTo: 2_400_000, rate: 0.25 },
    { upTo: Infinity, rate: 0.3 },
  ],
  rebate: {
    incomeLimit: 1_200_000,
    maxRebate: 60_000,
    // Just above ₹12 lakh, tax can't be more than the income above ₹12 lakh.
    marginalRelief: true,
  },
};

export const OLD_REGIME = {
  id: 'old',
  name: 'Old regime',
  standardDeduction: 50_000,
  allowsDeductions: true,
  // Slabs for individuals below 60 years.
  slabs: [
    { upTo: 250_000, rate: 0 },
    { upTo: 500_000, rate: 0.05 },
    { upTo: 1_000_000, rate: 0.2 },
    { upTo: Infinity, rate: 0.3 },
  ],
  rebate: {
    incomeLimit: 500_000,
    maxRebate: 12_500,
    marginalRelief: false,
  },
};

// Maximum amount of each deduction that counts (old regime only).
export const DEDUCTION_LIMITS = {
  sec80C: 150_000,
  sec80DSelf: 25_000, // self, spouse, children (below 60)
  sec80DParents: 50_000, // parents (₹25,000 if below 60, ₹50,000 if senior)
  sec80CCD1B: 50_000, // additional NPS contribution
  homeLoanInterest: 200_000, // self-occupied house
};

// HRA exemption: share of basic pay allowed, by city type.
export const HRA_BASIC_SHARE = { metro: 0.5, nonMetro: 0.4 };
export const HRA_RENT_OFFSET = 0.1; // rent paid minus 10% of basic
