import { RATES_AS_OF, TAX_YEAR } from '../data/taxRules';

export default function Footer() {
  return (
    <footer className="mx-auto max-w-6xl px-4 pb-10 pt-4 text-xs text-slate-500 sm:px-6">
      <p>
        Rates for {TAX_YEAR}, checked as of {RATES_AS_OF}. For resident individuals below 60 with
        salary and other income. Capital gains and surcharge are not included.
      </p>
      <p className="mt-1">This is an estimate for comparison, not tax advice.</p>
    </footer>
  );
}
