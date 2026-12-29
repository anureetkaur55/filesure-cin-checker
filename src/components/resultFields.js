/** Display values shared by the table and the mobile cards. */
export function displayFields(result) {
  const { details, identifierType } = result
  const notEncoded = identifierType === 'LLPIN' && details ? 'Not encoded' : '—'
  return {
    type: identifierType === 'UNKNOWN' ? 'Unknown' : identifierType === 'CIN' ? 'Company' : 'LLP',
    listing: details?.listingStatus ?? notEncoded,
    state: details?.state ?? (details?.stateCode ? `Unknown (${details.stateCode})` : notEncoded),
    year: details?.incorporationYear ?? notEncoded,
    companyType:
      details?.companyType ??
      (details?.companyTypeCode ? `Unknown (${details.companyTypeCode})` : identifierType === 'LLPIN' && details ? 'Limited liability partnership' : '—'),
  }
}

export const shown = (result) => (result.normalized.length > 40 ? `${result.normalized.slice(0, 40)}…` : result.normalized)

export const firstProblem = (result) => (result.errors[0] ?? result.reviewNotes[0])?.message
