import { useEffect, useId, useRef, useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { Activity, Braces, Calculator, Download, FileSpreadsheet, FlaskConical, RotateCcw, Sigma, Upload } from 'lucide-react'
import { downloadFile, downloadSvg } from '../../lib/projects'
import type { LabProps } from '../../lib/projects'
import { CALCULATOR_ENGINE_VERSION, displayNumber } from './presentation'
import type { Cell, Result, ResultsTable, Series } from './engine'
import { currentForm, isCalculatorProject, isCalculatorMode, makeProject, modes } from './project'
import type { CalculatorForm, CalculatorMode, CalculatorProject } from './project'
import { unitGroups } from './units'
import './calculator.css'

const categories = [
  { label: 'Aritmetica', icon: Calculator, entries: ['real', 'rational', 'complex', 'units'] },
  { label: 'Algebra lineare', icon: Braces, entries: ['system', 'lu', 'qr', 'svd'] },
  { label: 'Analisi', icon: Activity, entries: ['roots', 'derivative', 'integral'] },
  { label: 'Dati e simulazione', icon: FlaskConical, entries: ['csv', 'simulation'] },
] as const

const operationDescriptions: Record<CalculatorMode, string> = {
  real: 'Costanti pi ed e, funzioni come sqrt, sin, cos e log, angoli in radianti.',
  rational: 'Operazioni esatte su interi, frazioni e decimali finiti. Le potenze richiedono esponenti interi.',
  complex: 'Scrivi i o 2i. Puoi usare sqrt, exp, log, sin, cos, tan, abs, arg, conj, re e im.',
  units: 'Scegli una grandezza e due unità compatibili. Anche il valore di partenza può essere un’espressione.',
  system: 'Sistema Ax = b. Scrivi una riga di A per linea e separa i numeri con spazi. Usa il punto decimale.',
  lu: 'Fattorizza una matrice quadrata con pivot parziale. Usa una riga per linea e il punto decimale.',
  qr: 'Fattorizza una matrice rettangolare o quadrata. Usa una riga per linea e il punto decimale.',
  svd: 'Calcola valori singolari, rango e fattori della SVD compatta. Usa il punto decimale.',
  roots: 'Trova candidati nell’intervallo con campionamento e bisezione. Usa x come variabile.',
  derivative: 'Stima la derivata in un punto e confronta le differenze unilaterali. Puoi lasciare h automatico.',
  integral: 'Integra una funzione reale su un intervallo finito. Usa x come variabile.',
  csv: 'Usa un CSV con intestazioni, separato da virgole, punti e virgola o tabulazioni. Scegli y per aggiungere la regressione.',
  simulation: 'Scegli il fenomeno, il numero di prove e un seme. Lo stesso seme riproduce la sequenza.',
}

const matrixModes: CalculatorMode[] = ['system', 'lu', 'qr', 'svd']
const functionModes: CalculatorMode[] = ['roots', 'derivative', 'integral']

function format(value: Cell): string {
  if (typeof value === 'number') return displayNumber(value)
  return value ?? '—'
}

function exportTable(table: ResultsTable, mode: CalculatorMode) {
  function csvCell(value: Cell) {
    if (value === null) return ''
    if (typeof value === 'number') return String(value)
    const text = /^[=+\-@\t\r\n]/u.test(value) ? "'" + value : value
    return '"' + text.replace(/"/g, '""') + '"'
  }
  const rows = [table.columns, ...table.rows].map(row => row.map(csvCell).join(',')).join('\r\n')
  const title = table.title.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]+/gu, '-')
  downloadFile('calcolatrice-' + mode + '-' + title + '.csv', '\uFEFF' + rows, 'text/csv;charset=utf-8')
}

