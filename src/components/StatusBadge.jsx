import { CircleCheck, CircleX, TriangleAlert } from 'lucide-react'

const STYLES = {
  valid: [CircleCheck, 'Valid', 'bg-green-50 text-green-800 ring-green-600/25'],
  review: [TriangleAlert, 'Needs review', 'bg-amber-50 text-amber-800 ring-amber-600/30'],
  invalid: [CircleX, 'Invalid', 'bg-red-50 text-red-800 ring-red-600/25'],
}

export default function StatusBadge({ status }) {
  const [Icon, label, style] = STYLES[status]
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium whitespace-nowrap ring-1 ring-inset ${style}`}>
      <Icon aria-hidden className="size-3.5" /> {label}
    </span>
  )
}
