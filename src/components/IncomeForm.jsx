import MoneyInput from './MoneyInput';
import DeductionsSection from './DeductionsSection';

export default function IncomeForm({ inputs, onChange, onReset, onCopyLink, copyStatus, totalDeductions }) {
  return (
    <form
      onSubmit={(event) => event.preventDefault()}
      className="space-y-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
      aria-labelledby="form-heading"
    >
      <div>
        <h2 id="form-heading" className="text-lg font-semibold text-slate-900">
          Your income
        </h2>
        <p className="text-sm text-slate-500">Yearly amounts. Results update as you type.</p>
      </div>

      <div className="space-y-4">
        <MoneyInput
          label="Gross salary (CTC minus employer PF)"
          name="salary"
          value={inputs.salary}
          onChange={onChange}
        />
        <MoneyInput
          label="Other income (interest, rent received…)"
          name="otherIncome"
          value={inputs.otherIncome}
          onChange={onChange}
        />
      </div>

      <DeductionsSection inputs={inputs} onChange={onChange} totalDeductions={totalDeductions} />

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={onCopyLink}
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
        >
          Copy shareable link
        </button>
        <button
          type="button"
          onClick={onReset}
          className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
        >
          Reset
        </button>
        <span role="status" className="text-sm text-slate-600">
          {copyStatus}
        </span>
      </div>
    </form>
  );
}
