import { useId, useRef } from 'react'
import type { PointerEvent } from 'react'
import { Camera, Download, Minus, Plus } from 'lucide-react'
import { downloadFile, downloadSvg } from '../../lib/projects'
import { bound, objectColors } from './model'
import type { Resolved, Vec2 } from './model'

const width = 720
const height = 442

type Props = {
  resolved: Resolved[]; range: number; selected: string;
  select: (id: string) => void; move: (id: string, coordinates: Vec2) => void; changeRange: (range: number) => void;
  onError: (message: string) => void;
}

export default function PlaneCanvas({ resolved, range, selected, select, move, changeRange, onError }: Props) {
  const ref = useRef<SVGSVGElement>(null)
  const dragging = useRef<{ id: string; pointer: number }>(null)
  const title = useId()
  const desc = useId()
  const clip = useId()
  const density = width / (2 * range)
  const yRange = height / (2 * density)
  const pixelX = (x: number) => width / 2 + x * density
  const pixelY = (y: number) => height / 2 - y * density
  const base = 10 ** Math.floor(Math.log10(range / 4))
  const step = [1, 2, 5, 10].map(scale => scale * base).find(value => value >= range / 6) ?? base
  const xs = Array.from({ length: 2 * Math.floor(range / step) + 1 }, (_, index) => (index - Math.floor(range / step)) * step)
  const ys = Array.from({ length: 2 * Math.floor(yRange / step) + 1 }, (_, index) => (index - Math.floor(yRange / step)) * step)
  const clamp = (value: number) => Math.max(-bound, Math.min(bound, Number(value.toFixed(6))))
  const label = (value: number) => Number(value.toPrecision(3)).toLocaleString('it-IT')

  function movePoint(event: PointerEvent<SVGSVGElement>) {
    const current = dragging.current
    const svg = ref.current
    if (!current || !svg || event.pointerId !== current.pointer) return
    const transform = svg.getScreenCTM()
    if (!transform) return
    const cursor = new DOMPoint(event.clientX, event.clientY).matrixTransform(transform.inverse())
    const x = (cursor.x - width / 2) / density
    const y = (height / 2 - cursor.y) / density
    const rounding = 10 ** Math.max(0, 2 - Math.floor(Math.log10(range)))
    move(current.id, [clamp(Math.round(x * rounding) / rounding), clamp(Math.round(y * rounding) / rounding)])
  }

  function imagePng() {
    const svg = ref.current
    if (!svg) return
    const copy = svg.cloneNode(true) as SVGSVGElement
    copy.setAttribute('width', String(width))
    copy.setAttribute('height', String(height))
    const encoded = new XMLSerializer().serializeToString(copy)
    const url = URL.createObjectURL(new Blob([encoded], { type: 'image/svg+xml;charset=utf-8' }))
    const image = new Image()
    image.onerror = () => {
      URL.revokeObjectURL(url)
      onError('Impossibile preparare l’immagine.')
    }
    image.onload = () => {
      URL.revokeObjectURL(url)
      const canvas = document.createElement('canvas')
      canvas.width = width * 2
      canvas.height = height * 2
      const context = canvas.getContext('2d')
      if (context) {
        context.drawImage(image, 0, 0, canvas.width, canvas.height)
        canvas.toBlob(blob => {
          if (blob) downloadFile('costruzione-piana.png', blob)
          else onError('Impossibile esportare l’immagine.')
        }, 'image/png')
      } else onError('Impossibile esportare l’immagine.')
    }
    image.src = url
  }

  return <div>
    <div className="geo-view-buttons" role="group" aria-label="Vista e immagini del piano">
      <button type="button" className="button secondary" onClick={() => changeRange(Math.max(.25, range * .7))} aria-label="Ingrandisci vista 2D"><Plus size={15} aria-hidden="true" /></button>
      <button type="button" className="button secondary" onClick={() => changeRange(Math.min(bound, range / .7))} aria-label="Riduci vista 2D"><Minus size={15} aria-hidden="true" /></button>
      <button type="button" className="button secondary" onClick={() => changeRange(6)}>Vista iniziale</button>
      <button type="button" className="button secondary" onClick={() => ref.current && downloadSvg(ref.current, 'costruzione-piana.svg')}>
        <Download size={15} aria-hidden="true" /> SVG
      </button>
      <button type="button" className="button secondary" onClick={imagePng}><Camera size={15} aria-hidden="true" /> PNG</button>
    </div>
    <svg ref={ref} className="geo-plane" viewBox={'0 0 ' + width + ' ' + height} xmlns="http://www.w3.org/2000/svg"
      aria-labelledby={title + ' ' + desc} onPointerMove={movePoint}
      onPointerUp={() => { dragging.current = null }} onPointerCancel={() => { dragging.current = null }}
      onLostPointerCapture={() => { dragging.current = null }}>
      <title id={title}>Piano cartesiano e oggetti geometrici</title>
      <desc id={desc}>Asse x orizzontale e asse y verticale. Seleziona un punto libero e spostalo con le frecce, oppure trascinalo.</desc>
      <defs><clipPath id={clip}><rect width={width} height={height} /></clipPath></defs>
      <rect width={width} height={height} fill="#f5f9ff" />
      <g fill="#48658e" fontFamily="system-ui, sans-serif" fontSize="11">
        {xs.map(x => <g key={x}>
          <path d={'M' + pixelX(x) + ' 0V' + height} stroke={x === 0 ? '#87a0c5' : '#dfebfa'} />
          {x !== 0 && pixelX(x) > 14 && pixelX(x) < width - 14 && <text x={pixelX(x)} y={pixelY(0) + 15} textAnchor="middle">{label(x)}</text>}
        </g>)}
        {ys.map(y => <g key={y}>
          <path d={'M0 ' + pixelY(y) + 'H' + width} stroke={y === 0 ? '#87a0c5' : '#dfebfa'} />
          {y !== 0 && pixelY(y) > 9 && pixelY(y) < height - 4 && <text x={pixelX(0) - 5} y={pixelY(y) - 4} textAnchor="end">{label(y)}</text>}
        </g>)}
        <text x={width - 17} y={pixelY(0) - 8}>x</text><text x={pixelX(0) + 8} y={16}>y</text>
      </g>
      <g clipPath={'url(#' + clip + ')'}>
        {resolved.filter(entry => entry.value?.type !== 'point').map(({ object, value }) => {
          const color = objectColors[resolved.findIndex(entry => entry.object.id === object.id) % objectColors.length]
          const active = object.id === selected
          if (value?.type === 'circle') return <circle key={object.id} cx={pixelX(value.center[0])} cy={pixelY(value.center[1])}
            r={value.radius * density} fill={color} fillOpacity=".065" stroke={color} strokeWidth={active ? 3 : 2} onClick={() => select(object.id)}>
              <title>{object.name}</title>
            </circle>
          if (value?.type !== 'axis') return null
          const [ax, ay] = value.a
          const [bx, by] = value.b
          const dx = bx - ax
          const dy = by - ay
          const extension = (Math.hypot(ax, ay) + Math.hypot(range, yRange)) / (Math.hypot(dx, dy) || 1) + 1
          return <line key={object.id} x1={pixelX(value.segment ? ax : ax - dx * extension)} y1={pixelY(value.segment ? ay : ay - dy * extension)}
            x2={pixelX(value.segment ? bx : ax + dx * extension)} y2={pixelY(value.segment ? by : ay + dy * extension)}
            stroke={color} strokeWidth={active ? 3.7 : 2.4} strokeLinecap="round" onClick={() => select(object.id)}><title>{object.name}</title></line>
        })}
        {resolved.map(({ object, value }, index) => {
          if (value?.type !== 'point') return null
          const [x, y] = value.coordinates
          const color = objectColors[index % objectColors.length]
          const isFree = object.kind === 'point'
          const active = object.id === selected
          return <g key={object.id} className={isFree ? 'geo-free-point' : 'geo-derived-point'}
            role="button" tabIndex={0} aria-label={object.name + ', ' + label(x) + ', ' + label(y)} aria-pressed={active}
            onPointerDown={event => {
              select(object.id)
              if (!isFree || event.button !== 0) return
              const svg = ref.current
              if (!svg) return
              dragging.current = { id: object.id, pointer: event.pointerId }
              svg.setPointerCapture(event.pointerId)
              event.preventDefault()
            }}
            onKeyDown={event => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault()
                select(object.id)
                return
              }
              if (!isFree || !['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) return
              const gap = event.shiftKey ? step : step / 10
              const dx = event.key === 'ArrowLeft' ? -gap : event.key === 'ArrowRight' ? gap : 0
              const dy = event.key === 'ArrowDown' ? -gap : event.key === 'ArrowUp' ? gap : 0
              event.preventDefault()
              select(object.id)
              move(object.id, [clamp(x + dx), clamp(y + dy)])
            }}>
            <circle cx={pixelX(x)} cy={pixelY(y)} r="13" fill="transparent" />
            <circle className="geo-point-outline" cx={pixelX(x)} cy={pixelY(y)} r={active ? 7 : 5.5}
              fill={isFree ? color : '#fff'} stroke={isFree ? '#fff' : color} strokeWidth="2" />
            <text x={pixelX(x) + 10} y={pixelY(y) - 10} fill={color} stroke="#f5f9ff" strokeWidth="3" paintOrder="stroke"
              fontSize="14" fontFamily="system-ui, sans-serif" fontWeight="700">{object.name}</text>
          </g>
        })}
      </g>
    </svg>
    <p className="muted geo-view-hint">Trascina i punti liberi o usa le frecce quando un punto ha il focus.</p>
  </div>
}
