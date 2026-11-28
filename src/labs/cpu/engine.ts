export const basePC = 0x100;
export const memoryBytes = 256;
export const stepLimit = 512;

const rFunctions = { add: 0, sub: 0, and: 7, or: 6, xor: 4 } as const;
const branches = { beq: 0, bne: 1, blt: 4 } as const;
export type CpuProject = { source: string; data: string; steps: number };
type Op = keyof typeof rFunctions | keyof typeof branches | 'lw' | 'sw' | 'addi';
export type Instruction = {
  line: number;
  text: string;
  op: Op;
  rd: number;
  rs1: number;
  rs2: number;
  imm: number;
  word: number;
  format: 'R' | 'I' | 'S' | 'B';
};
export interface Trace {
  pc: number;
  next: number;
  line: number;
  text: string;
  effect: string;
  register?: number;
  address?: number;
}
export const hex = (value: number, digits = 8) =>
  '0x' + (value >>> 0).toString(16).toUpperCase().padStart(digits, '0');

export const examples: Record<string, { title: string; source: string; data: string }> = {
  accumulo: {
    title: 'Somma di tre parole',
    source:
      'addi x1,x0,0\naddi x2,x0,3\nciclo: lw x3,0(x1)\nadd x4,x4,x3\naddi x1,x1,4\naddi x2,x2,-1\nbne x2,x0,ciclo\nsw x4,12(x0)',
    data: '0: 4\n4: -2\n8: 7',
  },
  datapath: {
    title: 'Carica, somma e scrivi',
    source: 'addi x5,x0,100\naddi x6,x0,4\nlw x7,4(x5)\nadd x8,x7,x6\nsw x8,8(x5)',
    data: '104: 9',
  },
  salto: {
    title: 'Un confronto tra registri',
    source: 'addi x4,x0,7\naddi x6,x4,-2\nbeq x6,x4,meta\naddi x7,x0,1\nmeta: add x8,x4,x6',
    data: '',
  },
};
export function defaultCpu(preset?: string): CpuProject {
  const example = preset && Object.hasOwn(examples, preset) ? examples[preset] : examples.accumulo;
  return { source: example.source, data: example.data, steps: 0 };
}
export function isCpuDraft(input: unknown): input is CpuProject {
  if (!input || typeof input !== 'object') return false;
  const p = input as Partial<CpuProject>;
  return (
    typeof p.source === 'string' &&
    p.source.length <= 8192 &&
    typeof p.data === 'string' &&
    p.data.length <= 4096 &&
    typeof p.steps === 'number' &&
    Number.isInteger(p.steps) &&
    p.steps >= 0 &&
    p.steps <= stepLimit
  );
}
function integer(token: string): number {
  if (!/^[+-]?(?:0x[0-9a-f]+|\d+)$/i.test(token)) throw Error('Numero intero non valido: ' + token);
  const value = (token.startsWith('-') ? -1 : 1) * Number(token.replace(/^[+-]/, ''));
  if (!Number.isSafeInteger(value)) throw Error('Intero fuori scala.');
  return value;
}
function reg(token: string) {
  const normalized = token.toLowerCase();
  if (!/^x(?:[0-9]|[12][0-9]|3[01])$/.test(normalized)) throw Error('Registro atteso tra x0 e x31: ' + token);
  return Number(normalized.slice(1));
}
function immediate(token: string) {
  const value = integer(token);
  if (value < -2048 || value > 2047) throw Error('L’immediato a 12 bit deve essere tra −2048 e 2047.');
  return value;
}
function encode(i: Instruction) {
  const { rd, rs1, rs2, imm, op } = i;
  if (i.format === 'R')
    return (
      ((op === 'sub' ? 0x40000000 : 0) |
        (rs2 << 20) |
        (rs1 << 15) |
        (rFunctions[op as keyof typeof rFunctions] << 12) |
        (rd << 7) |
        0x33) >>>
      0
    );
  if (i.format === 'I')
    return (
      (((imm & 4095) << 20) |
        (rs1 << 15) |
        ((op === 'lw' ? 2 : 0) << 12) |
        (rd << 7) |
        (op === 'lw' ? 3 : 0x13)) >>>
      0
    );
  if (i.format === 'S')
    return (
      ((((imm >> 5) & 127) << 25) | (rs2 << 20) | (rs1 << 15) | (2 << 12) | ((imm & 31) << 7) | 0x23) >>> 0
    );
  return (
    ((((imm >> 12) & 1) << 31) |
      (((imm >> 5) & 63) << 25) |
      (rs2 << 20) |
      (rs1 << 15) |
      (branches[op as keyof typeof branches] << 12) |
      (((imm >> 1) & 15) << 8) |
      (((imm >> 11) & 1) << 7) |
      0x63) >>>
    0
  );
}
export function assemble(source: string): Instruction[] {
  if (source.length > 8192) throw Error('Il programma supera 8192 caratteri.');
  const labels = new Map<string, number>();
  const lines: { text: string; line: number }[] = [];
  for (const [index, row] of source.split(/\r?\n/).entries()) {
    let text = row.split('#')[0].trim();
    const label = text.match(/^([A-Za-z_]\w*):/);
    if (label) {
      if (labels.has(label[1])) throw Error('Riga ' + (index + 1) + ': etichetta duplicata ' + label[1]);
      labels.set(label[1], basePC + 4 * lines.length);
      text = text.slice(label[0].length).trim();
    }
    if (text) lines.push({ text, line: index + 1 });
  }
  if (!lines.length || lines.length > 128) throw Error('Inserisci da 1 a 128 istruzioni.');
  return lines.map(({ text, line }, index) => {
    try {
      const parts = /^([a-z]+)\s+(.+)$/i.exec(text);
      if (!parts) throw Error('Inserisci una istruzione con i suoi operandi.');
      const op = parts[1].toLowerCase() as Op;
      const args = parts[2].split(',').map((arg) => arg.trim());
      const i: Instruction = { op, text, line, rd: 0, rs1: 0, rs2: 0, imm: 0, word: 0, format: 'I' };
      if (op === 'lw' || op === 'sw') {
        const address = args[1]?.match(/^([^()\s]*)\s*\(\s*(x\d+)\s*\)$/i);
        if (!address || args.length !== 2)
          throw Error('Usa registro, scostamento(base), ad esempio x3,4(x1).');
        i.rs1 = reg(address[2]);
        i.imm = address[1] ? immediate(address[1]) : 0;
        if (op === 'lw') i.rd = reg(args[0]);
        else {
          i.format = 'S';
          i.rs2 = reg(args[0]);
        }
      } else if (Object.hasOwn(rFunctions, op) || Object.hasOwn(branches, op) || op === 'addi') {
        if (args.length !== 3) throw Error('Servono tre operandi separati da virgole.');
        if (Object.hasOwn(branches, op)) {
          i.format = 'B';
          i.rs1 = reg(args[0]);
          i.rs2 = reg(args[1]);
          const target = labels.get(args[2]);
          if (target === undefined) throw Error('Etichetta sconosciuta: ' + args[2]);
          i.imm = target - (basePC + 4 * index);
        } else {
          i.rd = reg(args[0]);
          i.rs1 = reg(args[1]);
          if (op === 'addi') i.imm = immediate(args[2]);
          else {
            i.format = 'R';
            i.rs2 = reg(args[2]);
          }
        }
      } else throw Error('Istruzione non supportata: ' + op);
      i.word = encode(i);
      return i;
    } catch (e) {
      throw Error('Riga ' + line + ': ' + (e as Error).message);
    }
  });
}
function checkAddress(a: number) {
  if (a < 0 || a > memoryBytes - 4 || a % 4 !== 0)
    throw Error('Indirizzo ' + a + ' non valido: usa multipli di 4 fra 0 e 252.');
}
export function readMemory(data: string): number[] {
  const memory = Array<number>(memoryBytes / 4).fill(0);
  const used = new Set<number>();
  for (const [line, row] of data.split(/\r?\n/).entries()) {
    if (!row.trim()) continue;
    try {
      const parts = row.split(':');
      if (parts.length !== 2) throw Error('Usa indirizzo: valore.');
      const [address, value] = parts.map((part) => integer(part.trim()));
      checkAddress(address);
      if (used.has(address)) throw Error('Indirizzo inizializzato più volte.');
      if (value < -2147483648 || value > 4294967295)
        throw Error('Il valore non entra in una parola a 32 bit.');
      memory[address / 4] = value | 0;
      used.add(address);
    } catch (e) {
      throw Error('Dati, riga ' + (line + 1) + ': ' + (e as Error).message);
    }
  }
  return memory;
}
export function simulate(program: Instruction[], initial: number[], steps: number) {
  let pc = basePC;
  const registers = Array<number>(32).fill(0),
    memory = initial.slice(),
    trace: Trace[] = [];
  let error = '';
  for (let step = 0; step < Math.min(steps, stepLimit); step++) {
    const i = program[(pc - basePC) / 4];
    if (!i) break;
    const a = registers[i.rs1],
      b = registers[i.rs2];
    let value = 0,
      next = pc + 4;
    const event: Trace = { pc, next, text: i.text, line: i.line, effect: '' };
    try {
      switch (i.op) {
        case 'add':
          value = a + b;
          break;
        case 'sub':
          value = a - b;
          break;
        case 'addi':
          value = a + i.imm;
          break;
        case 'and':
          value = a & b;
          break;
        case 'or':
          value = a | b;
          break;
        case 'xor':
          value = a ^ b;
          break;
        case 'lw':
        case 'sw': {
          const addr = (a + i.imm) >>> 0;
          checkAddress(addr);
          event.address = addr;
          if (i.op === 'sw') {
            memory[addr / 4] = b;
            event.effect = 'M[' + addr + '] ← ' + b;
          } else {
            value = memory[addr / 4];
            event.effect = 'M[' + addr + '] = ' + value + ' → ';
          }
          break;
        }
        case 'beq':
        case 'bne':
        case 'blt': {
          const take = i.op === 'beq' ? a === b : i.op === 'bne' ? a !== b : a < b;
          next = pc + (take ? i.imm : 4);
          event.effect = 'Confronto ' + a + ' e ' + b + ' · salto ' + (take ? 'preso' : 'non preso');
          break;
        }
      }
      if (i.format === 'R' || i.format === 'I') {
        if (i.rd === 0) event.effect += 'x0 conserva il valore 0';
        else {
          registers[i.rd] = value | 0;
          event.register = i.rd;
          event.effect += 'x' + i.rd + ' ← ' + registers[i.rd];
        }
      }
      event.next = next;
      trace.push(event);
      pc = next;
    } catch (e) {
      error = 'Riga ' + i.line + ': ' + (e as Error).message;
      break;
    }
  }
  const done = pc === basePC + program.length * 4;
  return { registers, memory, trace, pc, done, error };
}
