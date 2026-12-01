const rupeeFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

const numberFormatter = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 });

// 1275000 -> "₹12,75,000"
export function formatRupees(amount) {
  return rupeeFormatter.format(Math.round(amount || 0));
}

// 1275000 -> "12,75,000"
export function formatNumber(amount) {
  return numberFormatter.format(Math.round(amount || 0));
}

// 0.0652 -> "6.52%"
export function formatPercent(ratio) {
  return `${(ratio * 100).toFixed(2)}%`;
}

// Slab label: (400000, 800000) -> "₹4L – ₹8L", (2400000, Infinity) -> "Above ₹24L"
export function formatSlabRange(from, to) {
  const lakh = (value) => `₹${value / 100_000}L`;
  if (to === Infinity) return `Above ${lakh(from)}`;
  if (from === 0) return `Up to ${lakh(to)}`;
  return `${lakh(from)} – ${lakh(to)}`;
}
