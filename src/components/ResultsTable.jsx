import { ChevronRight } from 'lucide-react'
import IdentifierCell from './IdentifierCell.jsx'
import ResultCard from './ResultCard.jsx'
import StatusBadge from './StatusBadge.jsx'
import { displayFields } from './resultFields.js'

const HEADINGS = ['Identifier', 'Type', 'Status', 'Listing', 'State', 'Year', 'Company type', 'Actions']

export default function ResultsTable({ results, onSelect }) {
  return (
    <>
      <div className="card hidden overflow-hidden lg:block">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">Validation results</caption>
          <thead className="border-b border-slate-200 bg-slate-50 text-xs text-slate-600">
            <tr>{HEADINGS.map((h) => <th key={h} scope="col" className="px-3 py-3 font-semibold">{h}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {results.map((result) => {
              const f = displayFields(result)
              return (
                <tr key={result.lineNumber} className="cursor-pointer align-top hover:bg-slate-50" onClick={() => onSelect(result)}>
                  <td className="max-w-72 px-3 py-3"><IdentifierCell result={result} /></td>
                  <td className="px-3 py-3">{f.type}</td>
                  <td className="px-3 py-3"><StatusBadge status={result.status} /></td>
                  <td className="px-3 py-3">{f.listing}</td>
                  <td className="px-3 py-3">{f.state}</td>
                  <td className="px-3 py-3 tabular-nums">{f.year}</td>
                  <td className="px-3 py-3">{f.companyType}</td>
                  <td className="px-3 py-2">
                    <button type="button" className="btn btn-secondary min-h-8 px-2.5" aria-label={`View details for line ${result.lineNumber}`}
                      onClick={(e) => { e.stopPropagation(); onSelect(result) }}>
                      View <ChevronRight aria-hidden className="size-3.5" />
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      <ul className="space-y-3 lg:hidden">
        {results.map((result) => <ResultCard key={result.lineNumber} result={result} onSelect={onSelect} />)}
      </ul>
    </>
  )
}
