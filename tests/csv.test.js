import { describe, expect, it } from 'vitest'
import { escapeCell, toCSV } from '../src/export/csv.js'
import { validateBatch } from '../src/domain/identifierParser.js'

describe('CSV export', () => {
  it('quotes commas, quotes and newlines', () => {
    expect(escapeCell('a,"b"\nc')).toBe('"a,""b""\nc"')
  })
  it.each(['=1+1', '+1', '-1', '@x', '  =HYPERLINK("u")'])('neutralises formula %s', (value) => {
    expect(escapeCell(value).startsWith(`"'`)).toBe(true)
  })
  it('includes valid and invalid rows with original and decoded fields', () => {
    const { results } = validateBatch(' l17110mh1973plc019786\nbad\nAAA-1234')
    const rows = toCSV(results).split('\r\n')
    expect(rows).toHaveLength(4)
    expect(rows[0]).toContain('"Original input","Normalized"')
    expect(rows[1]).toContain('" l17110mh1973plc019786","L17110MH1973PLC019786","CIN","Valid"')
    expect(rows[1]).toContain('"Maharashtra","1973"')
    expect(rows[1]).toContain('"019786"')
    expect(rows[2]).toContain('"Invalid","Not recognised')
    expect(rows[3]).toContain('"LLPIN","Valid"')
  })
})
