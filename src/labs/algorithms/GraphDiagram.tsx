import { useId, useRef, useState, type PointerEvent } from 'react';
import { downloadSvg } from '../../lib/projects';
import { edgeKey, graphLimits, type GraphEdge, type GraphFrame, type GraphNode, type GraphProject } from './engine';

const radius = 24;
const { width, height } = graphLimits;
const palette = { ink: '#12254b', muted: '#647b9a', line: '#6d83a3', blue: '#1d50c8', green: '#177653' };

function drawing(edge: GraphEdge, from: GraphNode, to: GraphNode, bent: boolean, directed: boolean) {
  if (edge.from === edge.to) {
    const { x, y } = from;
    return { d: 'M ' + (x - 15) + ' ' + (y - 18) + ' C ' + (x - 58) + ' ' + (y - 76) + ', '
      + (x + 58) + ' ' + (y - 76) + ', ' + (x + 17) + ' ' + (y - 22), x, y: y - 63 };
  }
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const span = Math.hypot(dx, dy) || 1;
  const offset = bent ? 38 : 0;
  const cx = (from.x + to.x) / 2 - dy / span * offset;
  const cy = (from.y + to.y) / 2 + dx / span * offset;
  function leave(a: GraphNode, length: number) {
    const gx = cx - a.x;
    const gy = cy - a.y;
    const scale = Math.min(length / (Math.hypot(gx, gy) || 1), 0.89);
    return [a.x + gx * scale, a.y + gy * scale];
  }
  const [x1, y1] = leave(from, radius + 2);
  const [x2, y2] = leave(to, radius + (directed ? 8 : 2));
  return { d: 'M ' + x1 + ' ' + y1 + ' Q ' + cx + ' ' + cy + ' ' + x2 + ' ' + y2,
    x: (x1 + 2 * cx + x2) / 4, y: (y1 + 2 * cy + y2) / 4 - (bent ? 2 : 11) };
}

function position(event: PointerEvent, element: SVGSVGElement) {
  const matrix = element.getScreenCTM();
  return matrix ? new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse()) : null;
}

