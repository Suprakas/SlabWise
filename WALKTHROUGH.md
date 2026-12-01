# SlabWise – study walkthrough

Read this before opening the code. Aim: be able to explain any file in an interview.

## 1. Run it (15 min)

```bash
npm install
npm run dev
npm test
```

Try these in the browser and check the numbers against the tests:
- Salary ₹12,75,000 → new regime tax ₹0
- Salary ₹15,00,000 → new regime tax ₹97,500
- Salary ₹12,85,000 → new regime tax ₹10,400 (marginal relief)

## 2. Read in this order (1–1.5 hrs)

Logic first, UI second.

| # | File | What to understand |
|---|---|---|
| 1 | `src/data/taxRules.js` | Every number from the Budget. Slabs are `{ upTo, rate }` objects; the last one is `Infinity`. |
| 2 | `src/lib/hra.js` | HRA exemption = the lowest of three amounts. |
| 3 | `src/lib/calculateTax.js` | The heart of the app. Read top to bottom: `calculateSlabTax` → `applyRebate` → `calculateDeductions` → `calculateRegime` → `compareRegimes`. |
| 4 | `tests/calculateTax.test.js` | Each test is one worked example. Re-do one on paper. |
| 5 | `src/lib/format.js` | `Intl.NumberFormat('en-IN')` gives lakh/crore grouping for free. |
| 6 | `src/hooks/useUrlState.js` | `useState` + `useEffect` that writes state to the query string. |
| 7 | `src/App.jsx` | Wires everything: URL state → `useMemo(compareRegimes)` → components. |
| 8 | `src/components/*` | Presentational components. Start with `MoneyInput`, then `DeductionsSection`, `RegimeCard`, `SlabTable`, `ComparisonChart`. |

## 3. How data flows

```
user types → MoneyInput.onChange(name, value)
          → App.handleChange → setInputs (useUrlState)
          → URL updated (replaceState)
          → useMemo recomputes compareRegimes(inputs)
          → RegimeCard / SlabTable / ComparisonChart / VerdictBanner re-render
```

There is only **one** piece of state: `inputs`. Everything on screen is calculated from it.

## 4. Key decisions (and the reasons you'd give)

- **Pure functions for tax logic.** No React inside `lib/`. Easy to test, easy to reuse (could run on a server unchanged).
- **Rules in config.** Next year only `taxRules.js` changes.
- **Derived state, not stored state.** Storing results would mean two sources of truth that can disagree. `useMemo` avoids recalculating unless `inputs` change.
- **`DEFAULT_INPUTS` defined outside the component.** `useUrlState` uses it in a `useEffect` dependency array; a new object each render would re-run the effect every time.
- **`replaceState`, not `pushState`.** Typing shouldn't fill the browser history with one entry per keystroke.
- **`useCallback` for `handleChange`.** Keeps the function identity stable across renders (useful if child components are memoised later).
- **Accessibility.** Every input has a `<label>`; hints are linked with `aria-describedby`; the deductions toggle is a `<button>` with `aria-expanded`/`aria-controls`; the verdict uses `aria-live="polite"`; the chart canvas has `role="img"` with a text summary, and the slab tables give the same data in accessible form.
- **Chart.js tree-shaking.** Only `BarElement`, `CategoryScale`, `LinearScale` and `Tooltip` are registered.

## 5. Make it yours (pick one, ~1 hr)

1. **Age option (below 60 / 60–80 / 80+).** Add age-wise old-regime slabs to `taxRules.js` (basic exemption ₹3 lakh for 60–80, ₹5 lakh for 80+; check current rules first), add a `<select>` to `IncomeForm`, pass the right slabs in `calculateRegime`, add one test.
2. **Monthly take-home.** Show `(salary − totalTax) / 12` for each regime in `RegimeCard`.
3. **Break-even hint.** "You'd need ₹X more in deductions for the old regime to win." Hint: increase deductions in a loop or solve it per slab.

## 6. Likely interview questions

1. Why compute results with `useMemo` instead of storing them in state?
2. Walk me through `useUrlState`. What happens on refresh? Why `replaceState`?
3. Explain marginal relief with the ₹12,10,000 example.
4. Why are the tax rules in a separate config file?
5. Why test the calculation functions rather than the UI?
6. How did you make the form accessible?
7. What would you change if the app had to support 10 tax years?
   (Answer idea: `taxRules` keyed by year, a year selector, same calculation code.)

## 7. Before you deploy

- Add a screenshot at `docs/screenshot.png` (or a GIF) for the README.
- Netlify: build command `npm run build`, publish directory `dist`.
- Put the live link at the top of the README.
