# SlabWise

**Know your tax, slab by slab.** Compare India's old and new income tax regimes for **FY 2026-27** and see which one saves you more, with a slab-by-slab breakdown.

**Live demo:** _add your Netlify/Vercel link here_

![SlabWise screenshot](docs/screenshot.png)

## Features

- Old vs new regime side by side: taxable income, slab tax, 87A rebate, marginal relief, 4% cess, total tax and effective rate
- Clear verdict: "New regime saves you ₹X this year"
- Old-regime deductions with legal caps: HRA exemption (metro/non-metro), 80C, 80D, 80CCD(1B) NPS, home-loan interest
- Slab-by-slab tables for both regimes and a comparison chart
- Inputs stored in the URL, so a copied link (or a refresh) restores the same result
- Indian number formatting (₹12,75,000)
- Keyboard accessible: labelled inputs, a real disclosure button for deductions, verdict announced to screen readers
- Responsive from 360 px phones to desktop

## Tech stack

React 19 · Vite · JavaScript · Tailwind CSS v4 · Chart.js (react-chartjs-2) · Vitest + React Testing Library

## Getting started

```bash
npm install
npm run dev     # http://localhost:5173
npm test        # run the unit tests
npm run build   # production build in dist/
```

## Project structure

```
src/
  data/taxRules.js        all slabs, limits and rates in one place
  lib/calculateTax.js     pure calculation functions (no React)
  lib/hra.js              HRA exemption rule
  lib/format.js           ₹ and % formatting
  hooks/useUrlState.js    state that is mirrored in the URL
  components/             form, result cards, slab tables, chart
tests/calculateTax.test.js
```

## Interesting problems solved

- **Marginal relief.** Just above ₹12 lakh taxable income in the new regime, the slab tax can be bigger than the extra income. The law caps the tax at the income above ₹12 lakh; `applyRebate()` handles this and the test checks a ₹12,10,000 case (tax ₹10,400, not ₹63,960).
- **Rules separate from logic.** Every number from the Budget lives in `taxRules.js`, so next year's changes don't touch the calculation code.
- **Derived results.** Results are computed from inputs with `useMemo` instead of being stored in state, so they can never go out of sync.

## Scope

Resident individuals below 60 with salary and other income. Capital gains and surcharge (income above ₹50 lakh) are not calculated. This is an estimate for comparison, not tax advice. Rates checked as of 1 December 2026.
