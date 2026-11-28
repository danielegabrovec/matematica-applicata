export type Bit = 0 | 1;
export type Gate = 'IN' | 'OUT' | 'ZERO' | 'ONE' | 'NOT' | 'AND' | 'OR' | 'XOR' | 'NAND' | 'NOR' | 'XNOR' | 'MUX' | 'DFF';
export type CircuitNode = { id: string; type: Gate; label: string; x: number; y: number; value?: Bit };
export type CircuitWire = { from: string; to: string; pin: number };
export type Circuit = { version: 1; nodes: CircuitNode[]; wires: CircuitWire[]; probes?: string[]; stimuli?: string };
export type Levels = Record<string, Bit | undefined>;
export type Trace = { tick: number; levels: Levels };
export type CircuitIssue = {
  kind: 'missing-input' | 'combinational-cycle';
  nodeId: string;
  pin?: number;
  members?: string[];
  message: string;
};
export const gatePins: Record<Gate, string[]> = {
  IN: [], OUT: ['A'], ZERO: [], ONE: [], NOT: ['A'],
  AND: ['A', 'B'], OR: ['A', 'B'], XOR: ['A', 'B'],
  NAND: ['A', 'B'], NOR: ['A', 'B'], XNOR: ['A', 'B'],
  MUX: ['A', 'B', 'S'], DFF: ['D'],
};

const allowedGates = new Set(Object.keys(gatePins));

export function decodeCircuit(value: unknown): Circuit {
  const input = value as Circuit;
  if (!input || input.version !== 1 || !Array.isArray(input.nodes) || !Array.isArray(input.wires)
    || input.nodes.length > 150 || input.wires.length > 450) {
    throw new Error('Formato circuito non valido o limite di componenti superato.');
  }
  const ids = new Set<string>();
  for (const node of input.nodes) {
    if (!node || typeof node.id !== 'string' || !/^[a-zA-Z0-9_-]{1,50}$/.test(node.id)
      || ids.has(node.id) || !allowedGates.has(node.type)
      || typeof node.label !== 'string' || node.label.length > 40
      || !Number.isFinite(node.x) || !Number.isFinite(node.y)
      || node.x < 0 || node.y < 0 || node.x > 2000 || node.y > 2000
      || (node.value !== undefined && node.value !== 0 && node.value !== 1)) {
      throw new Error('Componente non valido o identificatore duplicato.');
    }
    ids.add(node.id);
  }
  const byId = new Map(input.nodes.map(node => [node.id, node]));
  if (input.probes !== undefined && (!Array.isArray(input.probes) || input.probes.length > 12
    || new Set(input.probes).size !== input.probes.length || input.probes.some(id => !byId.has(id)))) {
    throw new Error('Elenco delle sonde non valido.');
  }
  if (input.stimuli !== undefined && (typeof input.stimuli !== 'string' || input.stimuli.length > 12_000)) {
    throw new Error('Sequenza degli ingressi non valida.');
  }
  const destinations = new Set<string>();
  for (const wire of input.wires) {
    const target = wire && byId.get(wire.to);
    const source = wire && byId.get(wire.from);
    const key = wire && wire.to + ':' + wire.pin;
    if (!wire || !target || !source || source.type === 'OUT'
      || !Number.isInteger(wire.pin) || wire.pin < 0 || wire.pin >= gatePins[target.type].length
      || destinations.has(key)) {
      throw new Error('Collegamento non valido o ingresso con più sorgenti.');
    }
    destinations.add(key);
  }
  return {
    version: 1,
    probes: input.probes ? [...input.probes] : undefined,
    stimuli: input.stimuli,
    nodes: input.nodes.map(({ id, type, label, x, y, value }) => ({ id, type, label, x, y, value })),
    wires: input.wires.map(({ from, to, pin }) => ({ from, to, pin })),
  };
}

function readGate(type: Gate, values: (Bit | undefined)[]): Bit | undefined {
  const [a, b, s] = values;
  if (type === 'MUX') return s === undefined ? undefined : s === 0 ? a : b;
  if (values.includes(undefined)) return undefined;
  switch (type) {
    case 'OUT': return a;
    case 'NOT': return (1 - a!) as Bit;
    case 'AND': return (a! & b!) as Bit;
    case 'OR': return (a! | b!) as Bit;
    case 'XOR': return (a! ^ b!) as Bit;
    case 'NAND': return (1 - (a! & b!)) as Bit;
    case 'NOR': return (1 - (a! | b!)) as Bit;
    case 'XNOR': return (1 - (a! ^ b!)) as Bit;
    default: return undefined;
  }
}

