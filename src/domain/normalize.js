/**
 * Trims outer whitespace and uppercases ASCII letters only.
 * Full Unicode uppercasing would silently turn look-alikes (e.g. "ſ") into valid letters.
 */
export function normalizeIdentifier(input) {
  return String(input ?? '')
    .trim()
    .replace(/[a-z]/g, (letter) => letter.toUpperCase())
}

const codePoint = (char) => `U+${char.codePointAt(0).toString(16).toUpperCase().padStart(4, '0')}`

/** Reports characters that can never appear in a CIN or LLPIN. */
export function findCharacterError(value) {
  if (/[\s\p{Z}]/u.test(value)) return 'Contains a space or tab inside the identifier.'
  const hidden = value.match(/[\p{Cc}\p{Cf}]/u)
  if (hidden) return `Contains an invisible character (${codePoint(hidden[0])}). Retype the identifier.`
  const foreign = value.match(/[^\x20-\x7E]/u)
  if (foreign) return `Contains a non-English character "${foreign[0]}" (${codePoint(foreign[0])}).`
  const symbol = value.match(/[^A-Z0-9-]/)
  if (symbol) return `Contains a character that is not allowed: "${symbol[0]}".`
  return null
}
