import type { Result } from './validator'
const cell = (v: string) => {
  const safe = /^[=+\-@\t]/.test(v) ? `'${v}` : v // block spreadsheet formula injection
  return `"${safe.replace(/"/g, '""')}"`
}
const STATUS = { valid: 'Structurally valid', review: 'Needs manual verification', invalid: 'Invalid' }
export const label = (r: Result) => STATUS[r.status]
export function toCSV(rs: Result[]) {
  const cols = ['Listing status', 'State', 'Incorporation year', 'Industry code', 'Company classification', 'ROC registration number']
  const head = ['Identifier', 'Entity type', 'Validation status', ...cols, 'Error message']
  return [head, ...rs.map(r => {
    const f = Object.fromEntries(r.fields)
    return [r.id, r.type, label(r), ...cols.map(c => f[c] ?? ''), r.errors.join(' ')]
  })].map(row => row.map(cell).join(',')).join('\r\n')
}
