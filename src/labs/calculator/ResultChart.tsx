import { useId, useRef } from 'react'
import { Download } from 'lucide-react'
import { downloadSvg } from '../../lib/projects'
import type { Chart, Histogram, Series } from './engine'
import { displayNumber } from './presentation'

type Point = [number, number]
type Axis = { ticks: number[]; position: (value: number) => number }

const width = 640
const height = 292
const frame = { left: 105, right: 610, top: 47, bottom: 227 }
const ink = '#183957'
const muted = '#526f86'
const blue = '#194fd7'
const orange = '#ba451e'
const teal = '#14796d'

function interval(low: number, high: number, padded = true) {
  const distance = high - low
  const margin = distance === 0 ? (Math.abs(low) * .08 || .5) : padded ? distance * .07 : 0
  return [Number.isFinite(low - margin) ? low - margin : low, Number.isFinite(high + margin) ? high + margin : high] as const
}

function linearTicks(low: number, high: number) {
  const ideal = (high - low) / 4
  const magnitude = 10 ** Math.floor(Math.log10(ideal))
  const factor = [1, 2, 2.5, 5, 10].find(value => value * magnitude >= ideal)
  const step = (factor ?? 0) * magnitude
  if (Number.isFinite(step) && step > 0) {
    const first = Math.ceil(low / step) * step
    const ticks = [...new Set(Array.from({ length: 6 }, (_, index) => first + index * step))]
      .filter(tick => tick >= low && tick <= high)
    if (ticks.length > 1) return ticks
  }
  return [0, .25, .5, .75, 1].map(fraction => low * (1 - fraction) + high * fraction)
}

function axis(low: number, high: number, start: number, end: number, ticks?: number[]): Axis {
  const scale = Math.max(Math.abs(low), Math.abs(high)) || 1
  const spread = high - low
  const ratio = (value: number) => {
    if (spread === 0) return .5
    if (Number.isFinite(spread)) return (value - low) / spread
    return (value / scale - low / scale) / (high / scale - low / scale)
  }
  return { ticks: [...new Set(ticks ?? linearTicks(low, high))], position: value => start + ratio(value) * (end - start) }
}

function tickText(values: number[]) {
  const proposed = values.map(displayNumber)
  return new Set(proposed).size === proposed.length ? proposed
    : values.map(value => value.toPrecision(17).replace('.', ','))
}

function axisLabel(label: string) {
  return label.length > 38 ? label.slice(0, 37) + '…' : label
}

function ChartAxes({ x, y, xLabel, yLabel }: { x: Axis; y: Axis; xLabel: string; yLabel: string }) {
  const xText = tickText(x.ticks)
  const yText = tickText(y.ticks)
  return <g fontFamily="system-ui, sans-serif" fill={muted} fontSize="12">
    <rect x={frame.left} y={frame.top} width={frame.right - frame.left} height={frame.bottom - frame.top} fill="#fff" />
    {x.ticks.map((value, index) => <g key={index}>
      <path d={'M' + x.position(value) + ' ' + frame.top + 'V' + frame.bottom} stroke="#dfebf5" />
      <text x={x.position(value)} y={247} textAnchor="middle" fontSize={xText[index].length > 15 ? 8 : undefined}>{xText[index]}</text>
    </g>)}
    {y.ticks.map((value, index) => <g key={index}>
      <path d={'M' + frame.left + ' ' + y.position(value) + 'H' + frame.right} stroke="#dfebf5" />
      <text x={frame.left - 8} y={y.position(value) + 4} textAnchor="end" fontSize={yText[index].length > 15 ? 8 : undefined}>{yText[index]}</text>
    </g>)}
    <path d={'M' + frame.left + ' ' + frame.top + 'V' + frame.bottom + 'H' + frame.right} stroke="#7792ac" fill="none" />
    <text x={357} y={275} fill={ink} fontSize="14" fontWeight="600" textAnchor="middle"><title>{xLabel}</title>{axisLabel(xLabel)}</text>
    <text x={24} y={137} fill={ink} fontSize="14" fontWeight="600" textAnchor="middle" transform="rotate(-90 24 137)">
      <title>{yLabel}</title>{axisLabel(yLabel)}
    </text>
  </g>
}

function preview(points: Point[], maximum = 420) {
  if (points.length <= maximum) return points
  const extrema = [0, 0, 0, 0]
  for (let i = 1; i < points.length; i++) {
    const [x, y] = points[i]
    if (x < points[extrema[0]][0]) extrema[0] = i
    if (x > points[extrema[1]][0]) extrema[1] = i
    if (y < points[extrema[2]][1]) extrema[2] = i
    if (y > points[extrema[3]][1]) extrema[3] = i
  }
  const indices = new Set(extrema)
  for (let i = 0; i < maximum - 4; i++) indices.add(Math.round(i * (points.length - 1) / (maximum - 5)))
  return [...indices].sort((first, second) => first - second).map(index => points[index])
}

