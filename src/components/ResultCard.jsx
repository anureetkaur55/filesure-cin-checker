import IdentifierCell from './IdentifierCell.jsx'
import StatusBadge from './StatusBadge.jsx'
import { displayFields } from './resultFields.js'

export default function ResultCard({ result, onSelect }) {
  const f = displayFields(result)
  const rows = [['Type', f.type], ['Listing', f.listing], ['State', f.state], ['Year', f.year], ['Company type', f.companyType]]
  return (
    <li className="card p-4">
      <div className="mb-2"><StatusBadge status={result.status} /></div>
      <IdentifierCell result={result} />
      {result.details && (
        <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
          {rows.map(([label, value]) => (
            <div key={label}><dt className="text-xs text-slate-500">{label}</dt><dd className="text-navy">{value}</dd></div>
          ))}
        </dl>
      )}
      <button type="button" className="btn btn-secondary mt-3 w-full" onClick={() => onSelect(result)} aria-label={`View details for line ${result.lineNumber}`}>
        View details
      </button>
    </li>
  )
}
