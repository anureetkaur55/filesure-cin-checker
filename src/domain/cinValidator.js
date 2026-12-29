import { STATE_CODES } from '../constants/stateCodes.js'
import { COMPANY_TYPES } from '../constants/companyTypes.js'
import { findCharacterError, normalizeIdentifier } from './normalize.js'
import { createResult, issue, STATUS, TYPE } from './result.js'

export const CIN_LENGTH = 21
export const EARLIEST_YEAR = 1850

const SEGMENTS = [
  ['listing', 'Listing status', 0, 1],
  ['industry', 'Industry (NIC) code', 1, 6],
  ['state', 'State / RoC code', 6, 8],
  ['year', 'Year of incorporation', 8, 12],
  ['type', 'Company class', 12, 15],
  ['registration', 'Registration number', 15, 21],
]

const has = (table, key) => Object.hasOwn(table, key)

/** Splits a 21-character string into its raw segments, or returns null. Does not validate. */
export function parseCIN(cin) {
  const value = normalizeIdentifier(cin)
  if (value.length !== CIN_LENGTH) return null
  return Object.fromEntries(SEGMENTS.map(([key, , start, end]) => [key, value.slice(start, end)]))
}

const CHECKS = {
  listing: (v) =>
    v === 'L' || v === 'U'
      ? { meaning: v === 'L' ? 'Listed' : 'Unlisted' }
      : { error: `Invalid listing code: expected L or U, found "${v}".` },
  industry: (v) =>
    /^\d{5}$/.test(v)
      ? { meaning: 'Five-digit activity code (meaning not checked)' }
      : { error: `Invalid industry code: expected five digits, found "${v}".` },
  state: (v) => {
    if (!/^[A-Z]{2}$/.test(v)) return { error: `Invalid state code: expected two letters, found "${v}".` }
    if (!has(STATE_CODES, v)) return { review: `Unknown state code "${v}". It is not in our lookup table.` }
    const { state, office } = STATE_CODES[v]
    return { meaning: office ? `${state} (${office})` : state }
  },
  year: (v, currentYear) => {
    const year = Number(v)
    return /^\d{4}$/.test(v) && year >= EARLIEST_YEAR && year <= currentYear
      ? { meaning: `Incorporated in ${v}` }
      : { error: `Invalid year: expected ${EARLIEST_YEAR} to ${currentYear}, found "${v}".` }
  },
  type: (v) => {
    if (!/^[A-Z]{3}$/.test(v)) return { error: `Invalid company class: expected three letters, found "${v}".` }
    if (!has(COMPANY_TYPES, v)) return { review: `Unknown company class "${v}". It is not in our lookup table.` }
    return { meaning: COMPANY_TYPES[v] }
  },
  registration: (v) =>
    /^\d{6}$/.test(v)
      ? { meaning: 'Number allotted by the Registrar' }
      : { error: `Invalid registration number: expected six digits, found "${v}".` },
}

export function validateCIN(cin, { currentYear = new Date().getFullYear() } = {}) {
  const normalized = normalizeIdentifier(cin)
  const base = { input: cin, normalized, identifierType: TYPE.CIN }

  const errors = []
  const characterError = findCharacterError(normalized)
  if (characterError) errors.push(issue('characters', characterError))
  if (normalized.length !== CIN_LENGTH) {
    errors.push(issue('length', `Invalid length: expected ${CIN_LENGTH} characters, received ${normalized.length}.`))
  }
  // Segment positions are meaningless if the string is the wrong shape.
  if (errors.length) return createResult({ ...base, errors })

  const raw = parseCIN(normalized)
  const reviewNotes = []
  const segments = SEGMENTS.map(([key, label]) => {
    const value = raw[key]
    const { meaning, error, review } = CHECKS[key](value, currentYear)
    if (error) errors.push(issue(key, error))
    if (review) reviewNotes.push(issue(key, review))
    const status = error ? STATUS.INVALID : review ? STATUS.REVIEW : STATUS.VALID
    return { key, label, value, status, meaning: meaning ?? error ?? review }
  })

  const warnings = []
  if (raw.listing === 'L' && (raw.type === 'PTC' || raw.type === 'OPC')) {
    warnings.push(issue('listing', `Unusual: marked Listed but classed as ${COMPANY_TYPES[raw.type]}.`))
  }
  if (raw.registration === '000000') {
    warnings.push(issue('registration', 'Registration number 000000 is suspicious.'))
  }

  // Decoded details are withheld from invalid identifiers so nothing looks verified.
  const details = errors.length
    ? null
    : {
        listingStatus: raw.listing === 'L' ? 'Listed' : 'Unlisted',
        industryCode: raw.industry,
        stateCode: raw.state,
        state: has(STATE_CODES, raw.state) ? STATE_CODES[raw.state].state : null,
        incorporationYear: Number(raw.year),
        companyTypeCode: raw.type,
        companyType: has(COMPANY_TYPES, raw.type) ? COMPANY_TYPES[raw.type] : null,
        registrationNumber: raw.registration,
      }

  return createResult({ ...base, errors, reviewNotes, warnings, segments, details })
}