export default function GraphDiagram({ project, frame, selected, path, onSelect, onMove }: {
  project: GraphProject; frame?: GraphFrame; selected: string; path: string[];
  onSelect: (id: string) => void; onMove: (id: string, x: number, y: number) => void;
}) {
  const svg = useRef<SVGSVGElement>(null);
  const gesture = useRef<{ id: string; dx: number; dy: number; next?: GraphNode } | null>(null);
  const [preview, setPreview] = useState<GraphNode>();
  const base = 'algorithm-graph-' + useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const nodes = preview ? project.nodes.map(node => node.id === preview.id ? preview : node) : project.nodes;
  const byId = new Map(nodes.map(node => [node.id, node]));
  const keys = new Set(project.edges.map(edge => edgeKey(project.directed, edge.from, edge.to)));
  const event = frame?.event;
  const activeEdge = event && 'edge' in event ? edgeKey(project.directed, event.edge.from, event.edge.to) : '';
  const visited = new Set(frame?.visited ?? []);
  const pending = new Set(frame?.frontier ?? []);

  function begin(event: PointerEvent, node: GraphNode) {
    if (event.button !== 0 || !svg.current) return;
    onSelect(node.id);
    const point = position(event, svg.current);
    if (!point) return;
    gesture.current = { id: node.id, dx: point.x - node.x, dy: point.y - node.y };
    svg.current.setPointerCapture(event.pointerId);
  }

  function move(event: PointerEvent) {
    if (!gesture.current || !svg.current) return;
    const point = position(event, svg.current);
    if (!point) return;
    const { id, dx, dy } = gesture.current;
    const x = Math.round(Math.min(width - 42, Math.max(42, point.x - dx)));
    const y = Math.round(Math.min(height - 43, Math.max(65, point.y - dy)));
    const node = project.nodes.find(item => item.id === id)!;
    gesture.current.next = { ...node, x, y };
    setPreview(gesture.current.next);
  }

  function end(commit: boolean) {
    if (commit && gesture.current?.next) {
      const { id, x, y } = gesture.current.next;
      onMove(id, x, y);
    }
    gesture.current = null;
    setPreview(undefined);
  }

  return <>
    <div className="alg-diagram-bar">
      <h3>Schema del grafo</h3>
      <button className="button secondary" type="button" disabled={!nodes.length}
        onClick={() => { if (svg.current) downloadSvg(svg.current, 'grafo-algoritmo.svg'); }}>Scarica schema SVG</button>
    </div>
    <svg ref={svg} viewBox={'0 0 ' + width + ' ' + height} aria-label="Grafo interattivo" role="group"
      onPointerMove={move} onPointerUp={() => end(true)} onPointerCancel={() => end(false)} onLostPointerCapture={() => end(false)}
      className="alg-diagram" fontFamily="system-ui, sans-serif">
      <title>{project.directed ? 'Grafo orientato' : 'Grafo non orientato'} con pesi</title>
      <defs>
        <pattern id={base + '-grid'} width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#cfdeef" /></pattern>
        {(['line', 'blue', 'green'] as const).map(name => <marker key={name} id={base + '-' + name} markerWidth="10" markerHeight="10"
          refX="9" refY="5" markerUnits="userSpaceOnUse" orient="auto">
          <path d="M 1 1 L 9 5 L 1 9" fill="none" stroke={palette[name]} strokeWidth="2" strokeLinecap="round" />
        </marker>)}
      </defs>
      <rect width={width} height={height} fill="#f5f9ff" />
      <rect width={width} height={height} fill={'url(#' + base + '-grid)'} />
      {project.edges.map(edge => {
        const from = byId.get(edge.from)!;
        const to = byId.get(edge.to)!;
        const key = edgeKey(project.directed, edge.from, edge.to);
        const bend = project.directed && from.id !== to.id && keys.has(edgeKey(true, to.id, from.id));
        const { d, x, y } = drawing(edge, from, to, bend, project.directed);
        const color = key === activeEdge ? 'blue' : path.includes(key) ? 'green' : 'line';
        return <g key={key} data-edge={key}>
          <title>{from.label + (project.directed ? ' → ' : ' — ') + to.label + ', peso ' + edge.weight}</title>
          <path d={d} fill="none" stroke={palette[color]} strokeWidth={color === 'line' ? 2.15 : 4}
            strokeDasharray={key === activeEdge ? '7 3' : undefined}
            markerEnd={project.directed ? 'url(#' + base + '-' + color + ')' : undefined} />
          <rect x={x - 20} y={y - 11} width="40" height="22" rx="6" fill="#fff" stroke={palette[color]} />
          <text x={x} y={y + 5} textAnchor="middle" fontSize="14" fill={palette[color]} fontWeight="700">{edge.weight}</text>
        </g>;
      })}
      {nodes.map(node => {
        const isStart = node.id === project.start;
        const isTarget = node.id === project.target;
        const isCurrent = node.id === frame?.current;
        const color = isCurrent ? palette.blue : visited.has(node.id) ? palette.green : palette.line;
        const fill = isCurrent ? '#194fd7' : visited.has(node.id) ? '#e1f5ed' : pending.has(node.id) ? '#e5efff' : '#fff';
        return <g key={node.id} className="alg-vertex" role="button" tabIndex={0} aria-label={'Vertice ' + node.label}
          aria-pressed={selected === node.id} data-vertex={node.id} onPointerDown={event => begin(event, node)}
          onKeyDown={event => {
            if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onSelect(node.id); }
          }}>
          <title>{node.label + (isStart ? ', partenza' : '') + (isTarget ? ', destinazione' : '')}</title>
          {selected === node.id && <circle cx={node.x} cy={node.y} r={radius + 7} fill="none" stroke="#194fd7" strokeWidth="1.5" strokeDasharray="3 3" />}
          <circle cx={node.x} cy={node.y} r={radius} fill={fill} stroke={color} strokeWidth={isCurrent || isTarget ? 3 : 2} />
          <text x={node.x} y={node.y + 5} fill={isCurrent ? '#fff' : palette.ink} fontSize={node.label.length > 5 ? 12 : 17}
            textAnchor="middle" fontWeight="750">{node.label.length > 7 ? node.label.slice(0, 6) + '…' : node.label}</text>
          {(isStart || isTarget) && <text x={node.x} y={node.y + 44} fill={palette.ink} fontSize="13" textAnchor="middle" fontWeight="600">
            {isStart && isTarget ? 'Partenza e arrivo' : isStart ? 'Partenza' : 'Arrivo'}
          </text>}
        </g>;
      })}
      {!nodes.length && <text x={width / 2} y={height / 2} textAnchor="middle" fontSize="19" fill={palette.muted}>Aggiungi il primo vertice.</text>}
    </svg>
    <div className="alg-legend"><span><i /> In esame</span><span><i /> In frontiera</span><span><i /> Visitato</span>
      <span className="alg-legend-path"><i /> Cammino</span><span>Trascina un vertice per spostarlo.</span>
    </div>
  </>;
}
