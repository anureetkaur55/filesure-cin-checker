import { useEffect, useMemo, useRef, useState } from 'react'
import { MAX_BATCH_SIZE, splitLines, validateBatch } from '../domain/identifierParser.js'

export function useIdentifierValidation() {
  const [text, setText] = useState('')
  const [run, setRun] = useState(null) // { text, results, summary }
  const [isProcessing, setProcessing] = useState(false)
  const [failure, setFailure] = useState('')
  const timer = useRef()

  const lineCount = useMemo(() => splitLines(text).length, [text])
  const overLimitBy = Math.max(0, lineCount - MAX_BATCH_SIZE)

  useEffect(() => () => clearTimeout(timer.current), [])

  function validate() {
    if (!lineCount || overLimitBy || isProcessing) return
    setProcessing(true)
    setFailure('')
    // Yield once so the browser can paint the processing state.
    timer.current = setTimeout(() => {
      try {
        setRun({ text, ...validateBatch(text) })
      } catch {
        setRun(null)
        setFailure('Something went wrong while validating. Your input has not been changed.')
      }
      setProcessing(false)
    }, 30)
  }

  function replaceInput(value) {
    clearTimeout(timer.current)
    setText(value)
    setRun(null)
    setProcessing(false)
    setFailure('')
  }

  return {
    text, setText, lineCount, overLimitBy, isProcessing, failure, validate,
    clear: () => replaceInput(''),
    load: replaceInput,
    results: run?.results ?? null,
    summary: run?.summary ?? null,
    isStale: run !== null && run.text !== text,
  }
}
