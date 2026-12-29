export const STATUS = Object.freeze({ VALID: 'valid', REVIEW: 'review', INVALID: 'invalid' })
export const TYPE = Object.freeze({ CIN: 'CIN', LLPIN: 'LLPIN', UNKNOWN: 'UNKNOWN' })

export const issue = (segment, message) => ({ segment, message })

/** The single result shape shared by the table, detail view and export. */
export function createResult({ input, normalized, identifierType, errors = [], reviewNotes = [], warnings = [], segments = [], details = null }) {
  let status = STATUS.VALID
  if (reviewNotes.length) status = STATUS.REVIEW
  if (errors.length) status = STATUS.INVALID
  return {
    input: String(input ?? ''),
    normalized,
    identifierType,
    status,
    isValid: status === STATUS.VALID,
    errors,
    reviewNotes,
    warnings,
    segments,
    details,
  }
}
