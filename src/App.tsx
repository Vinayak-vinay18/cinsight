import { useState } from 'react'
import { Menu, X, CheckCircle2, AlertTriangle, XCircle, Copy, Download, ChevronDown, ScanSearch } from 'lucide-react'
import { MAX, lines, parse, type Result } from './utils/validator'
import { toCSV, label } from './utils/csv'
import { Guide } from './Guide'

const SAMPLE = 'L17110MH1973PLC019786\nU72900KA2020PTC134567\nAAA-1234\nU12345XX2020PTC000001'
const NAV = [['CIN Decoder', 'decoder'], ['How it works', 'how'], ['CIN Guide', 'guide'], ['About', 'about']]
const TONE = { valid: ['text-ok', CheckCircle2], review: ['text-warn', AlertTriangle], invalid: ['text-bad', XCircle] } as const
const details = (r: Result) => [`Identifier: ${r.id}`, `Type: ${r.type}`, `Status: ${label(r)}`, ...r.fields.map(f => f.join(': ')), ...r.errors, r.hint].filter(Boolean).join('\n')

function Card({ r, copy }: { r: Result; copy: (t: string) => void }) {
  const [open, setOpen] = useState(r.status !== 'valid')
  const [color, Icon] = TONE[r.status]
  return (
    <li className="rounded-xl border border-line bg-white">
      <button className="flex w-full items-center gap-3 p-4 text-left" aria-expanded={open} onClick={() => setOpen(!open)}>
        <Icon className={`shrink-0 ${color}`} size={20} />
        <span className="min-w-0 flex-1">
          <span className="block break-all font-semibold tracking-wide">{r.input.slice(0, 80)}</span>
          <span className={`text-sm ${color}`}>{r.type} · {label(r)}{r.count > 1 && ` · entered ${r.count} times`}</span>
        </span>
        <ChevronDown size={18} className={open ? 'rotate-180' : ''} />
      </button>
      {open && <div className="border-t border-line p-4 text-sm">
        <dl className="grid gap-3 sm:grid-cols-2">{r.fields.map(([k, v]) => <div key={k}><dt className="text-slate-500">{k}</dt><dd className="font-medium">{v}</dd></div>)}</dl>
        {r.errors.map(e => <p key={e} className="text-bad">{e}</p>)}
        {r.hint && <p className="mt-2 text-slate-600">{r.hint}</p>}
        <div className="mt-4 flex flex-wrap gap-2">
          <button className="btn" onClick={() => copy(r.id)}><Copy size={16} />Copy identifier</button>
          <button className="btn" onClick={() => copy(details(r))}>Copy details</button>
        </div>
      </div>}
    </li>
  )
}

export default function App() {
  const [text, setText] = useState('')
  const [results, setResults] = useState<Result[] | null>(null)
  const [run, setRun] = useState(0)
  const [toast, setToast] = useState('')
  const [menu, setMenu] = useState(false)
  const n = lines(text).length
  const over = n > MAX

  const notify = (m: string) => { setToast(m); setTimeout(() => setToast(''), 2500) }
  const copy = (t: string) => navigator.clipboard.writeText(t).then(() => notify('Copied'), () => notify('Copy failed. Select the text and copy it manually.'))
  const validate = () => {
    setResults(parse(text)); setRun(run + 1)
    setTimeout(() => document.getElementById('results')?.scrollIntoView(), 0)
  }
  const download = () => {
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob(['\uFEFF' + toCSV(results!)], { type: 'text/csv' }))
    a.download = 'cinsight-results.csv'; a.click(); URL.revokeObjectURL(a.href); notify('CSV downloaded')
  }
  const links = NAV.map(([t, h]) => <a key={h} href={`#${h}`} onClick={() => setMenu(false)} className="py-2 text-sm font-medium hover:text-brand">{t}</a>)
  const count = (f: (r: Result) => boolean) => results?.filter(f).length ?? 0

  return (
    <div className="bg-mist">
      <header className="sticky top-0 z-10 border-b border-line bg-white">
        <nav className="wrap flex h-16 items-center justify-between">
          <a href="#" className="flex items-center gap-2 text-lg font-bold"><ScanSearch className="text-brand" />CINsight<span className="text-xs font-normal text-slate-500">by FileSure</span></a>
          <div className="hidden gap-6 md:flex">{links}</div>
          <button className="btn md:hidden" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button>
        </nav>
        {menu && <div className="wrap flex flex-col pb-3 md:hidden">{links}</div>}
      </header>

      <main>
        <section id="decoder" className="bg-linear-to-b from-brand/10 to-mist pt-12 pb-10">
          <div className="wrap">
            <p className="text-sm font-medium text-deep">Free corporate identifier checker</p>
            <h1 className="mt-2 text-3xl font-bold sm:text-5xl">Understand every CIN. Instantly.</h1>
            <p className="mt-3 max-w-2xl text-slate-600">Decode Indian Corporate Identity Numbers and LLP Identification Numbers. Everything runs in your browser.</p>
            <div className="mt-8 rounded-2xl border border-line bg-white p-5 shadow-sm">
              <label htmlFor="ids" className="text-lg font-semibold">Enter your company identifiers</label>
              <p id="help" className="text-sm text-slate-600">Enter one CIN or LLPIN per line. Spaces and blank lines are handled automatically.</p>
              <textarea id="ids" aria-describedby="help" rows={7} value={text} spellCheck={false}
                onChange={e => { setText(e.target.value); setResults(null) }}
                placeholder={'L17110MH1973PLC019786\nAAA1234\nU72900KA2020PTC134567'}
                className="mt-3 w-full rounded-lg border border-line p-3 uppercase placeholder:normal-case" />
              <p className={`text-sm ${over ? 'text-bad' : 'text-slate-500'}`} role="status">
                {over ? `${n} entries. The limit is ${MAX}; remove ${n - MAX} to continue.` : n ? `${n} entries, ${text.length} characters` : 'Paste or type an identifier to begin.'}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button className="btn !border-deep?!bg-deep text-white" disabled={!n || over} onClick={validate}>Validate</button>
                <button className="btn" onClick={() => { setText(SAMPLE); setResults(null) }}>Load sample</button>
                <button className="btn" disabled={!text} onClick={() => { setText(''); setResults(null) }}>Clear</button>
              </div>
            </div>
          </div>
        </section>

        {results && <section id="results" className="wrap pb-10">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-2xl font-bold">Validation results</h2>
            <button className="btn" onClick={download}><Download size={16} />Download CSV</button>
          </div>
          <div className="my-4 grid grid-cols-2 gap-3 md:grid-cols-5">
            {([['Unique identifiers', results.length, 'text-deep'],
              ['Valid CINs', count(r => r.type === 'CIN' && r.status === 'valid'), 'text-ok'],
              ['Valid LLPINs', count(r => r.type === 'LLPIN' && r.status === 'valid'), 'text-ok'],
              ['Need review', count(r => r.status === 'review'), 'text-warn'],
              ['Invalid', count(r => r.status === 'invalid'), 'text-bad']] as const).map(([k, v, c]) =>
              <div key={k} className="rounded-xl border border-line bg-white p-4"><div className={`text-2xl font-bold ${c}`}>{v}</div><div className="text-sm">{k}</div></div>)}
          </div>
          <ul className="space-y-3">{results.map(r => <Card key={run + r.id} r={r} copy={copy} />)}</ul>
        </section>}
        <Guide />
      </main>
      <div role="status" className="fixed inset-x-4 bottom-4 flex justify-center">{toast && <span className="rounded-lg bg-navy px-4 py-2 text-sm text-white">{toast}</span>}</div>
    </div>
  )
}
