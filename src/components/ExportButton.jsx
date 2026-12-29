import { Download } from 'lucide-react'
import { downloadCSV } from '../export/csv.js'

export default function ExportButton({ results }) {
  return (
    <button type="button" className="btn btn-secondary" onClick={() => downloadCSV(results)} title="Exports every result, whatever the filter shows">
      <Download aria-hidden className="size-4" /> Download CSV
    </button>
  )
}
