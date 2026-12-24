import { describe, it, expect } from 'vitest'
import { check, parse, lines } from '../src/utils/validator'
import { toCSV } from '../src/utils/csv'
const CIN = 'L17110MH1973PLC019786'

describe('validator', () => {
  it('decodes a CIN, including lowercase and padded input', () => {
    const r = check(`  ${CIN.toLowerCase()} `)
    expect(r.status).toBe('valid')
    expect(Object.fromEntries(r.fields)).toMatchObject({ State: 'Maharashtra', 'Incorporation year': '1973', 'ROC registration number': '019786' })
  })
  it.each(['AAA1234', 'aaa-1234'])('accepts LLPIN %s', s => expect(check(s)).toMatchObject({ type: 'LLPIN', status: 'valid', id: 'AAA1234' }))
  it.each([
    [CIN.slice(0, 20), '21 characters'], ['X' + CIN.slice(1), 'L or U'], ['L17A10' + CIN.slice(6), 'Industry code'],
    [CIN.replace('MH', 'XX'), 'state code'], [CIN.replace('1973', '2999'), 'Incorporation year'],
    [CIN.replace('1973', '19A3'), 'Incorporation year'], [CIN.slice(0, 20) + 'A', 'ROC number'],
    ['AAA123', '7 characters'], ['AA12345', '3 letters'], ['hello world!', 'Unrecognized'], ['x'.repeat(10000), 'Unrecognized']
  ])('rejects %s', (input, msg) => {
    const r = check(input)
    expect(r.status).toBe('invalid')
    expect(r.errors.join()).toContain(msg)
  })
  it('flags an unknown classification for review', () => expect(check(CIN.replace('PLC', 'ZZZ')).status).toBe('review'))
  it('handles empty, blank and duplicate lines', () => {
    expect(parse('')).toEqual([])
    expect(lines('\n\n a \n\n')).toEqual(['a'])
    expect(parse(`${CIN}\n\n${CIN.toLowerCase()}\nAAA1234`).map(r => r.count)).toEqual([2, 1])
  })
  it('handles 500 entries', () => expect(parse(Array.from({ length: 500 }, (_, i) => `AAA${String(i).padStart(4, '0')}`).join('\n'))).toHaveLength(500))
  it('exports safe CSV with blank CIN fields for LLPINs', () => {
    expect(toCSV(parse('AAA1234'))).toContain('"Structurally valid","","","","","",""')
    expect(toCSV(parse('=1+1'))).toContain(`"'=1+1"`)
  })
})
