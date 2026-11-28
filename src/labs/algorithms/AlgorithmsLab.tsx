import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { ChevronFirst, ChevronLast, ChevronLeft, ChevronRight, Pause, Play, Plus, Trash2 } from 'lucide-react';
import type { LabProps } from '../../lib/projects';
import GraphDiagram from './GraphDiagram';
import {
  algorithmNames, algorithmPresets, decodeGraph, edgeKey, graphLimits, pathToTarget, removeVertex, setDirected, traceGraph,
  type Algorithm, type GraphEvent, type GraphProject,
} from './engine';
import './algorithms.css';

const presets = [
  ['cammini', 'Pochi archi o poco peso'], ['visite', 'Visita e vertice isolato'],
  ['pesi-zero', 'Pesi zero e parità di costo'], ['pesi-negativi', 'Pesi negativi (Bellman–Ford)'], ['vuoto', 'Grafo vuoto'],
] as const;
type NameOf = (id: string) => string;
const defaultLayout = [93, 228, 362, 495, 628].flatMap(x => [90, 202, 320].map(y => ({ x, y })));

function initialProject(data: unknown, preset?: string) {
  if (data) return decodeGraph(data);
  const option = presets.find(([key]) => key === preset);
  return algorithmPresets[option?.[0] ?? 'cammini']();
}
function canImport(data: unknown) {
  try { decodeGraph(data); return true; } catch { return false; }
}

function explain(event: GraphEvent, method: Algorithm, label: NameOf) {
  if (event.kind === 'start') return method === 'bellman-ford'
    ? 'Bellman–Ford inizializza la partenza a 0 e rilassa tutti gli archi fino a |V|−1 volte.'
    : 'La frontiera contiene la partenza. La sua distanza iniziale è zero.';
  if (event.kind === 'end') return event.negativeCycle
    ? 'Ciclo negativo raggiungibile rilevato: le distanze minime non sono finite.'
    : method === 'bellman-ford'
      ? 'Nessun altro arco migliora le stime. Le distanze raggiunte sono minime.'
      : 'La frontiera è vuota. La tabella descrive tutti i vertici raggiungibili dalla partenza.';
  if (event.kind === 'visit') return method === 'dfs' ? 'Scendiamo su ' + label(event.node) + ' e apriamo la sua lista di vicini.'
    : method === 'bfs' ? 'Estraiamo ' + label(event.node) + ' dalla testa della coda.'
      : 'Estraiamo ' + label(event.node) + ' con priorità minima. La sua distanza è definitiva.';
  if (event.kind === 'finish') return method === 'dfs' ? 'Abbiamo esaurito i vicini di ' + label(event.node) + ' e risaliamo nella pila.'
    : 'Abbiamo esaminato tutti gli archi uscenti da ' + label(event.node) + '.';
  if (!('edge' in event)) return '';
  const from = label(event.edge.from);
  const to = label(event.edge.to);
  const connection = from + ' → ' + to;
  if (event.kind === 'cycle') return 'Dopo |V|−1 passate, ' + connection + ' riduce ancora ' + to + ' da ' + event.previous + ' a ' + event.candidate + ': esiste un ciclo negativo raggiungibile.';
  if (event.kind === 'edge') return 'Esaminiamo ' + connection + (method === 'dijkstra' || method === 'bellman-ford' ? ', peso ' + event.edge.weight + '.' : '.');
  if (event.kind === 'discover') return 'Scopriamo ' + to + ' con valore ' + event.candidate + ' e predecessore ' + from + '.';
  if (event.kind === 'improve') return 'Aggiorniamo ' + to + ' da ' + event.previous + ' a ' + event.candidate + ' e sostituiamo il predecessore con ' + from + '.';
  return method === 'dijkstra' || method === 'bellman-ford'
    ? 'Il candidato ' + event.candidate + ' attraverso ' + connection + ' non migliora il valore ' + event.previous + '.'
    : to + ' è già stato scoperto. Il suo predecessore resta invariato.';
}

