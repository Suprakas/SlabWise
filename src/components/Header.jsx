import { TAX_YEAR } from '../data/taxRules';
import { AUTHOR } from '../data/regimeTheme';
import { GithubIcon } from './Icons';

export default function Header() {
  return (
    <header className="bg-linear-to-r from-indigo-800 via-violet-700 to-teal-600 text-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-start justify-between gap-4 px-4 py-7 sm:px-6 sm:py-9">
        <div className="flex items-center gap-4">
          <span
            aria-hidden="true"
            className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-2xl font-bold ring-1 ring-white/30 backdrop-blur"
          >
            ₹
          </span>
          <div>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">SlabWise</h1>
            <p className="mt-1 text-indigo-100">
              Know your tax, slab by slab. See whether the old or new regime saves you more.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="rounded-full bg-white/15 px-3 py-1 text-sm font-medium ring-1 ring-white/30">
            {TAX_YEAR} rates
          </span>
          {AUTHOR.repo && (
            <a
              href={AUTHOR.repo}
              target="_blank"
              rel="noreferrer"
              aria-label="SlabWise source code on GitHub"
              className="rounded-full p-2 text-white/90 hover:bg-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <GithubIcon className="h-6 w-6" />
            </a>
          )}
        </div>
      </div>
    </header>
  );
}
