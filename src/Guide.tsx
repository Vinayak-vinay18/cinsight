import { useState } from 'react'
import { ClipboardPaste, ScanSearch, BookOpenCheck } from 'lucide-react'

const PARTS = [
  ['L', 'Listing status', 'L means listed and U means unlisted, as recorded in the CIN.'],
  ['17110', 'Industry code', 'Five digits for economic activity. CINsight shows the code but does not name the industry, because the classification edition it follows is not confirmed here.'],
  ['MH', 'State code', 'State of the registered office. MH is Maharashtra.'],
  ['1973', 'Incorporation year', 'The year the company was incorporated.'],
  ['PLC', 'Classification', 'Ownership type, such as PLC (public) or PTC (private).'],
  ['019786', 'ROC number', 'Six-digit registration number given by the Registrar of Companies.']]
const STEPS = [[ClipboardPaste, 'Enter identifiers', 'Paste one per line, up to 500.'], [ScanSearch, 'Validate and decode', 'Each segment is checked in your browser.'], [BookOpenCheck, 'Understand the results', 'Read the decoded fields or the exact errors.']] as const

export function Guide() {
  const [i, setI] = useState(0)
  return (
    <>
      <section id="guide" className="bg-white py-12"><div className="wrap">
        <h2 className="text-2xl font-bold">How a CIN is built</h2>
        <p className="text-slate-600">Select a segment to see what it means.</p>
        <div className="mt-4 flex flex-wrap gap-1">{PARTS.map((p, k) =>
          <button key={p[1]} aria-pressed={i === k} aria-label={`${p[1]}: ${p[0]}`} onClick={() => setI(k)}
            className={`min-h-11 min-w-11 rounded-md border-b-4 px-2 text-lg font-semibold tracking-wider sm:text-2xl ${i === k ? 'border-deep bg-brand/15' : 'border-line bg-mist'}`}>{p[0]}</button>)}</div>
        <p className="mt-4" aria-live="polite"><strong>{PARTS[i][1]}.</strong> {PARTS[i][2]}</p>
        <h3 className="mt-8 text-lg font-semibold">What is an LLPIN?</h3>
        <p className="text-slate-600">It identifies a Limited Liability Partnership: three letters and four digits (AAA1234 or AAA-1234). Its characters do not encode state, year or ownership type.</p>
      </div></section>
      <section id="how" className="wrap py-12">
        <h2 className="text-2xl font-bold">How it works</h2>
        <ol className="mt-4 grid gap-4 sm:grid-cols-3">{STEPS.map(([Icon, t, d], k) =>
          <li key={t}><Icon className="text-brand" /><h3 className="mt-2 font-semibold">{k + 1}. {t}</h3><p className="text-sm text-slate-600">{d}</p></li>)}</ol>
      </section>
      <footer id="about" className="border-t border-line bg-white py-8 text-sm"><div className="wrap space-y-3">
        <p><strong>CINsight by FileSure.</strong> Making Indian corporate information easier to understand.</p>
        <p className="flex gap-4 text-deep"><a href="#guide">CIN Guide</a><a href="#about">About</a><a href="https://filesure.in" target="_blank" rel="noreferrer">FileSure</a></p>
        <p className="text-slate-600">This tool validates the structure of CINs and LLPINs. A structurally valid identifier does not confirm that a company or LLP is currently registered, active, or listed. For official verification, consult Ministry of Corporate Affairs (MCA) records. State and classification codes come from public guides, not an official MCA master list.</p>
      </div></footer>
    </>
  )
}
