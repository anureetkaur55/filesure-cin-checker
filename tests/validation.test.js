import { describe, expect, it } from 'vitest'
import { validateCIN, parseCIN } from '../src/domain/cinValidator.js'
import { validateLLPIN, parseLLPIN } from '../src/domain/llpinValidator.js'
import { validateBatch, validateIdentifier, MAX_BATCH_SIZE } from '../src/domain/identifierParser.js'
import { STATE_CODES } from '../src/constants/stateCodes.js'
import { COMPANY_TYPES } from '../src/constants/companyTypes.js'

const CIN = 'L17110MH1973PLC019786'
const opts = { currentYear: 2026 }
const make = ({ l = 'U', nic = '72900', st = 'KA', yr = '2015', cls = 'PTC', reg = '123456' } = {}) => l + nic + st + yr + cls + reg
const check = (value) => validateIdentifier(value, opts)
const segmentsOf = (list) => list.map((e) => e.segment)

describe('CIN', () => {
  it('parses and decodes the example', () => {
    expect(parseCIN(CIN)).toEqual({ listing: 'L', industry: '17110', state: 'MH', year: '1973', type: 'PLC', registration: '019786' })
    expect(check(CIN)).toMatchObject({
      identifierType: 'CIN', status: 'valid', isValid: true, errors: [],
      details: { listingStatus: 'Listed', state: 'Maharashtra', incorporationYear: 1973, companyType: 'Public limited company', registrationNumber: '019786' },
    })
  })
  it('normalizes case and outer whitespace, keeping the original input', () => {
    const r = check(`\u00a0 ${CIN.toLowerCase()}\t`)
    expect(r).toMatchObject({ status: 'valid', normalized: CIN })
    expect(r.input).not.toBe(CIN)
  })
  it.each([
    [{ l: 'X' }, 'listing'], [{ nic: '17A10' }, 'industry'], [{ st: '1A' }, 'state'],
    [{ yr: '1849' }, 'year'], [{ yr: '2027' }, 'year'], [{ yr: '20X5' }, 'year'],
    [{ cls: 'P1C' }, 'type'], [{ reg: '12345A' }, 'registration'],
  ])('rejects %o at %s', (part, segment) => {
    const r = validateCIN(make(part), opts)
    expect(r.status).toBe('invalid')
    expect(segmentsOf(r.errors)).toEqual([segment])
    expect(r.details).toBeNull()
  })
  it('accepts year boundaries', () => {
    for (const yr of ['1850', '2026']) expect(check(make({ yr })).status).toBe('valid')
  })
  it('reports every bad segment at once', () => {
    expect(validateCIN(make({ l: 'X', yr: '1000', reg: 'ABCDEF' }), opts).errors).toHaveLength(3)
  })
  it.each([[CIN.slice(0, 18), 18], [`${CIN}99`, 23]])('reports length for %s', (value, n) => {
    expect(check(value).errors[0].message).toBe(`Invalid length: expected 21 characters, received ${n}.`)
  })
  it.each([[{ st: 'XX' }, 'state'], [{ cls: 'ZZZ' }, 'type']])('flags unknown code %o for review', (part, segment) => {
    const r = check(make(part))
    expect(r).toMatchObject({ status: 'review', isValid: false, errors: [] })
    expect(segmentsOf(r.reviewNotes)).toEqual([segment])
  })
  it('recognises every listed state and class code', () => {
    for (const st of Object.keys(STATE_CODES)) expect(check(make({ st })).status, st).toBe('valid')
    for (const cls of Object.keys(COMPANY_TYPES)) expect(check(make({ cls })).status, cls).toBe('valid')
  })
  it.each([['OR', 'OD'], ['TG', 'TS'], ['UR', 'UT']])('maps %s and %s to one state', (a, b) => {
    expect(STATE_CODES[a].state).toBe(STATE_CODES[b].state)
  })
  it('warns without invalidating', () => {
    expect(check(make({ l: 'L' }))).toMatchObject({ status: 'valid', warnings: [{ segment: 'listing' }] })
    expect(check(make({ reg: '000000' })).warnings).toHaveLength(1)
  })
})

describe('LLPIN', () => {
  it('accepts AAA-1234 in any case', () => {
    expect(parseLLPIN('aab-0367')).toEqual({ prefix: 'AAB', number: '0367' })
    expect(check(' aab-0367 ')).toMatchObject({ identifierType: 'LLPIN', status: 'valid', normalized: 'AAB-0367' })
    expect(check('LAB-1234').identifierType).toBe('LLPIN')
  })
  it('suggests the hyphen without auto-correcting', () => {
    const r = check('AAA1234')
    expect(r).toMatchObject({ status: 'invalid', normalized: 'AAA1234' })
    expect(r.errors[0].message).toContain('AAA-1234')
  })
  it.each([['AA1-1234', 'prefix'], ['AAA-123', 'number'], ['AAA-12345', 'number'], ['AAA-12-4', 'hyphen']])('explains %s', (value, segment) => {
    expect(validateLLPIN(value).errors[0].segment).toBe(segment)
  })
})

describe('unexpected input', () => {
  it.each([
    'hello world', '123456789012345678901', '!@#$%^&*', 'AAA–1234', 'AAA-12 34',
    `L17110 MH1973PLC019786`, `L17110MH1973PLC0197\u200b86`, 'L17110MH1973PLC01978６', 'F12345', 'X'.repeat(100000), '<script>alert(1)</script>',
  ])('rejects %#', (value) => {
    const r = check(value)
    expect(r.status).toBe('invalid')
    expect(r.details).toBeNull()
    expect(r.errors.length).toBeGreaterThan(0)
  })
  it('does not uppercase look-alike Unicode into valid letters', () => {
    expect(check('AAſ-1234').status).toBe('invalid')
  })
  it.each([undefined, null, 42, {}, []])('never throws on %o', (value) => {
    expect(check(value).status).toBe('invalid')
  })
  it('survives random strings', () => {
    let seed = 7
    const next = () => (seed = (seed * 48271) % 2147483647)
    for (let i = 0; i < 2000; i++) {
      const value = Array.from({ length: next() % 30 }, () => String.fromCharCode(next() % 300)).join('')
      expect(() => check(value)).not.toThrow()
    }
  })
})

describe('batch', () => {
  it.each(['', '\n \n\t\r\n'])('treats blank input as empty (%#)', (text) => {
    expect(validateBatch(text, opts).summary.total).toBe(0)
  })
  it('keeps line numbers, flags duplicates and summarises', () => {
    const { results, summary } = validateBatch(`${CIN}\r\n\r\nAAA-1234\r${CIN.toLowerCase()}\naaa-1234\nbad\n${make({ st: 'XX' })}`, opts)
    expect(results.map((r) => r.lineNumber)).toEqual([1, 3, 4, 5, 6, 7])
    expect(results.map((r) => r.duplicateOf)).toEqual([null, null, 1, 3, null, null])
    expect(summary).toEqual({ total: 6, valid: 4, review: 1, invalid: 1, companies: 3, llps: 2, duplicates: 2 })
  })
  it('allows exactly the limit and blocks above it', () => {
    const lines = (n) => Array(n).fill(CIN).join('\n')
    expect(validateBatch(lines(MAX_BATCH_SIZE), opts).results).toHaveLength(500)
    expect(validateBatch(lines(503), opts)).toMatchObject({ results: [], overLimitBy: 3 })
  })
})