function ResultPlot({ series, enabled }: { series: Series; enabled: boolean }) {
  const svg = useRef<SVGSVGElement>(null)
  const chartTitle = useId()
  const description = useId()
  const coordinates = [...series.points, ...(series.line ?? [])]
  if (coordinates.length === 0) return null
  let minX = Infinity
  let maxX = -Infinity
  let minY = Infinity
  let maxY = -Infinity
  for (const [x, y] of coordinates) {
    minX = Math.min(minX, x)
    maxX = Math.max(maxX, x)
    minY = Math.min(minY, y)
    maxY = Math.max(maxY, y)
  }
  const bound = (min: number, max: number) => {
    const padding = max === min ? Math.max(0.25, Math.abs(min) * 0.05) : (max - min) * 0.08
    return [min - padding, max + padding]
  }
  const [xStart, xEnd] = bound(minX, maxX)
  const [yStart, yEnd] = bound(minY, maxY)
  const px = (x: number) => 78 + (x - xStart) / (xEnd - xStart) * 538
  const py = (y: number) => 239 - (y - yStart) / (yEnd - yStart) * 213
  const tickIndices = [0, 1, 2, 3, 4]
  const stride = Math.max(1, Math.ceil(series.points.length / 420))
  const markers = series.points.filter((_, index) => index % stride === 0)
  return (
    <figure className="calc-chart">
      <figcaption>
        <strong>{series.title}</strong>
        {stride > 1 && <span className="muted"> Anteprima di {markers.length} su {series.points.length} punti.</span>}
      </figcaption>
      <svg ref={svg} viewBox="0 0 650 290" role="img" aria-labelledby={chartTitle + ' ' + description} xmlns="http://www.w3.org/2000/svg">
        <title id={chartTitle}>{series.title}</title>
        <desc id={description}>{series.xLabel} sull’asse orizzontale, {series.yLabel} sull’asse verticale. I valori completi sono disponibili nella tabella.</desc>
        <rect x="0" y="0" width="650" height="290" fill="#f7faff" />
        <g fontFamily="system-ui, sans-serif" fill="#385687" fontSize="11">
          {tickIndices.map(index => {
            const x = xStart + (xEnd - xStart) * (index / 4)
            const y = yStart + (yEnd - yStart) * (index / 4)
            return <g key={index}>
              <path d={'M ' + px(x) + ' 26 V 239 M 78 ' + py(y) + ' H 616'} stroke="#d6e3f4" fill="none" />
              <text x={px(x)} y="257" textAnchor="middle">{displayNumber(x)}</text>
              <text x="70" y={py(y) + 4} textAnchor="end">{displayNumber(y)}</text>
            </g>
          })}
          <path d="M 78 26 V 239 H 616" stroke="#7890b2" fill="none" />
          <text x="347" y="279" textAnchor="middle">{series.xLabel}</text>
          <text x="14" y="133" textAnchor="middle" transform="rotate(-90 14 133)">{series.yLabel}</text>
        </g>
        {series.line && <polyline points={series.line.map(([x, y]) => px(x) + ',' + py(y)).join(' ')} stroke="#d95727" strokeWidth="2" fill="none" />}
        {markers.map(([x, y], i) => <circle key={i} cx={px(x)} cy={py(y)} r="3" fill="#194fd7" />)}
      </svg>
      <button type="button" className="button secondary" onClick={() => svg.current && downloadSvg(svg.current, 'calcolatrice-grafico.svg')} disabled={!enabled}>
        <Download size={15} aria-hidden="true" /> Grafico SVG
      </button>
    </figure>
  )
}

function ResultTables({ tables, mode, enabled }: { tables: ResultsTable[]; mode: CalculatorMode; enabled: boolean }) {
  return tables.map(table => (
    <section className="calc-result-table" key={table.title}>
      <div className="calc-table-header">
        <h4>{table.title}</h4>
        <button type="button" className="button secondary" onClick={() => exportTable(table, mode)} disabled={!enabled}>
          <Download size={15} aria-hidden="true" /> CSV
        </button>
      </div>
      {table.rows.length === 0 ? <p className="muted">Nessuna riga da visualizzare.</p> : <>
        <div className="table-scroll" tabIndex={0} role="region" aria-label={table.title}>
          <table>
            <thead><tr>{table.columns.map((label, i) => <th key={i} scope="col">{label}</th>)}</tr></thead>
            <tbody>{table.rows.slice(0, 60).map((row, i) => <tr key={i}>{row.map((value, j) => <td key={j}>{format(value)}</td>)}</tr>)}</tbody>
          </table>
        </div>
        {table.rows.length > 60 && <p className="muted">Anteprima di 60 su {table.rows.length} righe. Il CSV contiene l’intera tabella.</p>}
      </>}
    </section>
  ))
}

