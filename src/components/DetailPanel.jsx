import { X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import StatusBadge from './StatusBadge.jsx'
import { DISCLAIMER, SEGMENT_HELP } from '../constants/segmentHelp.js'

const TONES = {
  valid: 'bg-slate-100 text-navy border-slate-300',
  review: 'bg-amber-50 text-amber-900 border-amber-400',
  invalid: 'bg-red-50 text-red-900 border-red-400',
}

function Issues({ title, items, tone }) {
  if (!items.length) return null
  return (
    <section className={`rounded-lg p-3 text-sm ${tone}`}>
      <h3 className="font-semibold">{title}</h3>
      <ul className="mt-1 list-disc space-y-1 pl-5 break-words">{items.map((i, n) => <li key={n}>{i.message}</li>)}</ul>
    </section>
  )
}

/** Native modal dialog: the browser provides focus trapping, Escape and focus return. */
export default function DetailPanel({ result, onClose }) {
  const ref = useRef(null)
  useEffect(() => {
    if (result && !ref.current.open) ref.current.showModal()
  }, [result])

  if (!result) return null
  const facts = [
    ['Original input', result.input],
    ['Normalized', result.normalized],
    ['Type', result.identifierType === 'UNKNOWN' ? 'Not recognised' : result.identifierType],
  ]

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current.close()}
      aria-labelledby="detail-title"
      className="m-0 ml-auto h-dvh max-h-dvh w-full max-w-lg bg-white p-0 text-slate-700 backdrop:bg-navy/50"
    >
      <div className="sticky top-0 flex items-center justify-between border-b border-slate-200 bg-white px-5 py-3">
        <h2 id="detail-title" className="font-semibold text-navy">Line {result.lineNumber} details</h2>
        <button type="button" autoFocus className="btn btn-secondary min-h-9 px-2" onClick={() => ref.current.close()} aria-label="Close details">
          <X aria-hidden className="size-4" />
        </button>
      </div>
      <div className="space-y-5 p-5">
        <StatusBadge status={result.status} />
        <dl className="space-y-2 text-sm">
          {facts.map(([label, value]) => (
            <div key={label}><dt className="text-xs text-slate-500">{label}</dt><dd className="font-mono break-all whitespace-pre-wrap text-navy">{value}</dd></div>
          ))}
        </dl>
        <Issues title="Errors" items={result.errors} tone="bg-red-50 text-red-900" />
        <Issues title="Needs review" items={result.reviewNotes} tone="bg-amber-50 text-amber-900" />
        <Issues title="Warnings" items={result.warnings} tone="bg-blue-50 text-blue-900" />
        {result.duplicateOf !== null && <p className="text-sm">This repeats the identifier on line {result.duplicateOf}.</p>}
        <section>
          <h3 className="text-sm font-semibold text-navy">Breakdown</h3>
          {result.segments.length === 0 ? (
            <p className="mt-1 text-sm">No breakdown: the input does not have the right shape to split into segments reliably.</p>
          ) : (
            <>
              <p aria-hidden className="mt-2 flex flex-wrap gap-1 font-mono text-sm">
                {result.segments.map((s) => <span key={s.key} className={`rounded border-b-2 px-1.5 py-1 ${TONES[s.status]}`}>{s.value}</span>)}
              </p>
              <dl className="mt-3 divide-y divide-slate-100 text-sm">
                {result.segments.map((s) => (
                  <div key={s.key} className="py-3">
                    <dt className="flex justify-between gap-3"><span className="font-medium text-navy">{s.label}</span><span className="font-mono">{s.value}</span></dt>
                    <dd className={s.status === 'invalid' ? 'text-red-700' : s.status === 'review' ? 'text-amber-800' : 'text-navy'}>{s.meaning}</dd>
                    <dd className="mt-0.5 text-xs text-slate-500">{SEGMENT_HELP[s.key]}</dd>
                  </div>
                ))}
              </dl>
            </>
          )}
        </section>
        <p className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs">{DISCLAIMER}</p>
      </div>
    </dialog>
  )
}
