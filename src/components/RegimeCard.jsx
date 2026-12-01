import { REGIME_THEME } from '../data/regimeTheme';
import { formatPercent, formatRupees } from '../lib/format';

function Row({ label, value }) {
  return (
    <div className="flex justify-between gap-4 py-1.5">
      <dt className="text-slate-600">{label}</dt>
      <dd className="tabular-nums text-slate-800">{value}</dd>
    </div>
  );
}

export default function RegimeCard({ result, isWinner }) {
  const theme = REGIME_THEME[result.regimeId];
  const minus = (amount) => (amount > 0 ? `− ${formatRupees(amount)}` : formatRupees(0));

  return (
    <article
      aria-labelledby={`${result.regimeId}-heading`}
      className={`overflow-hidden rounded-2xl bg-white shadow-sm transition-shadow hover:shadow-md ${
        isWinner ? `${theme.ring} shadow-lg` : 'border border-slate-200'
      }`}
    >
      <div className={`h-1.5 ${theme.strip}`} aria-hidden="true" />
      <div className="p-5">
        <header className="mb-3 flex items-center justify-between gap-2">
          <h3 id={`${result.regimeId}-heading`} className="flex items-center gap-2 text-base font-semibold text-slate-900">
            <span className={`h-2.5 w-2.5 rounded-full ${theme.dot}`} aria-hidden="true" />
            {result.regimeName}
          </h3>
          {isWinner && (
            <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${theme.badge}`}>
              <span aria-hidden="true">🏆 </span>Lower tax
            </span>
          )}
        </header>

        <dl className="divide-y divide-slate-100 text-sm">
          <Row label="Gross income" value={formatRupees(result.grossIncome)} />
          <Row label="Standard deduction" value={minus(result.standardDeduction)} />
          {result.deductions.total > 0 && <Row label="Deductions" value={minus(result.deductions.total)} />}
          <Row label="Taxable income" value={formatRupees(result.taxableIncome)} />
          <Row label="Tax on slabs" value={formatRupees(result.taxOnSlabs)} />
          {result.rebate > 0 && <Row label="Rebate (87A)" value={minus(result.rebate)} />}
          {result.marginalRelief > 0 && <Row label="Marginal relief" value={minus(result.marginalRelief)} />}
          <Row label="Cess (4%)" value={formatRupees(result.cess)} />
          <Row label="Effective tax rate" value={formatPercent(result.effectiveRate)} />
        </dl>

        <div className={`mt-4 flex items-center justify-between rounded-xl px-4 py-3 ${theme.totalBox}`}>
          <span className={`font-semibold ${theme.heading}`}>Total tax</span>
          <span className="text-2xl font-bold tabular-nums text-slate-900">{formatRupees(result.totalTax)}</span>
        </div>

        {result.surchargeNotIncluded && (
          <p className="mt-3 rounded-lg bg-amber-50 p-2 text-xs text-amber-800">
            Taxable income is above ₹50 lakh, so a surcharge also applies. It isn't included here.
          </p>
        )}
      </div>
    </article>
  );
}
