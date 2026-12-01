import { BarElement, CategoryScale, Chart as ChartJS, LinearScale, Tooltip } from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { formatRupees } from '../lib/format';

// Register only the Chart.js parts we use, which keeps the bundle smaller.
ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip);

export default function ComparisonChart({ oldRegime, newRegime, winner }) {
  const colour = (id) => (winner === id ? '#059669' : '#94a3b8');

  const data = {
    labels: ['Old regime', 'New regime'],
    datasets: [
      {
        label: 'Total tax',
        data: [oldRegime.totalTax, newRegime.totalTax],
        backgroundColor: [colour('old'), colour('new')],
        borderRadius: 8,
        maxBarThickness: 72,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: { callbacks: { label: (context) => formatRupees(context.parsed.y) } },
    },
    scales: {
      y: { beginAtZero: true, ticks: { callback: (value) => formatRupees(value) } },
      x: { grid: { display: false } },
    },
  };

  const summary = `Total tax: old regime ${formatRupees(oldRegime.totalTax)}, new regime ${formatRupees(newRegime.totalTax)}.`;

  return (
    <figure className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <figcaption className="mb-3 font-semibold text-slate-900">Total tax compared</figcaption>
      <div className="h-56">
        <Bar data={data} options={options} role="img" aria-label={summary} />
      </div>
    </figure>
  );
}
