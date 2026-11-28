import { describe, expect, it } from 'vitest';
import { algorithmPresets, decodeGraph, pathToTarget, removeVertex, setDirected, traceGraph } from './engine';

describe('Visite e cammini su grafi', () => {
  it('lo stesso grafo distingue il numero di archi dal peso', () => {
    const bfs = algorithmPresets.cammini();
    const breadth = traceGraph(bfs).frames;
    expect(breadth.at(-1)?.visited).toEqual(['A', 'B', 'C']);
    expect(pathToTarget(bfs, breadth.at(-1)!)).toMatchObject({ nodes: ['A', 'B'], weight: 8, status: 'optimal' });
    expect(breadth.at(-1)?.distances).toEqual({ A: 0, B: 1, C: 1 });

    const dijkstra = { ...bfs, algorithm: 'dijkstra' as const };
    const weighted = traceGraph(dijkstra).frames;
    const tentative = weighted.find(frame => frame.distances.B === 8)!;
    expect(pathToTarget(dijkstra, tentative)).toMatchObject({ nodes: ['A', 'B'], weight: 8, status: 'candidate' });
    const update = weighted.find(frame => frame.event.kind === 'improve')!;
    expect(update.event).toMatchObject({ edge: { from: 'C', to: 'B' }, candidate: 5, previous: 8 });
    expect(weighted.at(-1)?.visited).toEqual(['A', 'C', 'B']);
    expect(pathToTarget(dijkstra, weighted.at(-1)!)).toMatchObject({ nodes: ['A', 'C', 'B'], weight: 5, status: 'optimal' });
  });

  it('DFS segue la pila sui cicli, mentre BFS visita per livelli', () => {
    const graph = algorithmPresets.visite();
    const depth = traceGraph(graph).frames;
    expect(depth.at(-1)?.visited).toEqual(['A', 'B', 'D', 'E', 'C']);
    expect(depth.find(frame => frame.event.kind === 'visit' && frame.event.node === 'D')?.frontier).toEqual(['A', 'B', 'D']);
    expect(pathToTarget(graph, depth.at(-1)!)).toMatchObject({ nodes: ['A', 'B', 'D', 'E'], status: 'tree' });
    expect(depth.at(-1)?.distances.F).toBeNull();
    const breadth = traceGraph({ ...graph, algorithm: 'bfs' }).frames;
    expect(breadth.at(-1)?.visited).toEqual(['A', 'B', 'C', 'D', 'E']);
    expect(breadth.at(-1)?.parents.E).toBe('C');
    expect(pathToTarget({ ...graph, target: 'F' }, depth.at(-1)!)).toBeNull();
  });

  it('conserva il primo predecessore a parità di costo e chiude un ciclo di peso zero', () => {
    const model = algorithmPresets['pesi-zero']();
    const frames = traceGraph(model).frames;
    const end = frames.at(-1)!;
    expect(end.visited).toEqual(['S', 'P', 'Q', 'T']);
    expect(end.distances).toEqual({ S: 0, P: 2, Q: 2, T: 3 });
    expect(end.parents).toEqual({ S: null, P: 'S', Q: 'S', T: 'Q' });
    expect(frames[0].frontier).toEqual(['S']);
    expect(frames[0].distances).toEqual({ S: 0, P: null, Q: null, T: null });
    expect(traceGraph(model).frames).toEqual(frames);
  });

  it('tratta archi inversi e cappi senza duplicare visite', () => {
    const project = algorithmPresets.cammini();
    const directed = { ...project, start: 'B', target: 'A', edges: [...project.edges, { from: 'B', to: 'B', weight: 0 }] };
    expect(traceGraph(directed).frames.at(-1)?.visited).toEqual(['B']);
    const graph = setDirected(directed, false);
    const last = traceGraph(graph).frames.at(-1)!;
    expect(last.visited).toEqual(['B', 'A', 'C']);
    expect(pathToTarget(graph, last)).toMatchObject({ nodes: ['B', 'A'], weight: 8, keys: ['A:B'] });
  });

  it('distingue un bersaglio uguale alla partenza da un bersaglio assente', () => {
    const graph = { ...algorithmPresets.cammini(), target: 'A', algorithm: 'dijkstra' as const };
    const frames = traceGraph(graph).frames;
    expect(pathToTarget(graph, frames[0])).toEqual({ nodes: ['A'], keys: [], weight: 0, status: 'candidate' });
    expect(pathToTarget(graph, frames.at(-1)!)).toMatchObject({ nodes: ['A'], status: 'optimal' });
    expect(pathToTarget({ ...graph, target: null }, frames.at(-1)!)).toBeNull();
  });

  it('richiede pesi non negativi per Dijkstra e consente comunque una visita BFS', () => {
    const project = algorithmPresets.cammini();
    const graph = { ...project, edges: [...project.edges, { from: 'B', to: 'C', weight: -4 }] };
    expect(traceGraph(graph).frames.at(-1)?.visited).toEqual(['A', 'B', 'C']);
    expect(traceGraph({ ...graph, algorithm: 'dijkstra' })).toMatchObject({ frames: [], issue: expect.stringContaining('non negativi') });
    expect(traceGraph(algorithmPresets.vuoto()).frames).toHaveLength(0);
  });

  it('valida JSON, estremi, pesi e relazioni di orientamento', () => {
    const graph = algorithmPresets.cammini();
    expect(decodeGraph(JSON.parse(JSON.stringify(graph)))).toEqual(graph);
    expect(() => decodeGraph({ ...graph, target: 'ignoto' })).toThrow(/vertici esistenti/);
    expect(() => decodeGraph({ ...graph, edges: [{ ...graph.edges[0], weight: 0.1 }] })).toThrow(/intero/);
    expect(() => decodeGraph({ ...graph, edges: [...graph.edges, graph.edges[0]] })).toThrow(/già un arco/);
    expect(() => setDirected(algorithmPresets['pesi-zero'](), false)).toThrow(/archi opposti/);
    const without = removeVertex(graph, 'A');
    expect(decodeGraph(without)).toMatchObject({ start: 'B', target: 'B', edges: [{ from: 'C', to: 'B', weight: 3 }] });
  });

  it('calcola cammini minimi con pesi negativi e rileva cicli negativi con Bellman–Ford', () => {
    const neg = algorithmPresets['pesi-negativi']();
    const trace = traceGraph(neg);
    const end = trace.frames.at(-1)!;
    expect(end.negativeCycle).toBeUndefined();
    expect(end.distances).toEqual({ A: 0, B: 2, C: 5, D: 4 });
    expect(pathToTarget(neg, end)).toMatchObject({ nodes: ['A', 'C', 'B', 'D'], weight: 4, status: 'optimal' });

    const cyclic = { ...neg, edges: [...neg.edges, { from: 'B', to: 'C', weight: -2 }] };
    const cyclicTrace = traceGraph(cyclic);
    const cyclicEnd = cyclicTrace.frames.at(-1)!;
    expect(cyclicEnd.negativeCycle).toBe(true);
    expect(cyclicTrace.frames.some(f => f.event.kind === 'cycle')).toBe(true);
    expect(pathToTarget(cyclic, cyclicEnd)).toBeNull();
  });
});
