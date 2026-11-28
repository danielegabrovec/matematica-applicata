export type Algorithm = 'bfs' | 'dfs' | 'dijkstra' | 'bellman-ford';
export type GraphNode = { id: string; label: string; x: number; y: number };
export type GraphEdge = { from: string; to: string; weight: number };
export type GraphProject = {
  version: 1;
  directed: boolean;
  nodes: GraphNode[];
  edges: GraphEdge[];
  start: string | null;
  target: string | null;
  algorithm: Algorithm;
};
export type GraphEvent =
  | { kind: 'start' }
  | { kind: 'visit' | 'finish'; node: string }
  | { kind: 'edge'; edge: GraphEdge }
  | { kind: 'discover' | 'improve' | 'skip' | 'cycle'; edge: GraphEdge; candidate: number; previous: number | null }
  | { kind: 'end'; negativeCycle?: boolean };
export interface GraphFrame {
  event: GraphEvent;
  current: string | null;
  frontier: string[];
  visited: string[];
  parents: Record<string, string | null>;
  distances: Record<string, number | null>;
  negativeCycle?: boolean;
}
export const graphLimits = { nodes: 18, edges: 60, weight: 9999, width: 720, height: 410 };
export const algorithmNames: Record<Algorithm, string> = {
  bfs: 'BFS', dfs: 'DFS', dijkstra: 'Dijkstra', 'bellman-ford': 'Bellman–Ford',
};

const referenceKey = /^[a-zA-Z0-9_-]{1,48}$/;
const knownAlgorithms = Object.keys(algorithmNames);

export function edgeKey(directed: boolean, from: string, to: string) {
  return directed || from <= to ? from + ':' + to : to + ':' + from;
}

export function decodeGraph(value: unknown): GraphProject {
  const project = value as GraphProject;
  if (!project || project.version !== 1 || typeof project.directed !== 'boolean'
    || !knownAlgorithms.includes(project.algorithm) || !Array.isArray(project.nodes) || !Array.isArray(project.edges)
    || project.nodes.length > graphLimits.nodes || project.edges.length > graphLimits.edges) {
    throw new Error('Progetto di grafo fuori formato o sopra i limiti del laboratorio.');
  }
  const ids = new Set<string>();
  const labels = new Set<string>();
  const nodes = project.nodes.map(node => {
    if (!node || typeof node.id !== 'string' || !referenceKey.test(node.id) || ids.has(node.id)
      || typeof node.label !== 'string' || !node.label.trim() || node.label.trim().length > 12
      || /[\r\n\t]/.test(node.label) || labels.has(node.label.trim())
      || !Number.isFinite(node.x) || !Number.isFinite(node.y) || node.x < 0 || node.x > graphLimits.width
      || node.y < 0 || node.y > graphLimits.height) {
      throw new Error('I vertici richiedono nomi distinti e posizioni entro lo schema.');
    }
    const label = node.label.trim();
    ids.add(node.id);
    labels.add(label);
    return { id: node.id, label, x: node.x, y: node.y };
  });
  if ((project.start !== null && !ids.has(project.start)) || (project.target !== null && !ids.has(project.target))) {
    throw new Error('Partenza e destinazione devono riferirsi a vertici esistenti.');
  }
  const keys = new Set<string>();
  const edges = project.edges.map(edge => {
    if (!edge || !ids.has(edge.from) || !ids.has(edge.to)
      || !Number.isSafeInteger(edge.weight) || Math.abs(edge.weight) > graphLimits.weight) {
      throw new Error('Gli archi richiedono estremi esistenti e un peso intero fra −9999 e 9999.');
    }
    const key = edgeKey(project.directed, edge.from, edge.to);
    if (keys.has(key)) throw new Error('Esiste già un arco fra questi estremi.');
    keys.add(key);
    return { from: edge.from, to: edge.to, weight: edge.weight };
  });
  return { version: 1, directed: project.directed, nodes, edges, start: project.start, target: project.target, algorithm: project.algorithm };
}

export function setDirected(project: GraphProject, directed: boolean) {
  if (!directed) {
    const keys = project.edges.map(edge => edgeKey(false, edge.from, edge.to));
    if (new Set(keys).size < keys.length) {
      throw new Error('Per passare a un grafo non orientato, rimuovi uno dei due archi opposti fra ogni coppia.');
    }
  }
  return decodeGraph({ ...project, directed });
}

