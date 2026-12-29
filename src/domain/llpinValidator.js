import { findCharacterError, normalizeIdentifier } from './normalize.js'
import { createResult, issue, STATUS, TYPE } from './result.js'

const LLPIN_PATTERN = /^([A-Z]{3})-(\d{4})$/

export function parseLLPIN(llpin) {
  const match = normalizeIdentifier(llpin).match(LLPIN_PATTERN)
  return match ? { prefix: match[1], number: match[2] } : null
}

function explainFailure(value) {
  const characterError = findCharacterError(value)
  if (characterError) return issue('characters', characterError)
  if (/^[A-Z]{3}\d{4}$/.test(value)) {
    return issue('hyphen', `Missing hyphen. Did you mean ${value.slice(0, 3)}-${value.slice(3)}?`)
  }
  const parts = value.split('-')
  if (parts.length !== 2) return issue('hyphen', 'Expected exactly one hyphen, in the form AAA-1234.')
  const [prefix, number] = parts
  if (!/^[A-Z]{3}$/.test(prefix)) return issue('prefix', `Invalid prefix: expected three letters, found "${prefix}".`)
  return issue('number', `Invalid number: expected four digits after the hyphen, found "${number}".`)
}

export function validateLLPIN(llpin) {
  const normalized = normalizeIdentifier(llpin)
  const base = { input: llpin, normalized, identifierType: TYPE.LLPIN }
  const parsed = parseLLPIN(normalized)
  if (!parsed) return createResult({ ...base, errors: [explainFailure(normalized)] })

  return createResult({
    ...base,
    segments: [
      { key: 'prefix', label: 'Letter series', value: parsed.prefix, status: STATUS.VALID, meaning: 'Three-letter series' },
      { key: 'number', label: 'Serial number', value: parsed.number, status: STATUS.VALID, meaning: 'Four-digit number' },
    ],
    // An LLPIN encodes no state, year or listing status.
    details: { prefix: parsed.prefix, number: parsed.number, state: null, incorporationYear: null, listingStatus: null },
  })
}
