import { firstProblem, shown } from './resultFields.js'

export default function IdentifierCell({ result }) {
  const problem = firstProblem(result)
  return (
    <div className="min-w-0">
      <span className="block font-mono text-[13px] font-medium break-all text-navy">{shown(result)}</span>
      <span className="mt-0.5 flex flex-wrap items-center gap-2 text-xs">
        <span className="whitespace-nowrap text-slate-500">Line {result.lineNumber}</span>
        {result.duplicateOf !== null && (
          <span className="rounded bg-slate-100 px-1.5 py-0.5 font-medium whitespace-nowrap text-slate-700">Duplicate of line {result.duplicateOf}</span>
        )}
      </span>
      {problem && <p className={`mt-0.5 text-xs break-words ${result.errors.length ? 'text-red-700' : 'text-amber-800'}`}>{problem}</p>}
    </div>
  )
}
