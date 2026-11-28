import { useEffect, useId, useMemo, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import { downloadFile, downloadSvg, type LabProps } from '../../lib/projects';
import {
  circuitPresets, decodeCircuit, evaluateCircuit, gatePins, parseCircuitStimuli, runCircuitSequence, stepCircuit, truthTable, wireCircuit,
} from './engine';
import type { Bit, Circuit, CircuitNode, Gate, Levels, Trace } from './engine';
import './circuit.css';

const presets = [
  ['half', 'Semisommatore'], ['full', 'Sommatore completo'], ['alu', 'ALU a 1 bit'], ['counter', 'Flip-flop'], ['cascade', 'Due registri in cascata'],
] as const;
const gateLabels: Record<Gate, string> = {
  IN: 'Ingresso', OUT: 'Uscita', ZERO: 'Costante 0', ONE: 'Costante 1', AND: 'AND',
  OR: 'OR', XOR: 'XOR', NAND: 'NAND', NOR: 'NOR', XNOR: 'XNOR', NOT: 'NOT', MUX: 'Multiplexer', DFF: 'Flip-flop D',
};
const palette: Gate[] = ['IN', 'OUT', 'ZERO', 'ONE', 'NOT', 'AND', 'OR', 'XOR', 'NAND', 'NOR', 'XNOR', 'MUX', 'DFF'];
const vertex = { width: 118, height: 62 };

function initialProject(project: unknown, preset?: string): Circuit {
  if (project) return decodeCircuit(project);
  if (preset === 'completo') return circuitPresets.full();
  if (preset === 'alu') return circuitPresets.alu();
  if (preset === 'flip-flop') return circuitPresets.counter();
  if (preset === 'cascata') return circuitPresets.cascade();
  return circuitPresets.half();
}

function validateProject(value: unknown) {
  try { decodeCircuit(value); return true; } catch { return false; }
}

function pinY(node: CircuitNode, pin: number) {
  const count = gatePins[node.type].length;
  return node.y + vertex.height * (pin + 1) / (count + 1);
}

function csvCell(data: string | number | undefined) {
  let text = String(data ?? '');
  if (/^[=+@\-\t\r]/.test(text)) text = "'" + text;
  return '"' + text.replaceAll('"', '""') + '"';
}

function csv(rows: (string | number | undefined)[][]) {
  return rows.map(row => row.map(csvCell).join(',')).join('\r\n');
}

function signal(level: Bit | undefined) { return level === undefined ? '–' : String(level); }

export default function CircuitLab({ preset, project, onProjectChange, onValidate }: LabProps) {
  const [circuit, setCircuit] = useState(() => initialProject(project, preset));
  const [memory, setMemory] = useState<Levels>({});
  const [trace, setTrace] = useState<Trace[]>([]);
  const [selected, setSelected] = useState(() => circuit.nodes[0]?.id ?? '');
  const [connection, setConnection] = useState('');
  const [componentType, setComponentType] = useState<Gate>('AND');
  const [mode, setMode] = useState<'truth' | 'timing'>(() => circuit.nodes.some(node => node.type === 'DFF') ? 'timing' : 'truth');
  const [notice, setNotice] = useState('');
  const [zoom, setZoom] = useState(1);
  const [focusWires, setFocusWires] = useState(false);
  const svg = useRef<SVGSVGElement>(null);
  const timingSvg = useRef<SVGSVGElement>(null);
  const gridId = 'circuit-grid-' + useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const viewport = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: string; offsetX: number; offsetY: number } | null>(null);
  useEffect(() => onValidate(validateProject), [onValidate]);
  useEffect(() => onProjectChange(circuit), [circuit, onProjectChange]);

  const state = useMemo(() => evaluateCircuit(circuit, memory), [circuit, memory]);
  const table = useMemo(() => mode === 'truth' && !state.errors.length ? truthTable(circuit) : undefined, [circuit, mode, state.errors.length]);
  const byId = useMemo(() => new Map(circuit.nodes.map(node => [node.id, node])), [circuit.nodes]);
  const current = byId.get(selected);
  const missingPins = new Set(state.diagnostics.filter(issue => issue.kind === 'missing-input')
    .map(issue => issue.nodeId + ':' + issue.pin));
  const cyclicNodes = new Set(state.diagnostics.flatMap(issue => issue.members ?? []));
  const faultNodes = new Set([...cyclicNodes, ...state.diagnostics.map(issue => issue.nodeId)]);
  const probes = circuit.probes ?? [];
  const sources = circuit.nodes.filter(node => node.type !== 'OUT');
  const inputs = circuit.nodes.filter(node => node.type === 'IN');
  const outputs = circuit.nodes.filter(node => node.type === 'OUT');
  const timingNodes = circuit.nodes.filter(node => node.type === 'IN' || node.type === 'OUT' || node.type === 'DFF' || probes.includes(node.id));
  const width = Math.max(850, ...circuit.nodes.map(node => node.x + vertex.width + 34));
  const height = Math.max(395, ...circuit.nodes.map(node => node.y + vertex.height + 28));

  function resetTrace() {
    setMemory({});
    setTrace([]);
  }

  function selectPreset(key: typeof presets[number][0]) {
    const next = circuitPresets[key]();
    setCircuit(next);
    setSelected(next.nodes[0]?.id ?? '');
    setNotice('');
    setConnection('');
    setMode(next.nodes.some(node => node.type === 'DFF') ? 'timing' : 'truth');
    resetTrace();
  }

  function connect(from: string, to: string, pin: number) {
    try {
      setCircuit(wireCircuit(circuit, from, to, pin));
      setNotice('');
      setSelected(to);
      setConnection('');
      resetTrace();
    } catch (error) {
      setNotice(String(error));
    }
  }

  function updateNode(id: string, patch: Partial<CircuitNode>) {
    setCircuit(value => ({ ...value, nodes: value.nodes.map(node => node.id === id ? { ...node, ...patch } : node) }));
  }

  function addNode() {
    if (circuit.nodes.length >= 150) { setNotice('Limite di 150 componenti raggiunto.'); return; }
    const id = crypto.randomUUID();
    const index = circuit.nodes.length;
    const node: CircuitNode = { id, type: componentType, label: gateLabels[componentType], x: 35 + (index % 5) * 150, y: 35 + (Math.floor(index / 5) % 8) * 85 };
    setCircuit(value => ({ ...value, nodes: [...value.nodes, node] }));
    setSelected(id);
    setNotice('');
    resetTrace();
  }

  function removeNode() {
    setCircuit(value => ({
      ...value,
      nodes: value.nodes.filter(node => node.id !== selected),
      wires: value.wires.filter(wire => wire.from !== selected && wire.to !== selected),
      probes: value.probes?.filter(id => id !== selected),
    }));
    setSelected('');
    setConnection('');
    resetTrace();
  }

  function advance() {
    const result = stepCircuit(circuit, memory);
    if (result.errors.length) return;
    setMemory(result.memory);
    setTrace(previous => {
      const tick = (previous.at(-1)?.tick ?? 0) + 1;
      const before = previous.length ? previous : [{ tick: 0, levels: state.levels }];
      return [...before.slice(-99), { tick, levels: result.levels }];
    });
    setMode('timing');
  }

  function runSequence() {
    try {
      const vectors = parseCircuitStimuli(circuit.stimuli ?? '', inputs);
      const { memory: finalMemory, trace: samples } = runCircuitSequence(circuit, vectors);
      const last = vectors.at(-1)!;
      setCircuit(model => ({
        ...model, nodes: model.nodes.map(node => node.type === 'IN' ? { ...node, value: last[node.id] } : node),
      }));
      setMemory(finalMemory);
      setTrace(samples);
      setMode('timing');
      setNotice('Eseguiti ' + vectors.length + (vectors.length === 1 ? ' fronte da stato iniziale.' : ' fronti da stato iniziale.'));
    } catch (error) {
      setNotice(error instanceof Error ? error.message : 'Sequenza non valida.');
    }
  }

  function focusDiagnostic(id: string) {
    setSelected(id);
    const node = svg.current?.querySelector<SVGRectElement>('[data-circuit-id="' + id + '"]');
    node?.focus({ preventScroll: true });
    node?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }

  function diagramPosition(event: ReactPointerEvent) {
    const matrix = svg.current?.getScreenCTM();
    if (!matrix) return;
    return new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
  }

  function startDrag(event: ReactPointerEvent, node: CircuitNode) {
    setSelected(node.id);
    const p = diagramPosition(event);
    if (!p || event.button !== 0) return;
    drag.current = { id: node.id, offsetX: p.x - node.x, offsetY: p.y - node.y };
    svg.current?.setPointerCapture(event.pointerId);
  }

  function moveDrag(event: ReactPointerEvent) {
    if (!drag.current) return;
    const cursor = diagramPosition(event);
    if (!cursor) return;
    const { id, offsetX, offsetY } = drag.current;
    updateNode(id, {
      x: Math.max(10, Math.min(1900, Math.round(cursor.x - offsetX))),
      y: Math.max(10, Math.min(1900, Math.round(cursor.y - offsetY))),
    });
  }

  function exportDiagram(format: 'svg' | 'png') {
    if (!svg.current) return;
    const copy = svg.current.cloneNode(true) as SVGSVGElement;
    copy.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    copy.removeAttribute('style');
    copy.setAttribute('width', String(width));
    copy.setAttribute('height', String(height));
    const markup = new XMLSerializer().serializeToString(copy);
    if (format === 'svg') { downloadFile('circuito.svg', markup, 'image/svg+xml;charset=utf-8'); return; }
    const url = URL.createObjectURL(new Blob([markup], { type: 'image/svg+xml' }));
    const image = new Image();
    image.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = width * 2;
      canvas.height = height * 2;
      const context = canvas.getContext('2d');
      if (context) {
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        canvas.toBlob(blob => { if (blob) downloadFile('circuito.png', blob); }, 'image/png');
      }
      URL.revokeObjectURL(url);
    };
    image.onerror = () => { URL.revokeObjectURL(url); setNotice('Non ho potuto esportare il diagramma in PNG.'); };
    image.src = url;
  }

  function exportData() {
    if (mode === 'truth' && table?.rows.length) {
      downloadFile('tabella-verita.csv', '\uFEFF' + csv([
        [...table.inputs, ...table.outputs].map(node => node.label), ...table.rows,
      ]), 'text/csv;charset=utf-8');
    }
    if (mode === 'timing' && trace.length) {
      downloadFile('temporizzazione.csv', '\uFEFF' + csv([
        ['tick', ...timingNodes.map(node => node.label)],
        ...trace.map(row => [row.tick, ...timingNodes.map(node => row.levels[node.id])]),
      ]), 'text/csv;charset=utf-8');
    }
  }

  return <section className="lab circuit-studio">
    <div className="lab-head">
      <div>
        <h2 className="lab-title">Progetta il circuito</h2>
        <p className="muted">Costruisci reti a porte logiche e segui i segnali dal primo ingresso all’ultima uscita.</p>
      </div>
      <div className="lab-toolbar">
        <label>Modello
          <select className="field" value="" onChange={event => selectPreset(event.target.value as typeof presets[number][0])}>
            <option value="" disabled>Carica un modello</option>
            {presets.map(([key, label]) => <option key={key} value={key}>{label}</option>)}
          </select>
        </label>
        <button className="button secondary" onClick={() => exportDiagram('svg')}>SVG</button>
        <button className="button secondary" onClick={() => exportDiagram('png')}>PNG</button>
      </div>
    </div>
    <div className="circuit-workbench">
      <section className="lab-panel circuit-diagram">
        <header className="circuit-panel-heading">
          <h2>Schema</h2>
          <div className="circuit-display-actions">
            <span className="circuit-key" aria-label="Livello 1, livello 0, indefinito"><i /> 1 <i /> 0 <i /> –</span>
            <button className="button secondary" type="button" aria-pressed={focusWires} onClick={() => setFocusWires(!focusWires)}>Collegamenti selezionati</button>
            <label className="circuit-zoom">Zoom <select className="field" value={zoom} onChange={event => {
              const scale = Number(event.target.value);
              setZoom(scale);
              if (scale === 1) viewport.current?.scrollTo(0, 0);
            }}>
              <option value="1">Adatta</option><option value="1.4">140%</option><option value="2">200%</option>
            </select></label>
          </div>
        </header>
        <p className="circuit-help">{connection ? 'Sorgente ' + byId.get(connection)?.label + ' selezionata. Scegli un ingresso.' : 'Trascina i componenti. Seleziona un’uscita e poi il pin da collegare.'}</p>
        <div className="circuit-viewport" ref={viewport}>
          <svg style={{ width: (zoom * 100) + '%' }} ref={svg} viewBox={`0 0 ${width} ${height}`} role="group" aria-label="Schema interattivo del circuito"
            onPointerMove={moveDrag} onPointerUp={() => { drag.current = null; }} onLostPointerCapture={() => { drag.current = null; }}
            fontFamily="Arial, sans-serif">
            <title>Schema del circuito digitale</title>
            <defs><pattern id={gridId} width="19" height="19" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="#dce5f4" /></pattern></defs>
            <rect width={width} height={height} fill="#f7faff" />
            <rect width={width} height={height} fill={`url(#${gridId})`} />
            {circuit.wires.map(wire => {
              const from = byId.get(wire.from)!;
              const to = byId.get(wire.to)!;
              const ax = from.x + vertex.width, ay = from.y + vertex.height / 2;
              const bx = to.x, by = pinY(to, wire.pin);
              const spread = Math.max(35, Math.abs(bx - ax) * 0.47);
              const value = state.levels[from.id];
              const highlighted = wire.from === selected || wire.to === selected;
              return <path key={wire.to + ':' + wire.pin}
                d={`M ${ax} ${ay} C ${ax + spread} ${ay} ${bx - spread} ${by} ${bx} ${by}`}
                fill="none" stroke={value === 1 ? '#194fd7' : value === 0 ? '#899dc0' : '#b9a787'}
                opacity={focusWires && !highlighted ? 0.18 : 1}
                strokeDasharray={value === undefined ? '5 4' : undefined}
                strokeWidth={highlighted && focusWires ? 3.6 : value === 1 ? 3 : 2.2} />;
            })}
            {circuit.nodes.map(node => {
              const active = selected === node.id;
              const level = state.levels[node.id];
              const isIO = node.type === 'IN' || node.type === 'OUT';
              return <g key={node.id}>
                <rect x={node.x} y={node.y + 3} width={vertex.width} height={vertex.height} rx="12" fill="#dce6f5" />
                <rect x={node.x} y={node.y} width={vertex.width} height={vertex.height} rx="12"
                  className="circuit-device" data-circuit-id={node.id} tabIndex={-1}
                  onPointerDown={event => startDrag(event, node)} fill={active ? '#e9f0ff' : '#fff'}
                  stroke={faultNodes.has(node.id) ? '#ab591f' : active ? '#194fd7' : '#bdcbe0'} strokeWidth={active || faultNodes.has(node.id) ? 2 : 1.3} />
                <text x={node.x + 15} y={node.y + 20} fontSize="10" fontWeight="700" fill="#637b9c" pointerEvents="none">
                  {isIO ? gateLabels[node.type].toUpperCase() : node.type}
                </text>
                <text x={node.x + 15} y={node.y + 43} fontSize="15" fontWeight="700" fill="#10244d" pointerEvents="none">
                  {node.label.length > 11 ? node.label.slice(0, 10) + '…' : node.label}
                </text>
                <rect x={node.x + 88} y={node.y + 16} rx="7" width="21" height="20" fill={level === 1 ? '#194fd7' : '#edf3fb'} pointerEvents="none" />
                <text x={node.x + 98.5} y={node.y + 30} textAnchor="middle" fontSize="12" fontWeight="700" fill={level === 1 ? '#fff' : '#566d91'} pointerEvents="none">{signal(level)}</text>
                {gatePins[node.type].map((pin, index) => <circle key={pin} cx={node.x} cy={pinY(node, index)} r="7"
                  className="circuit-pin" fill={missingPins.has(node.id + ':' + index) ? '#fff0dc' : '#d5e4ff'}
                  stroke={missingPins.has(node.id + ':' + index) ? '#ab591f' : '#194fd7'} strokeWidth="1.8" tabIndex={0} role="button" aria-label={`Pin ${pin} di ${node.label}`}
                  onClick={() => connection ? connect(connection, node.id, index) : setSelected(node.id)}
                  onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); connection ? connect(connection, node.id, index) : setSelected(node.id); } }} />)}
                {node.type !== 'OUT' && <circle cx={node.x + vertex.width} cy={node.y + vertex.height / 2} r="7"
                  className="circuit-pin" fill={connection === node.id || level === 1 ? '#194fd7' : '#fff'} stroke="#194fd7" strokeWidth="1.8"
                  tabIndex={0} role="button" aria-label={`Uscita di ${node.label}`}
                  onClick={() => { setConnection(connection === node.id ? '' : node.id); setSelected(node.id); }}
                  onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); setConnection(connection === node.id ? '' : node.id); setSelected(node.id); } }} />}
              </g>;
            })}
          </svg>
        </div>
        <footer className="circuit-io">
          <div><strong>Ingressi</strong>{inputs.length ? inputs.map(node => <button key={node.id} className="circuit-bit" type="button" aria-pressed={state.levels[node.id] === 1}
            onClick={() => updateNode(node.id, { value: state.levels[node.id] === 1 ? 0 : 1 })}>{node.label} <span>{signal(state.levels[node.id])}</span></button>) : <span className="muted">Nessun ingresso</span>}</div>
          <div><strong>Uscite</strong>{outputs.length ? outputs.map(node => <output key={node.id} className="circuit-bit" data-on={state.levels[node.id] === 1}>{node.label} <span>{signal(state.levels[node.id])}</span></output>) : <span className="muted">Nessuna uscita</span>}</div>
        </footer>
      </section>
      <aside className="lab-panel circuit-inspector">
        <h2>Componenti</h2>
        <div className="lab-fields">
          <label>Tipo
            <select className="field" value={componentType} onChange={event => setComponentType(event.target.value as Gate)}>
              {palette.map(type => <option key={type} value={type}>{gateLabels[type]}</option>)}
            </select>
          </label>
          <button className="button primary" onClick={addNode}>Aggiungi componente</button>
          <button className="button secondary" onClick={() => {
            setCircuit({ version: 1, nodes: [], wires: [] }); setSelected(''); setConnection(''); resetTrace(); setNotice('');
          }}>Circuito vuoto</button>
          <label>Componente selezionato
            <select className="field" value={selected} onChange={event => setSelected(event.target.value)}>
              <option value="">Seleziona</option>
              {circuit.nodes.map(node => <option key={node.id} value={node.id}>{node.label} · {gateLabels[node.type]}</option>)}
            </select>
          </label>
          {current && <>
            <label>Nome
              <input className="field" maxLength={40} value={current.label} onChange={event => updateNode(current.id, { label: event.target.value })} />
            </label>
            {current.type === 'DFF' && <label>Stato iniziale Q
              <select className="field" value={current.value ?? 0} onChange={event => {
                updateNode(current.id, { value: Number(event.target.value) as Bit });
                resetTrace();
              }}><option value="0">0</option><option value="1">1</option></select>
            </label>}
            {gatePins[current.type].map((pin, i) => <label key={pin}>Pin {pin}
              <select className="field" value={circuit.wires.find(wire => wire.to === current.id && wire.pin === i)?.from ?? ''}
                onChange={event => connect(event.target.value, current.id, i)}>
                <option value="">Scollegato</option>
                {sources.map(source => <option key={source.id} value={source.id}>{source.label}</option>)}
              </select>
            </label>)}
            {!['IN', 'OUT', 'DFF'].includes(current.type) && <label className="circuit-probe">
              <input type="checkbox" checked={probes.includes(current.id)} disabled={probes.length >= 12 && !probes.includes(current.id)}
                onChange={event => {
                  const ids = event.target.checked ? [...probes, current.id] : probes.filter(id => id !== current.id);
                  setCircuit(value => ({ ...value, probes: ids }));
                }} />
              Sonda nella temporizzazione
            </label>}
            <button className="button secondary" onClick={removeNode}>Rimuovi selezionato</button>
          </>}
        </div>
      </aside>
    </div>

    {state.diagnostics.length > 0 && <details className="circuit-errors" open>
      <summary>{state.diagnostics.length} {state.diagnostics.length === 1 ? 'segnalazione' : 'segnalazioni'} nello schema</summary>
      <ul>{state.diagnostics.map((issue, index) => <li key={index}>
        <button type="button" onClick={() => focusDiagnostic(issue.nodeId)}>{issue.message}</button>
      </li>)}</ul>
    </details>}
    <section className="lab-panel circuit-analysis">
      <div className="circuit-panel-heading">
        <div className="circuit-tabs" aria-label="Risultati del circuito">
          <button className="button secondary" aria-pressed={mode === 'truth'} onClick={() => setMode('truth')}>Tabella di verità</button>
          <button className="button secondary" aria-pressed={mode === 'timing'} onClick={() => setMode('timing')}>Temporizzazione</button>
        </div>
        <div className="lab-actions">
          {mode === 'timing' && <button type="button" className="button secondary" disabled={!trace.length || !timingNodes.length} onClick={() => { if (timingSvg.current) downloadSvg(timingSvg.current, 'temporizzazione.svg'); }}>SVG</button>}
          <button type="button" className="button secondary" disabled={mode === 'truth' ? !table?.rows.length : !trace.length} onClick={exportData}>CSV</button>
          <button type="button" className="button secondary" onClick={resetTrace}>Azzera</button>
          <button type="button" className="button primary" disabled={!circuit.nodes.length || !!state.errors.length} onClick={advance}>Avanza clock</button>
        </div>
      </div>
      {notice && <p className="lab-status" role="status">{notice}</p>}
      {mode === 'truth' && (table?.rows.length ? <div className="table-scroll circuit-table-scroll">
        <table><thead><tr>{[...table.inputs, ...table.outputs].map(node => <th key={node.id}>{node.label}</th>)}</tr></thead>
          <tbody>{table.rows.map((row, i) => <tr key={i}>{row.map((level, j) => <td key={j}>{signal(level)}</td>)}</tr>)}</tbody>
        </table>
      </div> : <p className="muted circuit-help">Disponibile per reti combinatorie complete con un massimo di 10 ingressi e almeno un’uscita.</p>)}
      {mode === 'timing' && inputs.length > 0 && <details className="circuit-vectors">
        <summary>Sequenza di prova</summary>
        <label>Bit per fronte nell’ordine {inputs.map(node => node.label).join(', ')}
          <textarea className="field" rows={4} maxLength={12_000}
            value={circuit.stimuli ?? ''}
            placeholder={['0'.repeat(inputs.length), '1'.repeat(inputs.length)].join('\n')}
            onChange={event => setCircuit(model => ({ ...model, stimuli: event.target.value }))} />
        </label>
        <button className="button primary" disabled={!!state.errors.length} onClick={runSequence}>Esegui sequenza</button>
      </details>}
      {mode === 'timing' && (trace.length && timingNodes.length ? <div className="circuit-timing">
        <svg ref={timingSvg} xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${Math.max(520, trace.length * 31 + 115)} ${timingNodes.length * 41 + 30}`}
          width={Math.max(520, trace.length * 31 + 115)} role="img" aria-label="Andamento dei segnali rispetto al clock" fontFamily="system-ui, sans-serif">
          <rect width={Math.max(520, trace.length * 31 + 115)} height={timingNodes.length * 41 + 30} fill="#ffffff" />
          {trace.map((entry, i) => <g key={entry.tick}><line x1={110 + i * 31} y1="18" x2={110 + i * 31} y2={timingNodes.length * 41 + 14} stroke="#e0e9f7" />
            <text x={113 + i * 31} y="13" fontSize="10" fill="#577099">{entry.tick}</text></g>)}
          {timingNodes.map((node, row) => {
            const baseline = row * 41 + 48;
            const values = trace.map(entry => entry.levels[node.id]);
            let definedPath = '';
            let undefinedPath = '';
            let prevLevel: Bit | undefined;
            values.forEach((value, index) => {
              const x0 = 110 + 31 * index;
              const x1 = x0 + 31;
              if (value === undefined) {
                undefinedPath += `M ${x0} ${baseline - 8} H ${x1} `;
              } else {
                const y = baseline - 16 * value;
                if (prevLevel === undefined) definedPath += `M ${x0} ${y} H ${x1} `;
                else definedPath += `V ${y} H ${x1} `;
              }
              prevLevel = value;
            });
            const shortLabel = node.label.length > 13 ? node.label.slice(0, 12) + '…' : node.label;
            return <g key={node.id}><text x="14" y={baseline - 4} fontSize="12" fill="#10244d"><title>{node.label}</title>{shortLabel}</text>
              {definedPath && <path d={definedPath} fill="none" stroke="#194fd7" strokeWidth="2.4" />}
              {undefinedPath && <path d={undefinedPath} fill="none" stroke="#b98744" strokeWidth="2" strokeDasharray="4 3" />}
            </g>;
          })}
        </svg>
      </div> : <p className="muted circuit-help">Avanza il clock per registrare gli ingressi, le uscite, le sonde e lo stato dei flip-flop. Lo stato iniziale di ogni flip-flop si imposta nei componenti.</p>)}
    </section>
  </section>;
}






