const CARDS = [
  ['total', 'Total', 'text-navy'],
  ['valid', 'Valid', 'text-green-700'],
  ['review', 'Needs review', 'text-amber-700'],
  ['invalid', 'Invalid', 'text-red-700'],
  ['companies', 'Companies', 'text-navy'],
  ['llps', 'LLPs', 'text-navy'],
]

export default function StatsCards({ summary }) {
  return (
    <div>
      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {CARDS.map(([key, label, tone]) => (
          <div key={key} className="card flex flex-col-reverse p-4">
            <dt className="text-xs font-medium text-slate-500">{label}</dt>
            <dd className={`text-2xl font-semibold tabular-nums ${tone}`}>{summary[key]}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-2 text-xs text-slate-500">Companies and LLPs exclude invalid entries.</p>
    </div>
  )
}