function SeriesMarks({ chart, markers }: { chart: Series; markers: Point[] }) {
  const coordinates = [...chart.points, ...(chart.line ?? [])]
  const first = coordinates[0]
  let lowX = first[0], highX = first[0], lowY = first[1], highY = first[1]
  for (const point of coordinates) {
    lowX = Math.min(lowX, point[0])
    highX = Math.max(highX, point[0])
    lowY = Math.min(lowY, point[1])
    highY = Math.max(highY, point[1])
  }
  if (chart.zeroReference) {
    const absolute = Math.max(Math.abs(lowY), Math.abs(highY))
    lowY = -absolute
    highY = absolute
  }
  const x = axis(...interval(lowX, highX), frame.left, frame.right)
  const y = axis(...interval(lowY, highY), frame.bottom, frame.top)
  return <>
    <ChartAxes x={x} y={y} xLabel={chart.xLabel} yLabel={chart.yLabel} />
    {chart.zeroReference && <path d={'M' + frame.left + ' ' + y.position(0) + 'H' + frame.right} stroke="#56748c" strokeWidth="1.5" strokeDasharray="5 4" />}
    {chart.line && <polyline points={chart.line.map(([a, b]) => x.position(a) + ',' + y.position(b)).join(' ')}
      stroke={orange} strokeWidth="2.5" strokeDasharray={markers.length ? '7 4' : undefined} fill="none" />}
    {markers.map(([a, b], i) => <circle key={i} cx={x.position(a)} cy={y.position(b)} r="4" fill={blue} fillOpacity=".84" stroke="#fff" strokeWidth=".7">
      <title>{chart.xLabel + ' ' + displayNumber(a) + ' · ' + chart.yLabel + ' ' + displayNumber(b)}</title>
    </circle>)}
    <g fontFamily="system-ui, sans-serif" fill={ink} fontSize="13">
      {markers.length > 0 && <><circle cx={frame.left + 4} cy={25} r="4" fill={blue} /><text x={frame.left + 16} y={29}>{chart.pointLabel ?? 'Dati'}</text></>}
      {chart.line && <><path d="M269 25h23" stroke={orange} strokeWidth="2.5" strokeDasharray={markers.length ? '7 4' : undefined} />
        <text x="302" y="29">{chart.lineLabel ?? 'Stima'}</text></>}
      {chart.zeroReference && <><path d="M269 25h23" stroke="#56748c" strokeWidth="1.5" strokeDasharray="5 4" /><text x="302" y="29">Residuo zero</text></>}
    </g>
  </>
}

function HistogramMarks({ chart }: { chart: Histogram }) {
  const first = chart.bins[0]
  const last = chart.bins[chart.bins.length - 1]
  const constant = first.lower === last.upper
  const max = Math.max(...chart.bins.map(bin => bin.count))
  const step = Math.max(1, Math.ceil(max / 4))
  const tickCount = Math.ceil(max / step)
  const x = axis(...interval(first.lower, last.upper, false), frame.left, frame.right, constant ? [first.lower] : undefined)
  const y = axis(0, tickCount * step, frame.bottom, frame.top, Array.from({ length: tickCount + 1 }, (_, i) => i * step))
  return <>
    <ChartAxes x={x} y={y} xLabel={chart.xLabel} yLabel={chart.yLabel} />
    {chart.bins.map((bin, index) => {
      const center = x.position(bin.lower)
      const start = constant ? center - 34 : center
      const span = constant ? 68 : x.position(bin.upper) - start
      const top = y.position(bin.count)
      const label = constant ? 'Valore ' + displayNumber(bin.lower)
        : '[' + displayNumber(bin.lower) + '; ' + displayNumber(bin.upper) + (index === chart.bins.length - 1 ? ']' : ')')
      return <rect key={index} x={start} y={top} width={span} height={frame.bottom - top} fill={teal} stroke="#fff" strokeWidth="1">
        <title>{label + ' · ' + bin.count + ' osservazioni'}</title>
      </rect>
    })}
  </>
}

export default function ResultChart({ chart, enabled }: { chart: Chart; enabled: boolean }) {
  const svg = useRef<SVGSVGElement>(null)
  const chartTitle = useId()
  const description = useId()
  const histogram = 'bins' in chart ? chart : null
  const series = 'points' in chart ? chart : null
  const markers = series ? preview(series.points) : []
  if ((!series || !markers.length && !series.line?.length) && !histogram?.bins.length) return null
  const sample = series && markers.length < series.points.length
    ? ' Anteprima di ' + markers.length + ' punti su ' + series.points.length + '. La tabella conserva tutte le righe.'
    : ''
  return <figure className="calc-chart">
    <figcaption>
      <strong>{chart.title}</strong>
      {(chart.description || sample) && <p className="muted">{chart.description}{sample}</p>}
    </figcaption>
    <div className="calc-chart-scroll" tabIndex={0} role="region" aria-label={'Vista scorrevole di ' + chart.title}>
      <svg ref={svg} viewBox={'0 0 ' + width + ' ' + height} role="img" aria-labelledby={chartTitle} aria-describedby={description} xmlns="http://www.w3.org/2000/svg">
        <title id={chartTitle}>{chart.title}</title>
        <desc id={description}>
          {chart.xLabel} sull’asse orizzontale, {chart.yLabel} sull’asse verticale. {chart.description}{sample} Dati numerici disponibili nelle tabelle.
        </desc>
        <rect width={width} height={height} fill="#f7faff" />
        {series && <SeriesMarks chart={series} markers={markers} />}
        {histogram && <HistogramMarks chart={histogram} />}
      </svg>
    </div>
    <button type="button" className="button secondary" disabled={!enabled} aria-label={'Esporta ' + chart.title + ' in SVG'}
      onClick={() => {
        if (!svg.current) return
        const slug = chart.title.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]+/gu, '-').slice(0, 70)
        downloadSvg(svg.current, 'calcolatrice-' + slug + '.svg')
      }}>
      <Download size={15} aria-hidden="true" /> Grafico SVG
    </button>
  </figure>
}
