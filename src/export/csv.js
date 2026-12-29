const COLUMNS = [
  ['Line', (r) => r.lineNumber],
  ['Original input', (r) => r.input],
  ['Normalized', (r) => r.normalized],
  ['Identifier type', (r) => r.identifierType],
  ['Status', (r) => ({ valid: 'Valid', review: 'Needs review', invalid: 'Invalid' })[r.status]],
  ['Errors', (r) => join(r.errors)],
  ['Review notes', (r) => join(r.reviewNotes)],
  ['Warnings', (r) => join(r.warnings)],
  ['Duplicate of line', (r) => r.duplicateOf],
  ['Listing status', (r) => r.details?.listingStatus],
  ['Industry code', (r) => r.details?.industryCode],
  ['State code', (r) => r.details?.stateCode],
  ['State', (r) => r.details?.state],
  ['Incorporation year', (r) => r.details?.incorporationYear],
  ['Company class code', (r) => r.details?.companyTypeCode],
  ['Company type', (r) => r.details?.companyType],
  ['Registration number', (r) => r.details?.registrationNumber],
  ['LLPIN series', (r) => r.details?.prefix],
  ['LLPIN number', (r) => r.details?.number],
]

const join = (issues) => issues.map((i) => i.message).join('; ')

/** RFC 4180 quoting, plus a leading apostrophe so spreadsheets never run pasted text as a formula. */
export function escapeCell(value) {
  let text = String(value ?? '')
  if (/^\s*[=+\-@]/.test(text) || /^[\t\r]/.test(text)) text = `'${text}`
  return `"${text.replaceAll('"', '""')}"`
}

export function toCSV(results) {
  const header = COLUMNS.map(([name]) => escapeCell(name)).join(',')
  const rows = results.map((r) => COLUMNS.map(([, read]) => escapeCell(read(r))).join(','))
  return [header, ...rows].join('\r\n')
}

export function downloadCSV(results, filename = 'filesure-validation-results.csv') {
  // The byte-order mark makes Excel read the file as UTF-8.
  const blob = new Blob(['\uFEFF', toCSV(results)], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = Object.assign(document.createElement('a'), { href: url, download: filename })
  document.body.append(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(url), 0)
}
