import { CalendarIcon, PercentIcon, ReceiptIcon, WalletIcon } from './Icons';
import { formatPercent, formatRupees } from '../lib/format';

/** Four headline numbers for the regime with the lower tax. */
export default function StatTiles({ best }) {
  const monthlyAfterTax = (best.grossIncome - best.totalTax) / 12;

  const tiles = [
    { label: 'Taxable income', value: formatRupees(best.taxableIncome), Icon: WalletIcon, tone: 'bg-indigo-50 text-indigo-700' },
    { label: 'Tax payable', value: formatRupees(best.totalTax), Icon: ReceiptIcon, tone: 'bg-rose-50 text-rose-700' },
    { label: 'Effective rate', value: formatPercent(best.effectiveRate), Icon: PercentIcon, tone: 'bg-violet-50 text-violet-700' },
    { label: 'Monthly after tax', value: formatRupees(monthlyAfterTax), Icon: CalendarIcon, tone: 'bg-emerald-50 text-emerald-700' },
  ];

  return (
    <div>
      <p className="mb-2 text-sm text-slate-500">With the {best.regimeName.toLowerCase()}:</p>
      <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {tiles.map(({ label, value, Icon, tone }) => (
          <div key={label} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <span className={`mb-3 inline-flex rounded-lg p-2 ${tone}`}>
              <Icon />
            </span>
            <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">{label}</dt>
            <dd className="mt-1 text-lg font-bold tabular-nums text-slate-900">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