function vertexLabel(id: string, names: Map<string, string>) {
  return names.get(id) ?? id;
}

export default function AlgorithmsLab({ project: data, preset, onProjectChange, onValidate }: LabProps) {
  const [project, setProject] = useState(() => initialProject(data, preset));
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [selected, setSelected] = useState(() => project.start ?? project.nodes[0]?.id ?? '');
  const [draftName, setDraftName] = useState(() => project.nodes.find(node => node.id === selected)?.label ?? '');
  const [from, setFrom] = useState(() => project.nodes[0]?.id ?? '');
  const [to, setTo] = useState(() => project.nodes[1]?.id ?? project.nodes[0]?.id ?? '');
  const [weight, setWeight] = useState('1');
  const [notice, setNotice] = useState('');

  useEffect(() => onValidate(canImport), [onValidate]);
  useEffect(() => onProjectChange(project), [project, onProjectChange]);

  const traversal = useMemo(() => traceGraph(project), [project]);
  const frame = traversal.frames[step];
  const last = Math.max(0, traversal.frames.length - 1);
  const currentPath = frame ? pathToTarget(project, frame) : null;
  const names = new Map(project.nodes.map(node => [node.id, node.label]));
  const label = (id: string) => vertexLabel(id, names);
  const vertex = project.nodes.find(node => node.id === selected);
  const existingEdge = project.edges.find(edge => edgeKey(project.directed, edge.from, edge.to) === edgeKey(project.directed, from, to));
  const frontierName = ({ bfs: 'Coda FIFO', dfs: 'Pila DFS', dijkstra: 'Coda di priorità', 'bellman-ford': 'Vertici raggiunti' })[project.algorithm];

  useEffect(() => setWeight(String(existingEdge?.weight ?? 1)), [existingEdge?.weight, from, to]);
  useEffect(() => {
    if (!playing) return;
    if (step >= last) { setPlaying(false); return; }
    const timer = window.setTimeout(() => setStep(s => Math.min(last, s + 1)), 550);
    return () => window.clearTimeout(timer);
  }, [playing, step, last]);

  function save(next: GraphProject, layoutOnly = false) {
    try {
      setProject(decodeGraph(next));
      if (!layoutOnly) { setStep(0); setPlaying(false); }
      setNotice('');
      return true;
    } catch (error) {
      setNotice(error instanceof Error ? error.message : 'Modifica del grafo non valida.');
      return false;
    }
  }

  function load(key: typeof presets[number][0]) {
    const next = algorithmPresets[key]();
    if (!save(next)) return;
    const first = next.nodes[0];
    setSelected(first?.id ?? '');
    setDraftName(first?.label ?? '');
    setFrom(first?.id ?? '');
    setTo(next.nodes[1]?.id ?? first?.id ?? '');
    setWeight('1');
  }

  function selectVertex(id: string) {
    setSelected(id);
    setDraftName(id ? label(id) : '');
  }

  function addVertex() {
    const taken = new Set(project.nodes.map(node => node.label));
    const name = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').find(candidate => !taken.has(candidate)) ?? 'V';
    const id = crypto.randomUUID();
    const candidate = defaultLayout.find(({ x, y }) => project.nodes.every(node => Math.hypot(node.x - x, node.y - y) >= 66))
      ?? { x: 88 + project.nodes.length % 6 * 100, y: 70 + (project.nodes.length % 7) * 46 };
    const node = { id, label: name, ...candidate };
    if (!save({ ...project, nodes: [...project.nodes, node], start: project.start ?? id })) return;
    setSelected(id);
    setDraftName(name);
    if (!from) setFrom(id);
    if (!to || (project.nodes.length === 1 && from === to)) setTo(id);
  }

  function renameVertex(event: FormEvent) {
    event.preventDefault();
    if (!vertex) return;
    const normalized = draftName.trim();
    if (save({ ...project, nodes: project.nodes.map(node => node.id === vertex.id ? { ...node, label: normalized } : node) }, true)) {
      setDraftName(normalized);
    }
  }

  function deleteVertex() {
    if (!vertex) return;
    const next = removeVertex(project, vertex.id);
    if (!save(next)) return;
    const replacement = next.nodes[0];
    selectVertex(replacement?.id ?? '');
    if (from === vertex.id) setFrom(replacement?.id ?? '');
    if (to === vertex.id) setTo(replacement?.id ?? '');
  }

  function editEdge(event: FormEvent) {
    event.preventDefault();
    const value = weight.trim() ? Number(weight) : NaN;
    if (!Number.isSafeInteger(value) || Math.abs(value) > graphLimits.weight) {
      setNotice('Inserisci un peso intero fra −9999 e 9999.');
      return;
    }
    const edges = existingEdge
      ? project.edges.map(edge => edge === existingEdge ? { ...edge, weight: value } : edge)
      : [...project.edges, { from, to, weight: value }];
    save({ ...project, edges });
  }

  return <section className="lab algorithms-studio">
    <div className="lab-head">
      <div><h2 className="lab-title">Esplora un grafo a passi</h2>
        <p className="muted">Modifica archi e pesi, poi segui la frontiera e i predecessori.</p></div>
      <label>Modello del grafo <select className="field" value="" onChange={event => load(event.target.value as typeof presets[number][0])}>
        <option value="" disabled>Scegli un modello</option>
        {presets.map(([key, description]) => <option key={key} value={key}>{description}</option>)}
      </select></label>
    </div>
    <div className="alg-layout">
      <div className="alg-main">
        <section className="lab-panel alg-run">
          <div className="alg-selectors">
            <label>Algoritmo <select className="field" value={project.algorithm}
              onChange={event => save({ ...project, algorithm: event.target.value as Algorithm })}>
              <option value="bfs">BFS · ampiezza</option>
              <option value="dfs">DFS · profondità</option>
              <option value="dijkstra">Dijkstra · costo minimo</option>
              <option value="bellman-ford">Bellman–Ford · pesi negativi</option>
            </select></label>
            <label>Partenza <select className="field" value={project.start ?? ''} onChange={event => save({ ...project, start: event.target.value || null })}>
              <option value="">Scegli un vertice</option>
              {project.nodes.map(node => <option value={node.id} key={node.id}>{node.label}</option>)}
            </select></label>
            <label>Destinazione <select className="field" value={project.target ?? ''} onChange={event => save({ ...project, target: event.target.value || null })}>
              <option value="">Tutti i raggiungibili</option>
              {project.nodes.map(node => <option value={node.id} key={node.id}>{node.label}</option>)}
            </select></label>
          </div>
          <GraphDiagram project={project} frame={frame} selected={selected} path={currentPath?.keys ?? []}
            onSelect={selectVertex} onMove={(id, x, y) => save({ ...project, nodes: project.nodes.map(node => node.id === id ? { ...node, x, y } : node) }, true)} />
          <div className="alg-step-controls" aria-label="Controlli della traccia">
            <button className="button secondary" type="button" title="Torna all’inizio" aria-label="Torna all’inizio" disabled={step === 0}
              onClick={() => { setPlaying(false); setStep(0); }}><ChevronFirst size={17} /></button>
            <button className="button secondary" type="button" title="Passo precedente" aria-label="Passo precedente" disabled={step === 0}
              onClick={() => { setPlaying(false); setStep(step - 1); }}><ChevronLeft size={17} /></button>
            <button className="button secondary" type="button" disabled={last === 0}
              onClick={() => { if (!playing && step >= last) setStep(0); setPlaying(v => !v); }}>
              {playing ? <><Pause size={15} /> Pausa</> : <><Play size={15} /> Anima</>}
            </button>
            <button className="button primary" type="button" disabled={step >= last} onClick={() => { setPlaying(false); setStep(step + 1); }}>Passo successivo <ChevronRight size={17} /></button>
            <button className="button secondary" type="button" aria-label="Vai al risultato" disabled={step >= last}
              onClick={() => { setPlaying(false); setStep(last); }}><ChevronLast size={17} /> Risultato</button>
          </div>
          {frame && <label className="alg-scrub"><span>Passo {step} / {last}</span>
            <input aria-label="Posizione nella traccia" type="range" min="0" max={last} value={step} onChange={event => { setPlaying(false); setStep(Number(event.target.value)); }} />
          </label>}
          <p className="alg-event" role="status" data-testid="algorithms-event">{frame ? explain(frame.event, project.algorithm, label) : traversal.issue}</p>
          {frame && <div className="alg-state-lists">
            <div><strong>{frontierName}</strong>
              <div className="alg-chips" data-testid="algorithms-frontier">
                {frame.frontier.length ? frame.frontier.map(id => <span key={id}>{label(id)}{(project.algorithm === 'dijkstra' || project.algorithm === 'bellman-ford') && <small>{frame.distances[id]}</small>}</span>)
                  : <em>Vuota</em>}
              </div>
            </div>
            <div><strong>Ordine di visita</strong>
              <div className="alg-chips" data-testid="algorithms-order">{frame.visited.length ? frame.visited.map(id => <span key={id}>{label(id)}</span>)
                : <em>In attesa della prima visita</em>}</div>
            </div>
          </div>}
          {frame && project.target && <div className="alg-result">
            <div><strong>{currentPath?.status === 'candidate' ? 'Cammino provvisorio' : currentPath?.status === 'tree' ? 'Cammino nell’albero DFS' : 'Cammino verso ' + label(project.target)}</strong>
              <p data-testid="algorithms-path">{currentPath ? currentPath.nodes.map(label).join(' → ')
                : frame.negativeCycle ? 'Ciclo negativo: costo non limitato inferiormente.' : frame.event.kind === 'end' ? 'Destinazione irraggiungibile.' : 'Destinazione da raggiungere.'}</p>
            </div>
            {currentPath && <span>{currentPath.nodes.length - 1} {currentPath.nodes.length === 2 ? 'arco' : 'archi'} · peso {currentPath.weight}</span>}
          </div>}
        </section>
        {frame && <section className="lab-panel alg-state">
          <h3>Stato di {algorithmNames[project.algorithm]}</h3>
          {project.algorithm === 'dfs' && <p className="muted">L’elemento in cima alla pila è l’ultimo della lista. La profondità misura il cammino nell’albero DFS.</p>}
          {project.algorithm === 'bfs' && <p className="muted">La coda estrae il primo della lista. La distanza conta gli archi.</p>}
          {project.algorithm === 'dijkstra' && <p className="muted">La priorità è la distanza provvisoria più bassa. L’estrazione rende quel valore definitivo.</p>}
          {project.algorithm === 'bellman-ford' && <p className="muted">Rilassa tutti gli archi fino a |V|−1 passate e verifica eventuali cicli di peso negativo.</p>}
          <div className="table-scroll">
            <table>
              <thead><tr><th>Vertice</th><th>{project.algorithm === 'dfs' ? 'Profondità' : project.algorithm === 'bfs' ? 'Distanza in archi' : 'Costo'}</th>
                <th>Predecessore</th><th>Stato</th></tr></thead>
              <tbody>{project.nodes.map(node => {
                const visited = frame.visited.includes(node.id);
                const distance = frame.distances[node.id];
                const parent = frame.parents[node.id];
                return <tr key={node.id}><th scope="row">{node.label}</th><td>{distance ?? '∞'}</td>
                  <td>{parent ? label(parent) : '—'}</td>
                  <td>{visited ? 'Visitato' : distance !== null ? 'In frontiera' : frame.event.kind === 'end' ? 'Irraggiungibile' : 'Da scoprire'}</td></tr>;
              })}</tbody>
            </table>
          </div>
        </section>}
      </div>
      <aside className="lab-panel alg-editor">
        <h3>Costruisci il grafo</h3>
        <label>Tipo di grafo <select className="field" value={project.directed ? 'directed' : 'undirected'} onChange={event => {
          try { save(setDirected(project, event.target.value === 'directed')); }
          catch (error) { setNotice(error instanceof Error ? error.message : 'Tipo di grafo non valido.'); }
        }}><option value="undirected">Non orientato</option><option value="directed">Orientato</option></select></label>
        {notice && <p className="alg-editor-error" role="status">{notice}</p>}
        <div className="alg-editor-block">
          <h4>Vertici</h4>
          <button type="button" className="button primary" disabled={project.nodes.length >= graphLimits.nodes} onClick={addVertex}><Plus size={16} /> Aggiungi vertice</button>
          <label>Vertice selezionato <select className="field" value={selected} onChange={event => selectVertex(event.target.value)}>
            <option value="">Scegli un vertice</option>
            {project.nodes.map(node => <option value={node.id} key={node.id}>{node.label}</option>)}
          </select></label>
          {vertex && <form className="alg-vertex-form" onSubmit={renameVertex}>
            <label>Nome del vertice <input className="field" value={draftName} maxLength={12} onChange={event => setDraftName(event.target.value)} /></label>
            <div className="alg-command-row">
              <button type="submit" className="button secondary">Salva nome</button>
              <button type="button" className="button secondary" onClick={deleteVertex} aria-label={'Rimuovi vertice ' + vertex.label}><Trash2 size={16} /></button>
            </div>
          </form>}
        </div>
        <div className="alg-editor-block">
          <h4>Archi</h4>
          <form onSubmit={editEdge}>
            <label>Origine arco <select className="field" value={from} onChange={event => setFrom(event.target.value)}>
              <option value="">Scegli un vertice</option>
              {project.nodes.map(node => <option value={node.id} key={node.id}>{node.label}</option>)}
            </select></label>
            <label>Arrivo arco <select className="field" value={to} onChange={event => setTo(event.target.value)}>
              <option value="">Scegli un vertice</option>
              {project.nodes.map(node => <option value={node.id} key={node.id}>{node.label}</option>)}
            </select></label>
            <label>Peso dell’arco <input className="field" type="number" step="1" min={-graphLimits.weight} max={graphLimits.weight}
              value={weight} onChange={event => setWeight(event.target.value)} /></label>
            <button type="submit" className="button secondary" disabled={!from || !to || (!existingEdge && project.edges.length >= graphLimits.edges)}>
              {existingEdge ? 'Aggiorna peso' : 'Aggiungi arco'}
            </button>
          </form>
          {project.edges.length > 0 && <details className="alg-edges"><summary>Archi del grafo ({project.edges.length})</summary>
            <ul>{project.edges.map(edge => {
              const key = edgeKey(project.directed, edge.from, edge.to);
              const name = label(edge.from) + (project.directed ? ' → ' : ' — ') + label(edge.to);
              return <li key={key}><button type="button" onClick={() => { setFrom(edge.from); setTo(edge.to); setWeight(String(edge.weight)); }}>
                {name} <small>{edge.weight}</small>
              </button><button type="button" aria-label={'Rimuovi arco ' + name} onClick={() => save({ ...project, edges: project.edges.filter(item => item !== edge) })}>
                <Trash2 size={15} />
              </button></li>;
            })}</ul>
          </details>}
        </div>
        <p className="muted alg-size">{project.nodes.length} / {graphLimits.nodes} vertici · {project.edges.length} / {graphLimits.edges} archi</p>
      </aside>
    </div>
  </section>;
}
