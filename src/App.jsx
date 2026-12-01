import { useCallback, useMemo, useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import IncomeForm from './components/IncomeForm';
import SavingsCard from './components/SavingsCard';
import StatTiles from './components/StatTiles';
import RegimeCard from './components/RegimeCard';
import SlabTable from './components/SlabTable';
import ComparisonChart from './components/ComparisonChart';
import { useUrlState } from './hooks/useUrlState';
import { compareRegimes } from './lib/calculateTax';

// Defined outside the component so the object stays the same between renders.
const DEFAULT_INPUTS = {
  salary: 1_500_000,
  otherIncome: 0,
  basic: 0,
  hraReceived: 0,
  rentPaid: 0,
  metro: true,
  sec80C: 0,
  sec80DSelf: 0,
  sec80DParents: 0,
  sec80CCD1B: 0,
  homeLoanInterest: 0,
};

export default function App() {
  const [inputs, setInputs, resetInputs] = useUrlState(DEFAULT_INPUTS);
  const [copyStatus, setCopyStatus] = useState('');

  // Results are derived from inputs, never stored in state, so they can't go out of sync.
  const comparison = useMemo(() => compareRegimes(inputs), [inputs]);
  const { oldRegime, newRegime, winner, difference } = comparison;
  const hasIncome = oldRegime.grossIncome > 0;
  const best = winner === 'old' ? oldRegime : newRegime;
  const higherTax = Math.max(oldRegime.totalTax, newRegime.totalTax);

  const handleChange = useCallback(
    (name, value) => setInputs((previous) => ({ ...previous, [name]: value })),
    [setInputs],
  );

  async function handleCopyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopyStatus('Link copied.');
    } catch {
      setCopyStatus('Copy failed. Copy the address bar instead.');
    }
    setTimeout(() => setCopyStatus(''), 3000);
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <Header />

      <main className="mx-auto grid max-w-6xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="lg:sticky lg:top-6 lg:self-start">
          <IncomeForm
            inputs={inputs}
            onChange={handleChange}
            onReset={resetInputs}
            onCopyLink={handleCopyLink}
            copyStatus={copyStatus}
            totalDeductions={oldRegime.deductions.total}
          />
        </div>

        <section aria-labelledby="results-heading" className="space-y-6">
          <h2 id="results-heading" className="sr-only">
            Results
          </h2>
          <SavingsCard winner={winner} difference={difference} higherTax={higherTax} hasIncome={hasIncome} />

          {hasIncome && <StatTiles best={best} />}

          <div className="grid gap-4 sm:grid-cols-2">
            <RegimeCard result={oldRegime} isWinner={hasIncome && winner === 'old'} />
            <RegimeCard result={newRegime} isWinner={hasIncome && winner === 'new'} />
          </div>

          {hasIncome && <ComparisonChart oldRegime={oldRegime} newRegime={newRegime} />}

          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-slate-900">Slab-by-slab breakdown</h2>
            <SlabTable result={oldRegime} />
            <SlabTable result={newRegime} />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
