import { REGIME_THEME } from '../data/regimeTheme';
import { formatRupees, formatSlabRange } from '../lib/format';

// How full a slab is (0–1). The top slab has no upper limit, so it shows full once used.
function slabFill({ from, to, amountInSlab }) {
  if (amountInSlab === 0) return 0;
  if (to === Infinity) return 1;
  return amountInSlab / (to - from);
}

export default function SlabTable({ result }) {
  const theme = REGIME_THEME[result.regimeId];

  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
      <table className="w-full text-sm">
        <caption className="px-4 pt-4 text-left font-semibold text-slate-800">
          <span className="flex items-center gap-2">
            <span className={`h-2.5 w-2.5 rounded-full ${theme.dot}`} aria-hidden="true" />
            {result.regimeName}: tax by slab
          </span>
        </caption>
        <thead>
          <tr className="text-left text-xs uppercase tracking-wide text-slate-500">
            <th scope="col" className="px-4 py-2 font-medium">Slab</th>
            <th scope="col" className="px-4 py-2 font-medium">Rate</th>
            <th scope="col" className="px-4 py-2 text-right font-medium">Income in slab</th>
            <th scope="col" className="px-4 py-2 text-right font-medium">Tax</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {result.slabBreakdown.map((slab) => {
            const unused = slab.amountInSlab === 0;
            const pill = theme.ratePills[Math.round(slab.rate / 0.05)];
            return (
              <tr key={slab.from} className={unused ? 'text-slate-400' : 'text-slate-800'}>
                <th scope="row" className="px-4 py-2.5 text-left font-normal">
                  {formatSlabRange(slab.from, slab.to)}
                </th>
                <td className="px-4 py-2.5">
                  <span className={`inline-block min-w-12 rounded-full px-2 py-0.5 text-center text-xs font-semibold ${unused ? 'bg-slate-50 text-slate-400' : pill}`}>
                    {Math.round(slab.rate * 100)}%
                  </span>
                </td>
                <td className="px-4 py-2.5 text-right">
                  <span className="tabular-nums">{formatRupees(slab.amountInSlab)}</span>
                  <span className="ml-auto mt-1 block h-1.5 w-full max-w-32 overflow-hidden rounded-full bg-slate-100" aria-hidden="true">
                    <span className={`block h-full rounded-full ${theme.bar}`} style={{ width: `${slabFill(slab) * 100}%` }} />
                  </span>
                </td>
                <td className="px-4 py-2.5 text-right font-medium tabular-nums">{formatRupees(slab.tax)}</td>
              </tr>
            );
          })}
        </tbody>
        <tfoot>
          <tr className="border-t border-slate-200 font-semibold text-slate-900">
            <th scope="row" colSpan={3} className="px-4 py-3 text-left">Tax before rebate and cess</th>
            <td className="px-4 py-3 text-right tabular-nums">{formatRupees(result.taxOnSlabs)}</td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
