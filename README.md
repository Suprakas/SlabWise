# SlabWise

**Know your tax, slab by slab.** Compare India's old and new income tax regimes for **FY 2026-27** and see which one saves you more, with a slab-by-slab breakdown.

**Live demo:** _add your Netlify/Vercel link here_

![SlabWise screenshot](docs/screenshot.png)

## Features

- Old vs new regime side by side: taxable income, slab tax, 87A rebate, marginal relief, 4% cess, total tax and effective rate
- Savings card with an animated amount, monthly savings and % less tax
- Quick-stats tiles: taxable income, tax payable, effective rate, monthly income after tax
- Salary preset chips (₹6L–₹50L) and a slider that stay in sync with the typed input
- Old-regime deductions with legal caps: HRA exemption (metro/non-metro), 80C, 80D, 80CCD(1B) NPS, home-loan interest
- Colour-coded regimes (amber = old, teal = new) across cards, chart and tables
- Heat-map slab tables with fill bars, and a stacked chart (income tax + cess)
- Inputs stored in the URL, so a copied link (or a refresh) restores the same result
- Indian number formatting (₹12,75,000)
- Keyboard accessible: labelled inputs, a real disclosure button for deductions, verdict announced to screen readers
- Responsive from 360 px phones to desktop

## Tech stack

React 19 · Vite · JavaScript · Tailwind CSS v4 · Chart.js (react-chartjs-2) · Inter font (Fontsource) · Vitest + React Testing Library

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
  data/regimeTheme.js     colours per regime + author links
  hooks/useUrlState.js    state that is mirrored in the URL
  hooks/useCountUp.js     animated numbers with requestAnimationFrame
  components/             form, result cards, slab tables, chart
tests/calculateTax.test.js
```

## Interesting problems solved

- **Marginal relief.** Just above ₹12 lakh taxable income in the new regime, the slab tax can be bigger than the extra income. The law caps the tax at the income above ₹12 lakh; `applyRebate()` handles this and the test checks a ₹12,10,000 case (tax ₹10,400, not ₹63,960).
- **Rules separate from logic.** Every number from the Budget lives in `taxRules.js`, so next year's changes don't touch the calculation code.
- **Animated savings without hurting accessibility.** `useCountUp` animates with `requestAnimationFrame`, cancels on change or unmount, and skips the animation for reduced-motion users. Screen readers get one plain sentence instead of every in-between number.
- **Derived results.** Results are computed from inputs with `useMemo` instead of being stored in state, so they can never go out of sync.

## Scope

Resident individuals below 60 with salary and other income. Capital gains and surcharge (income above ₹50 lakh) are not calculated. This is an estimate for comparison, not tax advice. Rates checked as of 1 December 2026.