export function removeVertex(project: GraphProject, id: string) {
  const nodes = project.nodes.filter(node => node.id !== id);
  return {
    ...project, nodes, edges: project.edges.filter(edge => edge.from !== id && edge.to !== id),
    start: project.start === id ? (nodes[0]?.id ?? null) : project.start,
    target: project.target === id ? null : project.target,
  };
}

function adjacency(project: GraphProject) {
  const lists = new Map<string, GraphEdge[]>(project.nodes.map(node => [node.id, []]));
  const ranks = new Map(project.nodes.map((node, index) => [node.id, index]));
  for (const edge of project.edges) {
    lists.get(edge.from)!.push(edge);
    if (!project.directed && edge.from !== edge.to) {
      lists.get(edge.to)!.push({ from: edge.to, to: edge.from, weight: edge.weight });
    }
  }
  lists.forEach(edges => edges.sort((a, b) => ranks.get(a.to)! - ranks.get(b.to)!));
  return { lists, ranks };
}

export function traceGraph(project: GraphProject): { frames: GraphFrame[]; issue?: string } {
  const { algorithm, start } = project;
  if (start === null) return { frames: [], issue: 'Scegli un vertice di partenza.' };
  if (algorithm === 'dijkstra' && project.edges.some(edge => edge.weight < 0)) {
    return { frames: [], issue: 'Dijkstra richiede pesi non negativi. Usa Bellman–Ford per i pesi negativi oppure BFS/DFS per la visita.' };
  }

  const { lists, ranks } = adjacency(project);
  const parents: GraphFrame['parents'] = Object.fromEntries(project.nodes.map(node => [node.id, null]));
  const distances: GraphFrame['distances'] = Object.fromEntries(project.nodes.map(node => [node.id, null]));
  distances[start] = 0;
  const visited: string[] = [];
  const settled = new Set<string>();
  const frames: GraphFrame[] = [];
  const frontier = [start];
  let current: string | null = null;
  let negativeCycle = false;

  function record(event: GraphEvent) {
    frames.push({
      event, current, frontier: [...frontier], visited: [...visited], parents: { ...parents }, distances: { ...distances },
      ...(negativeCycle ? { negativeCycle: true } : {}),
    });
  }

  function visit(node: string) {
    current = node;
    visited.push(node);
    settled.add(node);
    record({ kind: 'visit', node });
  }

  record({ kind: 'start' });
  if (algorithm === 'bellman-ford') {
    const directedEdges: GraphEdge[] = project.nodes.flatMap(node => lists.get(node.id)!);
    const maxPasses = Math.max(0, project.nodes.length - 1);
    let changed = false;
    for (let pass = 1; pass <= maxPasses; pass++) {
      changed = false;
      for (const edge of directedEdges) {
        const base = distances[edge.from];
        if (base === null) continue;
        current = edge.from;
        record({ kind: 'edge', edge });
        const candidate = base + edge.weight;
        const previous = distances[edge.to];
        if (previous === null || candidate < previous) {
          parents[edge.to] = edge.from;
          distances[edge.to] = candidate;
          if (!frontier.includes(edge.to)) frontier.push(edge.to);
          changed = true;
          record({ kind: previous === null ? 'discover' : 'improve', edge, candidate, previous });
        } else {
          record({ kind: 'skip', edge, candidate, previous });
        }
      }
      if (!changed) break;
    }
    if (changed) {
      for (const edge of directedEdges) {
        const base = distances[edge.from];
        if (base === null) continue;
        const candidate = base + edge.weight;
        const previous = distances[edge.to];
        if (previous !== null && candidate < previous) {
          negativeCycle = true;
          current = edge.from;
          record({ kind: 'cycle', edge, candidate, previous });
          break;
        }
      }
    }
    if (!negativeCycle) {
      for (const node of project.nodes) {
        if (distances[node.id] !== null && !settled.has(node.id)) {
          visited.push(node.id);
          settled.add(node.id);
        }
      }
    }
    frontier.length = 0;
  } else if (algorithm === 'dfs') {
    function descend(node: string) {
      visit(node);
      for (const edge of lists.get(node)!) {
        record({ kind: 'edge', edge });
        const candidate = distances[node]! + 1;
        if (distances[edge.to] !== null) {
          record({ kind: 'skip', edge, candidate, previous: distances[edge.to] });
          continue;
        }
        parents[edge.to] = node;
        distances[edge.to] = candidate;
        frontier.push(edge.to);
        record({ kind: 'discover', edge, candidate, previous: null });
        descend(edge.to);
        current = node;
      }
      frontier.pop();
      current = frontier.at(-1) ?? null;
      record({ kind: 'finish', node });
    }
    descend(start);
  } else {
    while (frontier.length) {
      const node = frontier.shift()!;
      visit(node);
      for (const edge of lists.get(node)!) {
        record({ kind: 'edge', edge });
        const candidate = distances[node]! + (algorithm === 'bfs' ? 1 : edge.weight);
        const previous = distances[edge.to];
        const improves = previous === null
          || (algorithm === 'dijkstra' && !settled.has(edge.to) && candidate < previous);
        if (!improves) {
          record({ kind: 'skip', edge, candidate, previous });
          continue;
        }
        parents[edge.to] = node;
        distances[edge.to] = candidate;
        if (previous === null) frontier.push(edge.to);
        if (algorithm === 'dijkstra') {
          frontier.sort((a, b) => distances[a]! - distances[b]! || ranks.get(a)! - ranks.get(b)!);
        }
        record({ kind: previous === null ? 'discover' : 'improve', edge, candidate, previous });
      }
      record({ kind: 'finish', node });
    }
  }
  current = null;
  record({ kind: 'end', ...(negativeCycle ? { negativeCycle: true } : {}) });
  return { frames };
}

