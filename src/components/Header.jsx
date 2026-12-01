import { TAX_YEAR } from '../data/taxRules';

export default function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6">
        <p className="text-sm font-medium text-indigo-600">{TAX_YEAR}</p>
        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">SlabWise</h1>
        <p className="mt-1 text-slate-600">
          Know your tax, slab by slab. See whether the old or new regime saves you more.
        </p>
      </div>
    </header>
  );
}
