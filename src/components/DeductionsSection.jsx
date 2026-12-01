import { useState } from 'react';
import MoneyInput from './MoneyInput';
import { DEDUCTION_LIMITS } from '../data/taxRules';
import { formatRupees } from '../lib/format';

/**
 * Old-regime deductions. Collapsible so the form stays short for people
 * who only want a quick comparison.
 */
export default function DeductionsSection({ inputs, onChange, totalDeductions }) {
  const [open, setOpen] = useState(false);

  return (
    <section className="rounded-xl border border-violet-100 bg-violet-50/50">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="deductions-panel"
          onClick={() => setOpen((isOpen) => !isOpen)}
          className="flex w-full items-center justify-between gap-3 rounded-xl px-4 py-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
        >
          <span>
            <span className="block font-semibold text-slate-800">Deductions (old regime only)</span>
            <span className="block text-sm text-slate-500">
              {totalDeductions > 0
                ? `${formatRupees(totalDeductions)} counted`
                : 'HRA, 80C, 80D, NPS, home loan'}
            </span>
          </span>
          <span
            aria-hidden="true"
            className={`text-slate-500 transition-transform ${open ? 'rotate-180' : ''}`}
          >
            ▾
          </span>
        </button>
      </h3>

      <div id="deductions-panel" hidden={!open} className="space-y-6 px-4 pb-5">
        <fieldset className="space-y-4">
          <legend className="text-sm font-semibold text-slate-700">House Rent Allowance</legend>
          <MoneyInput label="Basic pay (yearly)" name="basic" value={inputs.basic} onChange={onChange} />
          <MoneyInput label="HRA received (yearly)" name="hraReceived" value={inputs.hraReceived} onChange={onChange} />
          <MoneyInput label="Rent paid (yearly)" name="rentPaid" value={inputs.rentPaid} onChange={onChange} />
          <label className="flex items-center gap-2 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={inputs.metro}
              onChange={(event) => onChange('metro', event.target.checked)}
              className="h-4 w-4 rounded border-slate-300 accent-violet-600 focus:ring-violet-500"
            />
            I live in a metro city (Delhi, Mumbai, Kolkata, Chennai)
          </label>
        </fieldset>

        <fieldset className="space-y-4">
          <legend className="text-sm font-semibold text-slate-700">Investments and expenses</legend>
          <MoneyInput
            label="80C (PF, PPF, ELSS, life insurance…)"
            name="sec80C"
            value={inputs.sec80C}
            onChange={onChange}
            limit={DEDUCTION_LIMITS.sec80C}
            hint={`Up to ${formatRupees(DEDUCTION_LIMITS.sec80C)}`}
          />
          <MoneyInput
            label="80D health insurance – self & family"
            name="sec80DSelf"
            value={inputs.sec80DSelf}
            onChange={onChange}
            limit={DEDUCTION_LIMITS.sec80DSelf}
            hint={`Up to ${formatRupees(DEDUCTION_LIMITS.sec80DSelf)}`}
          />
          <MoneyInput
            label="80D health insurance – parents"
            name="sec80DParents"
            value={inputs.sec80DParents}
            onChange={onChange}
            limit={DEDUCTION_LIMITS.sec80DParents}
            hint="Up to ₹25,000, or ₹50,000 if parents are senior citizens"
          />
          <MoneyInput
            label="80CCD(1B) extra NPS contribution"
            name="sec80CCD1B"
            value={inputs.sec80CCD1B}
            onChange={onChange}
            limit={DEDUCTION_LIMITS.sec80CCD1B}
            hint={`Up to ${formatRupees(DEDUCTION_LIMITS.sec80CCD1B)}`}
          />
          <MoneyInput
            label="Home loan interest (self-occupied)"
            name="homeLoanInterest"
            value={inputs.homeLoanInterest}
            onChange={onChange}
            limit={DEDUCTION_LIMITS.homeLoanInterest}
            hint={`Up to ${formatRupees(DEDUCTION_LIMITS.homeLoanInterest)}`}
          />
        </fieldset>
      </div>
    </section>
  );
}
