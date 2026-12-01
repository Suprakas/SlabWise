import { BarElement, CategoryScale, Chart as ChartJS, Legend, LinearScale, Tooltip } from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { REGIME_THEME } from '../data/regimeTheme';
import { formatRupees } from '../lib/format';

// Register only the Chart.js parts we use, which keeps the bundle smaller.
ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

export default function ComparisonChart({ oldRegime, newRegime }) {
  const regimes = [oldRegime, newRegime];
  const colours = (part) => regimes.map((r) => REGIME_THEME[r.regimeId].chart[part]);

  const data = {
    labels: regimes.map((r) => r.regimeName),
    datasets: [
      {
        label: 'Income tax',
        data: regimes.map((r) => r.totalTax - r.cess),
        backgroundColor: colours('tax'),
        borderRadius: 6,
        maxBarThickness: 80,
      },
      {
        label: 'Cess (4%)',
        data: regimes.map((r) => r.cess),
        backgroundColor: colours('cess'),
        borderRadius: 6,
        maxBarThickness: 80,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'bottom', labels: { usePointStyle: true, boxWidth: 8, color: '#475569' } },
      tooltip: {
        callbacks: {
          label: (context) => `${context.dataset.label}: ${formatRupees(context.parsed.y)}`,
          footer: (items) => `Total: ${formatRupees(regimes[items[0].dataIndex].totalTax)}`,
        },
      },
    },
    scales: {
      x: { stacked: true, grid: { display: false } },
      y: { stacked: true, beginAtZero: true, ticks: { callback: (value) => formatRupees(value) } },
    },
  };

  const summary = `Total tax: old regime ${formatRupees(oldRegime.totalTax)}, new regime ${formatRupees(newRegime.totalTax)}.`;

  return (
    <figure className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <figcaption className="mb-3 font-semibold text-slate-900">Total tax compared</figcaption>
      <div className="h-64">
        <Bar data={data} options={options} role="img" aria-label={summary} />
      </div>
    </figure>
  );
}
