import { useId } from 'react';
import { formatRupees } from '../lib/format';

/**
 * Labelled rupee input. Shows the typed amount in Indian format below the field,
 * and a note when the amount is above the limit that counts for tax.
 */
export default function MoneyInput({ label, name, value, onChange, hint, limit }) {
  const id = useId();
  const hintId = `${id}-hint`;
  const overLimit = limit !== undefined && value > limit;

  function handleChange(event) {
    const raw = event.target.value;
    const number = raw === '' ? 0 : Number(raw);
    if (Number.isFinite(number)) onChange(name, Math.max(0, number));
  }

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-slate-700">
        {label}
      </label>
      <div className="relative mt-1">
        <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-slate-400">
          ₹
        </span>
        <input
          id={id}
          name={name}
          type="number"
          inputMode="numeric"
          min="0"
          step="1000"
          placeholder="0"
          value={value === 0 ? '' : value}
          onChange={handleChange}
          aria-describedby={hintId}
          className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-7 pr-3 text-slate-900 shadow-sm focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/30"
        />
      </div>
      <p id={hintId} className="mt-1 text-xs text-slate-500">
        {value > 0 && <span className="font-medium text-slate-600">{formatRupees(value)}</span>}
        {value > 0 && hint && ' · '}
        {hint}
        {overLimit && (
          <span className="block text-amber-700">
            Only {formatRupees(limit)} counts for tax.
          </span>
        )}
      </p>
    </div>
  );
}
