import { validateCIN } from './cinValidator.js'
import { validateLLPIN } from './llpinValidator.js'
import { normalizeIdentifier } from './normalize.js'
import { createResult, issue, STATUS, TYPE } from './result.js'

export const MAX_BATCH_SIZE = 500

/** Decides which validator should explain this string. Detection is deliberately loose. */
export function detectType(value) {
  if (/^[A-Z]{3}-/.test(value) && value.length <= 12) return TYPE.LLPIN
  if (/^[A-Z]{3}\d{4}$/.test(value)) return TYPE.LLPIN
  if (/^[LU]\d/.test(value)) return TYPE.CIN
  if (value.length >= 19 && value.length <= 23 && /\d/.test(value) && /[A-Z]/.test(value)) return TYPE.CIN
  return TYPE.UNKNOWN
}

export function validateIdentifier(input, options) {
  const normalized = normalizeIdentifier(input)
  const type = detectType(normalized)
  if (type === TYPE.CIN) return validateCIN(input, options)
  if (type === TYPE.LLPIN) return validateLLPIN(input)

  let message = 'Not recognised. A CIN has 21 characters; an LLPIN looks like AAA-1234.'
  if (!normalized) message = 'Empty identifier.'
  else if (/^F-?\d{4,5}$/.test(normalized)) message = 'Looks like a foreign entity number, which this tool does not check.'
  return createResult({ input, normalized, identifierType: TYPE.UNKNOWN, errors: [issue('format', message)] })
}

export function splitLines(text) {
  return String(text ?? '')
    .split(/\r\n|\r|\n|\u2028|\u2029/)
    .map((line, index) => ({ line, lineNumber: index + 1 }))
    .filter(({ line }) => line.trim() !== '')
}

export function summarize(results) {
  const count = (predicate) => results.filter(predicate).length
  const usable = (type) => (r) => r.identifierType === type && r.status !== STATUS.INVALID
  return {
    total: results.length,
    valid: count((r) => r.status === STATUS.VALID),
    review: count((r) => r.status === STATUS.REVIEW),
    invalid: count((r) => r.status === STATUS.INVALID),
    companies: count(usable(TYPE.CIN)),
    llps: count(usable(TYPE.LLPIN)),
    duplicates: count((r) => r.duplicateOf !== null),
  }
}

export function validateBatch(text, options) {
  const lines = splitLines(text)
  if (lines.length > MAX_BATCH_SIZE) {
    return { results: [], summary: summarize([]), overLimitBy: lines.length - MAX_BATCH_SIZE }
  }
  const firstSeen = new Map()
  const results = lines.map(({ line, lineNumber }) => {
    const result = validateIdentifier(line, options)
    const duplicateOf = firstSeen.get(result.normalized) ?? null
    if (duplicateOf === null) firstSeen.set(result.normalized, lineNumber)
    return { ...result, lineNumber, duplicateOf }
  })
  return { results, summary: summarize(results), overLimitBy: 0 }
}