export default function CalculatorLab({ preset, project, onProjectChange, onValidate }: LabProps) {
  const [draft, setDraft] = useState<CalculatorProject>(() => isCalculatorProject(project) ? project : makeProject(preset))
  const [result, setResult] = useState<{ data: Result; operation: CalculatorMode; form: CalculatorForm }>()
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(true)
  const worker = useRef<Worker>(null)
  const sequence = useRef(0)
  const sent = useRef<{ operation: CalculatorMode; form: CalculatorForm }>(null)
  const inputId = useId()
  const { active } = draft
  const form = currentForm(draft)
  const matchesResult = result?.operation === active && result.form === form
  const category = categories.find(entry => (entry.entries as readonly CalculatorMode[]).includes(active)) ?? categories[0]

  function run(operation: CalculatorMode, nextForm: CalculatorForm) {
    if (!worker.current) {
      setError('Il motore di calcolo in background non è disponibile.')
      setBusy(false)
      return
    }
    setError('')
    setBusy(true)
    sent.current = { operation, form: nextForm }
    worker.current.postMessage({ id: ++sequence.current, operation, form: nextForm })
  }

  useEffect(() => {
    try {
      const instance = new Worker(new URL('./calculator.worker.ts', import.meta.url), { type: 'module' })
      worker.current = instance
      instance.onmessage = (event: MessageEvent<{ id: number; result?: Result; error?: string }>) => {
        const message = event.data
        if (message.id !== sequence.current) return
        setBusy(false)
        if (message.error) {
          setError(message.error)
          setResult(undefined)
        } else if (sent.current && message.result) setResult({ ...sent.current, data: message.result })
      }
      instance.onerror = () => {
        setBusy(false)
        setError('Il motore di calcolo si è interrotto. Riapri il laboratorio e riprova.')
      }
      run(active, form)
      return () => {
        instance.terminate()
        worker.current = null
      }
    } catch {
      setBusy(false)
      setError('Impossibile avviare il motore di calcolo in background.')
    }
  }, [])

  useEffect(() => { onValidate(isCalculatorProject) }, [onValidate])
  useEffect(() => { onProjectChange(draft) }, [draft, onProjectChange])

  function updateForm(patch: CalculatorForm) {
    ++sequence.current
    setBusy(false)
    setError('')
    setDraft(previous => ({
      ...previous, forms: { ...previous.forms, [previous.active]: { ...currentForm(previous), ...patch } },
    }))
  }

  function selectOperation(operation: CalculatorMode) {
    if (operation === active) return
    const next = { ...draft, active: operation }
    setDraft(next)
    setResult(undefined)
    run(operation, currentForm(next))
  }

  function resetExample() {
    const next = { ...draft, forms: { ...draft.forms } }
    delete next.forms[active]
    setDraft(next)
    run(active, currentForm(next))
  }

  function input(name: string, title: string, placeholder = '') {
    return <label className="calc-field" htmlFor={inputId + name}>
      <span>{title}</span>
      <input className="field" id={inputId + name} value={form[name] ?? ''} onChange={event => updateForm({ [name]: event.target.value })}
        placeholder={placeholder} maxLength={512} spellCheck={false} />
    </label>
  }

  function area(name: string, title: string, rows: number, maximum = 8000) {
    return <label className="calc-field" htmlFor={inputId + name}>
      <span>{title}</span>
      <textarea className="field calc-code-input" id={inputId + name} value={form[name] ?? ''} onChange={event => updateForm({ [name]: event.target.value })}
        rows={rows} maxLength={maximum} spellCheck={false} />
    </label>
  }

  async function loadCsv(event: ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0]
    event.currentTarget.value = ''
    if (!file) return
    if (file.size > 2_000_000) {
      setError('Scegli un file CSV o TSV con dimensione massima di 2 MB.')
      return
    }
    const request = ++sequence.current
    setBusy(false)
    try {
      const csv = await file.text()
      if (request !== sequence.current) return
      const nextForm = { csv, columnX: '', columnY: '' }
      setDraft(previous => ({ ...previous, forms: { ...previous.forms, csv: nextForm } }))
      run('csv', nextForm)
    } catch {
      if (request !== sequence.current) return
      setError('Il file selezionato non è leggibile.')
    }
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    run(active, form)
  }

  function exportResult() {
    if (!matchesResult || !result) return
    const payload = {
      schemaVersion: 1, engineVersion: CALCULATOR_ENGINE_VERSION,
      operation: result.operation, input: result.form, conventions: { angles: 'rad', decimal: '.' },
      output: result.data,
    }
    downloadFile('calcolatrice-' + result.operation + '-risultati.json', JSON.stringify(payload, null, 2), 'application/json;charset=utf-8')
  }

  const unitGroup = unitGroups.find(entry => entry.id === form.unitGroup) ?? unitGroups[0]
  const resultData = result?.data
  return (
    <div className="lab calc-lab">
      <div className="calc-category-nav" role="group" aria-label="Categorie della calcolatrice">
        {categories.map(entry => {
          const Icon = entry.icon
          return <button key={entry.label} type="button" className={entry === category ? 'calc-category selected' : 'calc-category'}
            onClick={() => { if (entry !== category) selectOperation(entry.entries[0]) }} aria-pressed={entry === category}>
            <Icon size={17} aria-hidden="true" />{entry.label}
          </button>
        })}
      </div>
      <div className="calc-layout">
        <form className="lab-panel calc-control-panel" onSubmit={onSubmit}>
          <div className="calc-panel-heading">
            <h3>Impostazioni</h3>
            <Calculator size={19} aria-hidden="true" />
          </div>
          <label className="calc-field" htmlFor={inputId + 'operation'}>
            <span>Operazione</span>
            <select className="field" id={inputId + 'operation'} value={active} onChange={event => {
              if (isCalculatorMode(event.target.value)) selectOperation(event.target.value)
            }}>
              {category.entries.map(entry => <option key={entry} value={entry}>{modes[entry].title}</option>)}
            </select>
          </label>
          <p className="calc-help muted">{operationDescriptions[active]}</p>
          <div className="calc-fields">
            {['real', 'rational', 'complex'].includes(active) && input('expression', 'Espressione')}
            {matrixModes.includes(active) && area('matrix', 'Matrice A', 5)}
            {active === 'system' && area('vector', 'Vettore b', 2)}
            {functionModes.includes(active) && input('expression', 'Funzione f(x)')}
            {(active === 'roots' || active === 'integral') && <>
              <div className="calc-field-row">{input('start', 'Estremo a')}{input('end', 'Estremo b')}</div>
              {input('tolerance', 'Tolleranza')}
            </>}
            {active === 'derivative' && <div className="calc-field-row">{input('point', 'Punto x')}{input('step', 'Passo h', 'Automatico')}</div>}
            {active === 'units' && <>
              <label className="calc-field" htmlFor={inputId + 'unitGroup'}><span>Grandezza</span>
                <select className="field" id={inputId + 'unitGroup'} value={unitGroup.id} onChange={event => {
                  const next = unitGroups.find(group => group.id === event.target.value)
                  if (next) updateForm({ unitGroup: next.id, from: next.units[0].id, to: next.units[1].id })
                }}>
                  {unitGroups.map(group => <option key={group.id} value={group.id}>{group.title}</option>)}
                </select>
              </label>
              {input('expression', 'Valore')}
              <div className="calc-field-row">
                {(['from', 'to'] as const).map(key => <label className="calc-field" htmlFor={inputId + key} key={key}>
                  <span>{key === 'from' ? 'Da' : 'A'}</span>
                  <select className="field" id={inputId + key} value={form[key]} onChange={event => updateForm({ [key]: event.target.value })}>
                    {unitGroup.units.map(unit => <option key={unit.id} value={unit.id}>{unit.name}</option>)}
                  </select>
                </label>)}
              </div>
            </>}
            {active === 'csv' && <>
              <label className="button secondary calc-file-button"><Upload size={16} aria-hidden="true" /> Apri CSV o TSV
                <input type="file" accept=".csv,.tsv,text/csv,text/tab-separated-values" onChange={event => void loadCsv(event)} />
              </label>
              {area('csv', 'Dati CSV', 7, 2_000_000)}
              <div className="calc-field-row">{input('columnX', 'Colonna x', 'Prima colonna')}{input('columnY', 'Colonna y', 'Facoltativa')}</div>
            </>}
            {active === 'simulation' && <>
              <label className="calc-field" htmlFor={inputId + 'experiment'}><span>Esperimento</span>
                <select className="field" id={inputId + 'experiment'} value={form.experiment} onChange={event => updateForm({ experiment: event.target.value })}>
                  <option value="pi">Stima di π</option><option value="coin">Lanci di una moneta</option><option value="dice">Lanci di un dado</option>
                </select>
              </label>
              <div className="calc-field-row">{input('trials', 'Numero di prove')}{input('seed', 'Seme')}</div>
            </>}
          </div>
          <div className="lab-actions calc-actions">
            <button type="submit" className="button primary" disabled={busy}><Sigma size={16} aria-hidden="true" /> Calcola</button>
            <button type="button" className="button secondary" onClick={resetExample}><RotateCcw size={15} aria-hidden="true" /> Esempio</button>
          </div>
          {error && <p className="calc-error" role="alert">{error}</p>}
          <p className="calc-status muted" role="status">{busy ? 'Calcolo in corso…' : resultData && !matchesResult ? 'Parametri modificati. Ricalcola per aggiornare il risultato.' : ''}</p>
        </form>
        <section className="lab-panel calc-results" aria-labelledby={inputId + 'result'}>
          <div className="calc-panel-heading">
            <h3 id={inputId + 'result'}>Risultati</h3>
            <button className="button secondary" type="button" onClick={exportResult} disabled={!matchesResult || busy}>
              <Download size={15} aria-hidden="true" /> Dati JSON
            </button>
          </div>
          {resultData ? <>
            <div className="calc-result-hero" aria-live="polite">
              <span>{resultData.label}</span>
              <strong>{format(resultData.headline)}</strong>
            </div>
            <p className="calc-method">{resultData.method}</p>
            {resultData.metrics && <dl className="calc-metrics">
              {resultData.metrics.map(([title, value]) => <div key={title}><dt>{title}</dt><dd>{format(value)}</dd></div>)}
            </dl>}
            {resultData.note && <p className="calc-note">{resultData.note}</p>}
            {resultData.plot && <ResultPlot series={resultData.plot} enabled={!!matchesResult && !busy} />}
            {resultData.matrices?.map(([title, matrix]) => (
              <ResultTables key={title} mode={active} enabled={!!matchesResult && !busy}
                tables={[{ title, columns: matrix[0].map((_, i) => String(i + 1)), rows: matrix }]} />
            ))}
            {resultData.tables && <ResultTables tables={resultData.tables} mode={active} enabled={!!matchesResult && !busy} />}
          </> : <div className="calc-empty muted"><FileSpreadsheet size={32} aria-hidden="true" />
            <p>{busy ? 'Preparazione dei risultati…' : 'Modifica i parametri e avvia il calcolo.'}</p>
          </div>}
        </section>
      </div>
    </div>
  )
}
