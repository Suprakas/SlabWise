import { useCountUp } from '../hooks/useCountUp';
import { REGIME_THEME } from '../data/regimeTheme';
import { formatRupees } from '../lib/format';

/**
 * The headline result. The animated number is hidden from screen readers;
 * they get one plain sentence through aria-live instead.
 */
export default function SavingsCard({ winner, difference, higherTax, hasIncome }) {
  const animated = useCountUp(difference);

  if (!hasIncome || winner === 'same') {
    const message = hasIncome
      ? 'Both regimes cost you the same this year.'
      : 'Enter your salary to compare the two regimes.';
    return (
      <div aria-live="polite" className="rounded-2xl bg-linear-to-r from-slate-700 to-slate-600 p-6 text-white shadow-lg">
        <p className="text-lg font-semibold">{message}</p>
      </div>
    );
  }

  const theme = REGIME_THEME[winner];
  const percentLess = higherTax > 0 ? Math.round((difference / higherTax) * 100) : 0;
  const summary = `${theme.label} saves you ${formatRupees(difference)} this year.`;

  return (
    <div className={`rounded-2xl bg-linear-to-br ${theme.savingsGradient} p-6 text-white shadow-lg`}>
      <p className="sr-only" aria-live="polite">{summary}</p>

      <div aria-hidden="true">
        <p className="text-sm font-medium uppercase tracking-wider text-white/80">Best choice for you</p>
        <p className="mt-1 text-lg">
          You save with the <span className="font-semibold">{theme.label}</span>
        </p>
        <p className="mt-2 text-4xl font-bold tabular-nums sm:text-5xl">{formatRupees(animated)}</p>
        <div className="mt-4 flex flex-wrap gap-2 text-sm">
          <span className="rounded-full bg-white/15 px-3 py-1 ring-1 ring-white/25">
            {formatRupees(difference / 12)} per month
          </span>
          <span className="rounded-full bg-white/15 px-3 py-1 ring-1 ring-white/25">
            {percentLess}% less tax
          </span>
        </div>
      </div>
    </div>
  );
}
