import { CircleAlert, Loader2, Lock } from 'lucide-react'
import { MAX_BATCH_SIZE } from '../domain/identifierParser.js'
import { SAMPLE_INPUT } from '../constants/segmentHelp.js'

export default function InputPanel({ text, setText, lineCount, overLimitBy, isProcessing, validate, clear, load }) {
  const submit = (event) => {
    event.preventDefault()
    validate()
  }
  const onKeyDown = (event) => {
    if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) submit(event)
  }

  return (
    <form onSubmit={submit} className="card p-4 sm:p-6">
      <label htmlFor="identifiers" className="text-sm font-semibold text-navy">Identifiers</label>
      <p id="input-help" className="mt-1 text-sm text-slate-500">
        One CIN or LLPIN per line, up to {MAX_BATCH_SIZE}. Blank lines are ignored. Press Ctrl or ⌘ + Enter to validate.
      </p>
      <textarea
        id="identifiers"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={onKeyDown}
        aria-describedby="input-help input-count"
        aria-invalid={overLimitBy > 0}
        spellCheck={false}
        autoCapitalize="characters"
        autoComplete="off"
        rows={9}
        placeholder="Paste CINs or LLPINs here, one per line..."
        className="mt-3 w-full resize-y rounded-lg border border-slate-300 bg-white p-3 font-mono text-sm text-navy placeholder:text-slate-400 aria-invalid:border-red-500"
      />
      <p id="input-count" className="mt-1 text-right text-xs text-slate-500">
        {lineCount} / {MAX_BATCH_SIZE} identifiers · {text.length.toLocaleString('en-IN')} characters
      </p>
      {overLimitBy > 0 && (
        <p role="alert" className="mt-2 flex items-start gap-2 rounded-lg bg-red-50 p-3 text-sm text-red-800">
          <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0" />
          The limit is {MAX_BATCH_SIZE}. Remove {overLimitBy} {overLimitBy === 1 ? 'line' : 'lines'} to validate. Nothing has been cut.
        </p>
      )}
      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-1.5 text-xs text-slate-500">
          <Lock aria-hidden className="size-3.5" /> Processed in your browser. Nothing is uploaded or stored.
        </p>
        <div className="flex flex-wrap gap-2">
          <button type="button" className="btn btn-secondary" onClick={clear} disabled={!text}>Clear</button>
          <button type="button" className="btn btn-secondary" onClick={() => load(SAMPLE_INPUT)}>Sample data</button>
          <button type="submit" className="btn btn-primary flex-1 sm:flex-none" disabled={!lineCount || overLimitBy > 0 || isProcessing}>
            {isProcessing && <Loader2 aria-hidden className="size-4 animate-spin motion-reduce:animate-none" />}
            {isProcessing ? 'Validating…' : 'Validate'}
          </button>
        </div>
      </div>
    </form>
  )
}
