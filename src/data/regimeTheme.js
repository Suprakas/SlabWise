// One colour identity per regime, used by every component (cards, chart, tables).
// Class names are written out in full so Tailwind can find them when building.

export const REGIME_THEME = {
  old: {
    label: 'Old regime',
    strip: 'bg-amber-500',
    dot: 'bg-amber-500',
    ring: 'ring-2 ring-amber-400 shadow-amber-100',
    badge: 'bg-amber-100 text-amber-800',
    totalBox: 'bg-amber-50',
    heading: 'text-amber-800',
    savingsGradient: 'from-amber-700 to-orange-700',
    chart: { tax: '#d97706', cess: '#fcd34d' },
    // Rate pills from 0% to 30%, lightest to darkest (index = rate / 5%).
    ratePills: [
      'bg-slate-100 text-slate-600',
      'bg-amber-50 text-amber-800',
      'bg-amber-100 text-amber-800',
      'bg-amber-200 text-amber-900',
      'bg-amber-300 text-amber-900',
      'bg-amber-400 text-amber-950',
      'bg-amber-600 text-white',
    ],
    bar: 'bg-amber-400',
  },
  new: {
    label: 'New regime',
    strip: 'bg-teal-500',
    dot: 'bg-teal-500',
    ring: 'ring-2 ring-teal-400 shadow-teal-100',
    badge: 'bg-teal-100 text-teal-800',
    totalBox: 'bg-teal-50',
    heading: 'text-teal-800',
    savingsGradient: 'from-teal-700 to-emerald-700',
    chart: { tax: '#0d9488', cess: '#5eead4' },
    ratePills: [
      'bg-slate-100 text-slate-600',
      'bg-teal-50 text-teal-800',
      'bg-teal-100 text-teal-800',
      'bg-teal-200 text-teal-900',
      'bg-teal-300 text-teal-900',
      'bg-teal-400 text-teal-950',
      'bg-teal-600 text-white',
    ],
    bar: 'bg-teal-400',
  },
};

// Your links for the header and footer. Leave a value empty to hide it.
export const AUTHOR = {
  name: 'Suprakash Ballav',
  github: 'https://github.com/Suprakas',
  repo: 'https://github.com/Suprakas/slabwise',
  linkedin: '',
};
