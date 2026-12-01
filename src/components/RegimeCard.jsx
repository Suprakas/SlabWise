import { formatPercent, formatRupees } from '../lib/format';

function Row({ label, value, emphasis = false }) {
  return (
    <div className="flex justify-between gap-4 py-1.5">
      <dt className={emphasis ? 'font-semibold text-slate-900' : 'text-slate-600'}>{label}</dt>
      <dd className={`tabular-nums ${emphasis ? 'text-lg font-bold text-slate-900' : 'text-slate-800'}`}>
        {value}
      </dd>
    </div>
  );
}

export default function RegimeCard({ result, isWinner }) {
  const minus = (amount) => (amount > 0 ? `− ${formatRupees(amount)}` : formatRupees(0));

  return (
    <article
      aria-labelledby={`${result.regimeId}-heading`}
      className={`rounded-2xl border bg-white p-5 shadow-sm ${
        isWinner ? 'border-emerald-400 ring-1 ring-emerald-400' : 'border-slate-200'
      }`}
    >
      <header className="mb-3 flex items-center justify-between gap-2">
        <h3 id={`${result.regimeId}-heading`} className="text-base font-semibold text-slate-900">
          {result.regimeName}
        </h3>
        {isWinner && (
          <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800">
            Lower tax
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
        <Row label="Total tax" value={formatRupees(result.totalTax)} emphasis />
        <Row label="Effective tax rate" value={formatPercent(result.effectiveRate)} />
      </dl>

      {result.surchargeNotIncluded && (
        <p className="mt-3 rounded-lg bg-amber-50 p-2 text-xs text-amber-800">
          Taxable income is above ₹50 lakh, so a surcharge also applies. It isn't included here.
        </p>
      )}
    </article>
  );
}