export function evaluateCircuit(circuit: Circuit, memory: Levels = {}, inputs: Levels = {}) {
  const byId = new Map(circuit.nodes.map(node => [node.id, node]));
  const incoming = new Map(circuit.wires.map(wire => [wire.to + ':' + wire.pin, wire.from]));
  const levels: Levels = Object.create(null);
  const marks = new Map<string, 'visiting' | 'done'>();
  const diagnostics: CircuitIssue[] = [];
  const stack: string[] = [];
  const cycleKeys = new Set<string>();
  for (const node of circuit.nodes) {
    gatePins[node.type].forEach((pin, index) => {
      if (!incoming.has(node.id + ':' + index)) diagnostics.push({
        kind: 'missing-input', nodeId: node.id, pin: index, message: node.label + ' · collega ' + pin,
      });
    });
  }

  function level(id: string): Bit | undefined {
    const node = byId.get(id)!;
    if (marks.get(id) === 'done') return levels[id];
    if (marks.get(id) === 'visiting') {
      const start = stack.indexOf(id);
      const members = stack.slice(start);
      const key = [...members].sort().join(':');
      if (!cycleKeys.has(key)) {
        cycleKeys.add(key);
        const labels = [id, ...members.slice(1).reverse(), id].map(member => byId.get(member)!.label);
        diagnostics.push({
          kind: 'combinational-cycle', nodeId: id, members,
          message: 'Ciclo combinatorio: ' + labels.join(' → '),
        });
      }
      return undefined;
    }
    marks.set(id, 'visiting');
    stack.push(id);
    let result: Bit | undefined;
    switch (node.type) {
      case 'IN': result = (Object.hasOwn(inputs, id) ? inputs[id] : undefined) ?? node.value ?? 0; break;
      case 'ZERO': result = 0; break;
      case 'ONE': result = 1; break;
      case 'DFF': result = (Object.hasOwn(memory, id) ? memory[id] : undefined) ?? node.value ?? 0; break;
      default: result = readGate(node.type, gatePins[node.type].map((_, index) => {
        const source = incoming.get(id + ':' + index);
        return source === undefined ? undefined : level(source);
      })); break;
    }
    stack.pop();
    levels[id] = result;
    marks.set(id, 'done');
    return result;
  }

  circuit.nodes.forEach(node => level(node.id));
  return { levels, diagnostics, errors: diagnostics.map(issue => issue.message) };
}

export function stepCircuit(circuit: Circuit, memory: Levels, inputs: Levels = {}) {
  const before = evaluateCircuit(circuit, memory, inputs);
  if (before.errors.length) return { memory, ...before };
  const next: Levels = Object.create(null);
  for (const node of circuit.nodes.filter(item => item.type === 'DFF')) {
    const wire = circuit.wires.find(item => item.to === node.id);
    next[node.id] = wire ? before.levels[wire.from] : memory[node.id];
  }
  return { memory: next, ...evaluateCircuit(circuit, next, inputs) };
}

export function parseCircuitStimuli(text: string, inputs: CircuitNode[]): Levels[] {
  if (!inputs.length) throw new Error('Aggiungi almeno un ingresso per usare una sequenza.');
  const result: Levels[] = [];
  const lines = text.split(/\r?\n/);
  for (const [i, line] of lines.entries()) {
    if (!line.trim()) continue;
    const bits = line.replace(/[ ,\t]+/g, '');
    if (bits.length !== inputs.length || /[^01]/.test(bits)) {
      throw new Error('Riga ' + (i + 1) + ': servono ' + inputs.length + ' bit, ciascuno 0 o 1.');
    }
    if (result.length === 99) throw new Error('Il test accetta fino a 99 righe.');
    result.push(Object.fromEntries(inputs.map((node, index) => [node.id, Number(bits[index]) as Bit])));
  }
  if (!result.length) throw new Error('Inserisci almeno una riga di bit.');
  return result;
}

export function runCircuitSequence(circuit: Circuit, vectors: Levels[]) {
  let memory: Levels = {};
  const baseline = Object.fromEntries(circuit.nodes.filter(node => node.type === 'IN').map(node => [node.id, 0 as const]));
  const initial = evaluateCircuit(circuit, memory, baseline);
  if (initial.errors.length) throw new Error(initial.errors[0]);
  const trace: Trace[] = [{ tick: 0, levels: initial.levels }];
  vectors.forEach((inputs, index) => {
    const state = stepCircuit(circuit, memory, inputs);
    memory = state.memory;
    trace.push({ tick: index + 1, levels: state.levels });
  });
  return { memory, trace };
}

export function truthTable(circuit: Circuit) {
  const inputs = circuit.nodes.filter(node => node.type === 'IN');
  const outputs = circuit.nodes.filter(node => node.type === 'OUT');
  if (inputs.length > 10 || !outputs.length || circuit.nodes.some(node => node.type === 'DFF')) {
    return { inputs, outputs, rows: [] as (Bit | undefined)[][] };
  }
  const rows = Array.from({ length: 2 ** inputs.length }, (_, row) => {
    const bits = inputs.map((_, index) => ((row >> (inputs.length - index - 1)) & 1) as Bit);
    const inputValues = Object.fromEntries(inputs.map((node, index) => [node.id, bits[index]]));
    const { levels } = evaluateCircuit(circuit, {}, inputValues);
    return [...bits, ...outputs.map(node => levels[node.id])];
  });
  return { inputs, outputs, rows };
}

