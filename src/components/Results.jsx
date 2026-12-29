import { CircleCheck, Info, SearchX, TriangleAlert } from 'lucide-react'
import { useState } from 'react'
import DetailPanel from './DetailPanel.jsx'
import EmptyState from './EmptyState.jsx'
import ExportButton from './ExportButton.jsx'
import ResultsTable from './ResultsTable.jsx'
import StatsCards from './StatsCards.jsx'

const FILTERS = [
  ['all', 'All', () => true],
  ['valid', 'Valid', (r) => r.status === 'valid'],
  ['review', 'Needs review', (r) => r.status === 'review'],
  ['invalid', 'Invalid', (r) => r.status === 'invalid'],
  ['duplicates', 'Duplicates', (r) => r.duplicateOf !== null],
]

export default function Results({ results, summary, isStale }) {
  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(null)

  const matches = FILTERS.find(([key]) => key === filter)[2]
  const needle = query.trim().toUpperCase()
  const visible = results.filter((r) => matches(r) && r.normalized.includes(needle))
  const attention = summary.review + summary.invalid

  return (
    <section aria-labelledby="results-title" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="results-title" className="text-xl font-semibold text-navy">Results</h2>
        <ExportButton results={results} />
      </div>
      <p role="status" className={`flex items-start gap-2 rounded-lg p-3 text-sm ${attention ? 'bg-amber-50 text-amber-900' : 'bg-green-50 text-green-900'}`}>
        {attention ? <TriangleAlert aria-hidden className="mt-0.5 size-4 shrink-0" /> : <CircleCheck aria-hidden className="mt-0.5 size-4 shrink-0" />}
        {attention
          ? `Checked ${summary.total}. ${attention} ${attention === 1 ? 'needs' : 'need'} attention.`
          : `Checked ${summary.total}. All are structurally valid.`}
      </p>
      {isStale && (
        <p role="status" className="flex items-start gap-2 rounded-lg bg-blue-50 p-3 text-sm text-blue-900">
          <Info aria-hidden className="mt-0.5 size-4 shrink-0" /> The input has changed. These results are from before your edit. Validate again to update them.
        </p>
      )}
      <StatsCards summary={summary} />
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div role="group" aria-label="Filter results" className="flex flex-wrap gap-2">
          {FILTERS.map(([key, label, test]) => (
            <button key={key} type="button" aria-pressed={filter === key} onClick={() => setFilter(key)}
              className="btn btn-secondary min-h-9 px-3 aria-pressed:border-navy aria-pressed:bg-navy aria-pressed:text-white">
              {label} <span className="tabular-nums opacity-75">{results.filter(test).length}</span>
            </button>
          ))}
        </div>
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search results by identifier"
          placeholder="Search identifier" className="min-h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm" />
      </div>
      {visible.length ? (
        <ResultsTable results={visible} onSelect={setSelected} />
      ) : (
        <EmptyState icon={SearchX} title="No matching results">Change the filter or search term.</EmptyState>
      )}
      <DetailPanel result={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
