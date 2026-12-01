import { formatRupees } from '../lib/format';

const PRESETS = [600_000, 1_000_000, 1_500_000, 2_500_000, 5_000_000];
const SLIDER_MAX = 5_000_000;
const SLIDER_STEP = 25_000;

const lakhLabel = (amount) => `₹${amount / 100_000}L`;

/**
 * Quick ways to set the salary: preset chips and a slider.
 * Both write to the same `salary` value as the typed input, so all three stay in sync.
 * Salaries above the slider's range still work; the slider just sits at its maximum.
 */
export default function SalaryPicker({ salary, onChange }) {
  return (
    <div className="space-y-3">
      <div role="group" aria-label="Salary presets" className="flex flex-wrap gap-2">
        {PRESETS.map((amount) => {
          const active = salary === amount;
          return (
            <button
              key={amount}
              type="button"
              aria-pressed={active}
              onClick={() => onChange('salary', amount)}
              className={`rounded-full px-3 py-1 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 ${
                active
                  ? 'bg-violet-600 text-white shadow-sm'
                  : 'bg-violet-50 text-violet-700 hover:bg-violet-100'
              }`}
            >
              {lakhLabel(amount)}
            </button>
          );
        })}
      </div>

      <input
        type="range"
        min="0"
        max={SLIDER_MAX}
        step={SLIDER_STEP}
        value={Math.min(salary, SLIDER_MAX)}
        onChange={(event) => onChange('salary', Number(event.target.value))}
        aria-label="Salary slider"
        aria-valuetext={formatRupees(salary)}
        className="w-full cursor-pointer accent-violet-600"
      />
      <div className="flex justify-between text-xs text-slate-400" aria-hidden="true">
        <span>₹0</span>
        <span>₹25L</span>
        <span>₹50L+</span>
      </div>
    </div>
  );
}
