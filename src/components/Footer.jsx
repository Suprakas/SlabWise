import { RATES_AS_OF, TAX_YEAR } from '../data/taxRules';
import { AUTHOR } from '../data/regimeTheme';

export default function Footer() {
  const links = [
    { label: 'GitHub', href: AUTHOR.github },
    { label: 'LinkedIn', href: AUTHOR.linkedin },
  ].filter((link) => link.href);

  return (
    <footer className="mt-6 border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="text-slate-600">
          Built by <span className="font-semibold text-slate-900">{AUTHOR.name}</span>
          {links.map((link) => (
            <span key={link.label}>
              {' · '}
              <a href={link.href} target="_blank" rel="noreferrer" className="font-medium text-violet-700 hover:underline">
                {link.label}
              </a>
            </span>
          ))}
        </p>
        <div className="text-xs text-slate-500 sm:text-right">
          <p>
            Rates for {TAX_YEAR}, checked as of {RATES_AS_OF}. Resident individuals below 60; capital
            gains and surcharge not included.
          </p>
          <p>An estimate for comparison, not tax advice.</p>
        </div>
      </div>
    </footer>
  );
}
