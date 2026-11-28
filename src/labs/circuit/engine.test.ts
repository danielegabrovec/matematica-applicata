import { describe, expect, it } from 'vitest';
import { circuitPresets, decodeCircuit, evaluateCircuit, parseCircuitStimuli, runCircuitSequence, stepCircuit, truthTable, wireCircuit } from './engine';
import type { Circuit } from './engine';

describe('Motore dei circuiti digitali', () => {
  it('calcola tutte le righe di un semi e di un sommatore completo', () => {
    expect(truthTable(circuitPresets.half()).rows).toEqual([
      [0, 0, 0, 0], [0, 1, 1, 0], [1, 0, 1, 0], [1, 1, 0, 1],
    ]);
    const { rows } = truthTable(circuitPresets.full());
    expect(rows).toHaveLength(8);
    for (const [a, b, carryIn, sum, carry] of rows) {
      expect(sum! + 2 * carry!).toBe(a! + b! + carryIn!);
    }
  });

  it('seleziona AND, OR, XOR e ADD nella ALU e produce riporto soltanto per ADD', () => {
    const { rows } = truthTable(circuitPresets.alu());
    expect(rows).toHaveLength(32);
    for (const [a, b, cin, low, high, result, carry] of rows) {
      const selection = low! + 2 * high!;
      const expected = [a! & b!, a! | b!, a! ^ b!, (a! + b! + cin!) % 2][selection];
      expect(result).toBe(expected);
      expect(carry).toBe(selection === 3 && a! + b! + cin! >= 2 ? 1 : 0);
    }
  });

  it('campiona tutti i registri sullo stesso fronte', () => {
    const model = decodeCircuit({
      version: 1,
      nodes: [
        { id: 'in', type: 'ONE', label: '1', x: 0, y: 0 },
        { id: 'first', type: 'DFF', label: 'Q1', x: 150, y: 0 },
        { id: 'second', type: 'DFF', label: 'Q2', x: 300, y: 0 },
      ],
      wires: [{ from: 'in', to: 'first', pin: 0 }, { from: 'first', to: 'second', pin: 0 }],
    });
    const step = stepCircuit(model, {});
    expect(step.levels).toMatchObject({ first: 1, second: 0 });
    expect(stepCircuit(model, step.memory).levels).toMatchObject({ first: 1, second: 1 });
  });

  it('ammette retroazione attraverso un flip-flop, ma rileva cicli combinatori o ingressi aperti', () => {
    const model = circuitPresets.counter();
    const first = stepCircuit(model, {});
    expect(first.errors).toEqual([]);
    expect(first.levels.out).toBe(1);
    expect(stepCircuit(model, first.memory).levels.out).toBe(0);
    expect(truthTable(model).rows).toHaveLength(0);
    expect(evaluateCircuit(wireCircuit(model, 'not', 'not', 0)).errors[0]).toMatch(/Ciclo combinatorio/);
    expect(evaluateCircuit(wireCircuit(model, '', 'not', 0)).errors[0]).toMatch(/collega A/);
  });

  it('rifiuta fili con più sorgenti e costruisce correttamente una porta con ID ereditato', () => {
    const model = circuitPresets.half();
    expect(() => decodeCircuit({ ...model, wires: [...model.wires, model.wires[0]] })).toThrow(/più sorgenti/);
    const named: Circuit = { version: 1, nodes: [{ id: 'constructor', type: 'IN', label: 'A', x: 0, y: 0 }], wires: [] };
    expect(evaluateCircuit(decodeCircuit(JSON.parse(JSON.stringify(named)))).levels.constructor).toBe(0);
  });
});


describe('Diagnostica e verifica a vettori', () => {
  it('mantiene le coordinate della porta, del pin e del percorso nel ciclo', () => {
    const preset = circuitPresets.half();
    const feedback = wireCircuit(wireCircuit(preset, 'and', 'xor', 0), 'xor', 'and', 0);
    expect(evaluateCircuit(feedback).diagnostics).toContainEqual({
      kind: 'combinational-cycle', nodeId: 'xor', members: ['xor', 'and'], message: 'Ciclo combinatorio: XOR → AND → XOR',
    });
    const gap = wireCircuit(feedback, '', 'xor', 0);
    expect(evaluateCircuit(gap).diagnostics).toEqual([
      { kind: 'missing-input', nodeId: 'xor', pin: 0, message: 'XOR · collega A' },
    ]);
  });

  it('ripete gli stessi fronti e conserva lo stato iniziale scelto', () => {
    const model = circuitPresets.cascade();
    const inputs = model.nodes.filter(node => node.type === 'IN');
    const vectors = parseCircuitStimuli(model.stimuli!, inputs);
    const { trace } = runCircuitSequence(model, vectors);
    expect(trace.map(row => [row.tick, row.levels.in, row.levels.q1, row.levels.q2])).toEqual([
      [0, 0, 0, 0], [1, 1, 1, 0], [2, 0, 0, 1], [3, 1, 1, 0], [4, 1, 1, 1],
    ]);
    const changedInput = { ...model, nodes: model.nodes.map(node => node.id === 'in' ? { ...node, value: 1 as const } : node) };
    expect(runCircuitSequence(changedInput, vectors).trace).toEqual(trace);
    const presetFlipFlop = { ...model, nodes: model.nodes.map(node => node.id === 'q1' ? { ...node, value: 1 as const } : node) };
    expect(runCircuitSequence(presetFlipFlop, vectors).trace[1].levels.q2).toBe(1);
  });

  it('segnala il numero di riga con formato errato e mantiene la bozza nel progetto', () => {
    const model = circuitPresets.full();
    const inputs = model.nodes.filter(node => node.type === 'IN');
    expect(parseCircuitStimuli('1, 0, 1\r\n\n0\t1 0', inputs)).toEqual([{ a: 1, b: 0, cin: 1 }, { a: 0, b: 1, cin: 0 }]);
    expect(() => parseCircuitStimuli('101\r\n\n12', inputs)).toThrow(/Riga 3/);
    expect(() => parseCircuitStimuli('101\n'.repeat(100), inputs)).toThrow(/99/);
    expect(decodeCircuit({ ...model, stimuli: '101\nincompleto' }).stimuli).toBe('101\nincompleto');
    expect(() => decodeCircuit({ ...model, stimuli: 123 })).toThrow(/Sequenza/);
  });
});
