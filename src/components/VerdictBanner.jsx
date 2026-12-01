import { formatRupees } from '../lib/format';

export default function VerdictBanner({ winner, difference, hasIncome }) {
  let message = 'Enter your salary to compare the two regimes.';
  let tone = 'border-slate-200 bg-white text-slate-700';

  if (hasIncome && winner === 'same') {
    message = 'Both regimes cost you the same.';
  } else if (hasIncome) {
    const name = winner === 'new' ? 'New regime' : 'Old regime';
    message = `${name} saves you ${formatRupees(difference)} this year.`;
    tone = 'border-emerald-200 bg-emerald-50 text-emerald-900';
  }

  return (
    <div aria-live="polite" className={`rounded-2xl border px-5 py-4 text-lg font-semibold ${tone}`}>
      {message}
    </div>
  );
}
