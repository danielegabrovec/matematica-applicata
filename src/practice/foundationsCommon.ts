import type { Family, Problem } from './types';

export const t = String.raw;

export function family(
  chapter: string,
  id: string,
  title: string,
  level: Family['level'],
  theory: string,
  build: Family['build'],
): Family {
  return { chapter, id, title, level, theory, build };
}

export function task(
  statement: string,
  hint: string,
  solution: string,
  verification: string,
  extra?: Pick<Problem, 'answer' | 'plot'>,
): Problem {
  return { statement, hint, solution, verification, ...extra };
}

export function pair(i: number): [number, number] {
  return [2 + i % 8, 2 + Math.floor(i / 8)];
}

function gcd(a: number, b: number): number {
  let left = Math.abs(a);
  let right = Math.abs(b);
  while (right !== 0) [left, right] = [right, left % right];
  return left;
}

export function fraction(numerator: number, denominator: number): string {
  const divisor = gcd(numerator, denominator);
  const sign = Math.sign(denominator);
  const n = (numerator * sign) / divisor;
  const d = Math.abs(denominator) / divisor;
  if (d === 1) return String(n);
  return t`${n < 0 ? '-' : ''}\frac{${Math.abs(n)}}{${d}}`;
}

export function decimal(x: number, digits = 3): string {
  return x.toLocaleString('it-IT', { maximumFractionDigits: digits, useGrouping: false });
}

export function numeric(value: number | string, retry: string, prompt = 'Inserisci il risultato numerico.', tolerance?: number): Pick<Problem, 'answer'> {
  return { answer: { prompt, value: String(value), retry, ...(tolerance === undefined ? {} : { tolerance }) } };
}

export function signed(value: number): string {
  return value < 0 ? ' - ' + Math.abs(value) : ' + ' + value;
}

export function polynomial(terms: [number, string][]): string {
  const active = terms.filter(([coefficient]) => coefficient !== 0);
  if (active.length === 0) return '0';
  return active.map(([coefficient, symbol], index) => {
    const magnitude = Math.abs(coefficient);
    const sign = index === 0 ? (coefficient < 0 ? '-' : '') : (coefficient < 0 ? ' - ' : ' + ');
    return sign + (magnitude === 1 && symbol ? '' : magnitude) + symbol;
  }).join('');
}

export function scan(lower: number, upper: number, compute: (x: number) => number, steps = 40): [number, number][] {
  return Array.from({ length: steps + 1 }, (_, i) => {
    const x = lower + (upper - lower) * i / steps;
    return [x, compute(x)];
  });
}
