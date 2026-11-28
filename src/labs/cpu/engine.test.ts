import { describe, expect, it } from 'vitest';
import { assemble, defaultCpu, readMemory, simulate, stepLimit } from './engine';
const run = (source: string, data = '', limit = stepLimit) =>
  simulate(assemble(source), readMemory(data), limit);
describe('CPU didattica RV32I', () => {
  it('somma parole e preserva la memoria iniziale', () => {
    const p = defaultCpu('accumulo');
    const s = run(p.source, p.data);
    expect(s.done).toBe(true);
    expect(s.memory.slice(0, 4)).toEqual([4, -2, 7, 9]);
    expect(s.trace).toHaveLength(18);
  });
  it('codifica R, I, S e un ramo con offset negativo', () => {
    expect(
      assemble('loop: add x3,x1,x2\naddi x1,x0,5\nsw x3,4(x0)\nbne x1,x0,loop').map((i) => i.word),
    ).toEqual([0x002081b3, 0x00500093, 0x00302223, 0xfe009ae3]);
  });
  it('ignora la scrittura su x0 e riduce la somma modulo 2^32', () => {
    const s = run('lw x1,0(x0)\naddi x1,x1,1\naddi x0,x1,1', '0: 2147483647');
    expect(s.registers[0]).toBe(0);
    expect(s.registers[1]).toBe(-2147483648);
  });
  it('controlla l’allineamento prima di modificare lo stato', () => {
    const s = run('addi x3,x0,4\nsw x3,2(x0)');
    expect(s.error).toMatch(/Indirizzo 2/);
    expect(s.trace).toHaveLength(1);
    expect(s.memory[0]).toBe(0);
  });
  it('gestisce programmi ciclici, registri illegali, etichette e immediati', () => {
    expect(run('a: beq x0,x0,a').trace).toHaveLength(stepLimit);
    expect(() => assemble('beq x0,x1,fine')).toThrow(/Etichetta/);
    expect(() => assemble('add x32,x0,x1')).toThrow(/Registro/);
    expect(() => assemble('addi x1,x0,2048')).toThrow(/12 bit/);
    expect(() => readMemory('0: 2\n0: 3')).toThrow(/più volte/);
  });
  it('accetta offset zero omesso in lw/sw e nomi di registro maiuscoli', () => {
    const s = run('lw X1,(X0)\naddi X2,X1,5\nsw X2,4(X0)', '0: 7');
    expect(s.done).toBe(true);
    expect(s.registers[1]).toBe(7);
    expect(s.memory[1]).toBe(12);
  });
});