export function wireCircuit(circuit: Circuit, from: string, to: string, pin: number): Circuit {
  const wires = circuit.wires.filter(wire => wire.to !== to || wire.pin !== pin);
  if (from) wires.push({ from, to, pin });
  return decodeCircuit({ ...circuit, wires });
}

function buildPreset(nodes: [string, Gate, string, number, number][], wires: [string, string, number][]): Circuit {
  return decodeCircuit({
    version: 1,
    nodes: nodes.map(([id, type, label, x, y]) => ({ id, type, label, x, y })),
    wires: wires.map(([from, to, pin]) => ({ from, to, pin })),
  });
}

const halfNodes: [string, Gate, string, number, number][] = [
  ['a', 'IN', 'A', 55, 95], ['b', 'IN', 'B', 55, 230],
  ['xor', 'XOR', 'XOR', 365, 85], ['and', 'AND', 'AND', 365, 235],
  ['sum', 'OUT', 'Somma', 640, 85], ['carry', 'OUT', 'Riporto', 640, 235],
];

export const circuitPresets = {
  half: () => buildPreset(halfNodes, [
    ['a', 'xor', 0], ['b', 'xor', 1], ['a', 'and', 0], ['b', 'and', 1],
    ['xor', 'sum', 0], ['and', 'carry', 0],
  ]),
  full: () => buildPreset([
    ['a', 'IN', 'A', 35, 45], ['b', 'IN', 'B', 35, 140], ['cin', 'IN', 'C in', 35, 250],
    ['xor', 'XOR', 'A ⊕ B', 205, 55], ['ab', 'AND', 'A · B', 205, 165],
    ['sumG', 'XOR', 'XOR', 385, 55], ['pc', 'AND', 'P · C in', 385, 235],
    ['or', 'OR', 'OR', 545, 170], ['sum', 'OUT', 'Somma', 680, 55], ['carry', 'OUT', 'Riporto', 680, 170],
  ], [
    ['a', 'xor', 0], ['b', 'xor', 1], ['a', 'ab', 0], ['b', 'ab', 1],
    ['xor', 'sumG', 0], ['cin', 'sumG', 1], ['xor', 'pc', 0], ['cin', 'pc', 1],
    ['ab', 'or', 0], ['pc', 'or', 1], ['sumG', 'sum', 0], ['or', 'carry', 0],
  ]),
  alu: () => buildPreset([
    ['a', 'IN', 'A', 30, 42], ['b', 'IN', 'B', 30, 132], ['cin', 'IN', 'C in', 30, 222],
    ['s0', 'IN', 'Sel 0', 30, 317], ['s1', 'IN', 'Sel 1', 30, 407],
    ['and', 'AND', 'A · B', 180, 55], ['or', 'OR', 'A ∨ B', 180, 140], ['xor', 'XOR', 'A ⊕ B', 180, 228],
    ['add', 'XOR', 'Somma', 340, 320], ['pc', 'AND', 'P · C in', 340, 412],
    ['mux0', 'MUX', 'AND / OR', 510, 85], ['mux1', 'MUX', 'XOR / ADD', 510, 200], ['cOut', 'OR', 'C out', 510, 412],
    ['select', 'MUX', 'Selezione', 685, 145], ['isAdd', 'AND', 'Modo ADD', 685, 300],
    ['carryEnable', 'AND', 'Abilita C', 845, 355], ['out', 'OUT', 'Risultato', 996, 145], ['carry', 'OUT', 'Riporto', 996, 355],
  ], [
    ['a', 'and', 0], ['b', 'and', 1], ['a', 'or', 0], ['b', 'or', 1], ['a', 'xor', 0], ['b', 'xor', 1],
    ['xor', 'add', 0], ['cin', 'add', 1], ['xor', 'pc', 0], ['cin', 'pc', 1],
    ['and', 'mux0', 0], ['or', 'mux0', 1], ['s0', 'mux0', 2],
    ['xor', 'mux1', 0], ['add', 'mux1', 1], ['s0', 'mux1', 2],
    ['mux0', 'select', 0], ['mux1', 'select', 1], ['s1', 'select', 2], ['select', 'out', 0],
    ['and', 'cOut', 0], ['pc', 'cOut', 1], ['s0', 'isAdd', 0], ['s1', 'isAdd', 1],
    ['isAdd', 'carryEnable', 0], ['cOut', 'carryEnable', 1], ['carryEnable', 'carry', 0],
  ]),
  cascade: () => ({ ...buildPreset([
    ['in', 'IN', 'x', 50, 165], ['q1', 'DFF', 'Q1', 245, 165], ['q2', 'DFF', 'Q2', 440, 165],
    ['out', 'OUT', 'Uscita', 635, 165],
  ], [['in', 'q1', 0], ['q1', 'q2', 0], ['q2', 'out', 0]]), stimuli: '1\n0\n1\n1' }),
  counter: () => buildPreset([
    ['memory', 'DFF', 'Q', 275, 90], ['not', 'NOT', 'NOT', 480, 190], ['out', 'OUT', 'Uscita', 660, 90],
  ], [['memory', 'out', 0], ['memory', 'not', 0], ['not', 'memory', 0]]),
};






