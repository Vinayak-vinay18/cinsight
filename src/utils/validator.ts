import { STATES, CLASSES } from '../data/codes'

export const MAX = 500
export type Result = {
  id: string; input: string; count: number
  type: 'CIN' | 'LLPIN' | 'Unknown'
  status: 'valid' | 'review' | 'invalid'
  fields: [label: string, value: string][]
  errors: string[]; hint?: string
}

export const normalize = (s: string) => {
  const t = s.trim().toUpperCase()
  return /^[A-Z]{3}-\d{4}$/.test(t) ? t.replace('-', '') : t
}

export function validateCIN(id: string, year = new Date().getFullYear()) {
  const errors: string[] = []
  if (id.length !== 21) return { errors: [`A CIN has 21 characters; this has ${id.length}.`], fields: [] as Result['fields'], review: false }
  const [l, ind, st, yr, cls, roc] = [id[0], id.slice(1, 6), id.slice(6, 8), id.slice(8, 12), id.slice(12, 15), id.slice(15)]
  if (!/^[LU]$/.test(l)) errors.push(`Character 1 must be L or U, not "${l}".`)
  if (!/^\d{5}$/.test(ind)) errors.push(`Industry code (characters 2–6) must be 5 digits, not "${ind}".`)
  if (!STATES[st]) errors.push(`"${st}" (characters 7–8) is not a recognised state code.`)
  if (!/^\d{4}$/.test(yr) || +yr < 1850 || +yr > year) errors.push(`Incorporation year (characters 9–12) must be 1850–${year}, not "${yr}".`)
  if (!/^[A-Z]{3}$/.test(cls)) errors.push(`Classification (characters 13–15) must be 3 letters, not "${cls}".`)
  if (!/^\d{6}$/.test(roc)) errors.push(`ROC number (characters 16–21) must be 6 digits, not "${roc}".`)
  const fields: Result['fields'] = errors.length ? [] : [
    ['Listing status', l === 'L' ? 'Listed' : 'Unlisted'], ['Industry code', ind], ['State', STATES[st]],
    ['Incorporation year', yr], ['Company classification', CLASSES[cls] ?? 'Unrecognized classification code – manual verification required.'],
    ['ROC registration number', roc]]
  return { errors, fields, review: !errors.length && !CLASSES[cls] }
}

export const validateLLPIN = (id: string) =>
  /^[A-Z]{3}\d{4}$/.test(id) ? [] : [id.length !== 7
    ? `An LLPIN has 7 characters; this has ${id.length}.`
    : 'An LLPIN is 3 letters followed by 4 digits.']

export function check(input: string, count = 1): Result {
  const id = normalize(input)
  const base = { id, input: input.trim(), count, fields: [] as Result['fields'] }
  const clean = /^[A-Z0-9]+$/.test(id)
  if (clean && id.length >= 18 && id.length <= 24) {
    const { errors, fields, review } = validateCIN(id)
    return { ...base, type: 'CIN', fields, errors, status: errors.length ? 'invalid' : review ? 'review' : 'valid',
      hint: errors.length ? 'Compare each segment with the CIN guide below, and watch for O/0 or I/1 mix-ups.' : undefined }
  }
  if (clean && /^[A-Z]{2,4}\d/.test(id) && id.length >= 5 && id.length <= 9) {
    const errors = validateLLPIN(id)
    return { ...base, type: 'LLPIN', errors, status: errors.length ? 'invalid' : 'valid',
      fields: errors.length ? [] : [['Entity type', 'Limited Liability Partnership'], ['Structure', `${id.slice(0, 3)} (letters) + ${id.slice(3)} (digits)`]],
      hint: errors.length ? 'Use the form AAA1234 or AAA-1234.' : undefined }
  }
  return { ...base, type: 'Unknown', status: 'invalid', errors: ['Unrecognized identifier format.'], hint: 'Enter a 21-character CIN or a 7-character LLPIN, one per line.' }
}

export const lines = (text: string) => text.split(/\r?\n/).map(s => s.trim()).filter(Boolean)

export function parse(text: string): Result[] {
  const seen = new Map<string, { raw: string; n: number }>()
  for (const raw of lines(text)) {
    const k = normalize(raw), e = seen.get(k)
    if (e) e.n++; else seen.set(k, { raw, n: 1 })
  }
  return [...seen.values()].map(e => check(e.raw, e.n))
}
