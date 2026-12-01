import { formatRupees, formatSlabRange } from '../lib/format';

export default function SlabTable({ result }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
      <table className="w-full text-sm">
        <caption className="px-4 pt-3 text-left font-semibold text-slate-800">
          {result.regimeName}: tax by slab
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
          {result.slabBreakdown.map((slab) => (
            <tr key={slab.from} className={slab.amountInSlab === 0 ? 'text-slate-400' : 'text-slate-800'}>
              <th scope="row" className="px-4 py-2 text-left font-normal">
                {formatSlabRange(slab.from, slab.to)}
              </th>
              <td className="px-4 py-2">{Math.round(slab.rate * 100)}%</td>
              <td className="px-4 py-2 text-right tabular-nums">{formatRupees(slab.amountInSlab)}</td>
              <td className="px-4 py-2 text-right tabular-nums">{formatRupees(slab.tax)}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr className="border-t border-slate-200 font-semibold text-slate-900">
            <th scope="row" colSpan={3} className="px-4 py-2 text-left">
              Tax before rebate and cess
            </th>
            <td className="px-4 py-2 text-right tabular-nums">{formatRupees(result.taxOnSlabs)}</td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