export function pathToTarget(project: GraphProject, frame: GraphFrame) {
  if (frame.negativeCycle || project.start === null || project.target === null || frame.distances[project.target] === null) return null;
  const nodes = [project.target];
  while (nodes[0] !== project.start) {
    const predecessor = frame.parents[nodes[0]];
    if (!predecessor || nodes.includes(predecessor)) return null;
    nodes.unshift(predecessor);
  }
  const keys: string[] = [];
  let weight = 0;
  for (let i = 1; i < nodes.length; i++) {
    const key = edgeKey(project.directed, nodes[i - 1], nodes[i]);
    const edge = project.edges.find(connection => edgeKey(project.directed, connection.from, connection.to) === key)!;
    keys.push(key);
    weight += edge.weight;
  }
  const status = project.algorithm === 'dfs' ? 'tree'
    : (project.algorithm === 'dijkstra' && !frame.visited.includes(project.target))
      || (project.algorithm === 'bellman-ford' && frame.event.kind !== 'end') ? 'candidate' : 'optimal';
  return { nodes, keys, weight, status };
}

function vertex(id: string, x: number, y: number): GraphNode {
  return { id, label: id, x, y };
}
function link(from: string, to: string, weight: number): GraphEdge { return { from, to, weight }; }

export const algorithmPresets = {
  cammini: (): GraphProject => ({
    version: 1, directed: true,
    nodes: [vertex('A', 124, 257), vertex('B', 606, 257), vertex('C', 365, 94)],
    edges: [link('A', 'B', 8), link('A', 'C', 2), link('C', 'B', 3)],
    start: 'A', target: 'B', algorithm: 'bfs',
  }),
  visite: (): GraphProject => ({
    version: 1, directed: false,
    nodes: [
      vertex('A', 102, 203), vertex('B', 269, 94), vertex('C', 269, 310),
      vertex('D', 473, 107), vertex('E', 472, 301), vertex('F', 625, 206),
    ],
    edges: [link('A', 'B', 1), link('A', 'C', 1), link('B', 'D', 1), link('C', 'E', 1), link('D', 'E', 1)],
    start: 'A', target: 'E', algorithm: 'dfs',
  }),
  'pesi-zero': (): GraphProject => ({
    version: 1, directed: true,
    nodes: [vertex('S', 96, 205), vertex('P', 317, 96), vertex('Q', 317, 309), vertex('T', 603, 205)],
    edges: [link('S', 'P', 2), link('S', 'Q', 2), link('P', 'Q', 0), link('Q', 'P', 0), link('P', 'T', 4), link('Q', 'T', 1)],
    start: 'S', target: 'T', algorithm: 'dijkstra',
  }),
  'pesi-negativi': (): GraphProject => ({
    version: 1, directed: true,
    nodes: [vertex('A', 100, 210), vertex('B', 350, 95), vertex('C', 350, 320), vertex('D', 600, 210)],
    edges: [link('A', 'B', 4), link('A', 'C', 5), link('C', 'B', -3), link('B', 'D', 2), link('C', 'D', 4)],
    start: 'A', target: 'D', algorithm: 'bellman-ford',
  }),
  vuoto: (): GraphProject => ({ version: 1, directed: false, nodes: [], edges: [], start: null, target: null, algorithm: 'bfs' }),
};
