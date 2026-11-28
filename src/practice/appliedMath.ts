import type { Family, Problem } from './types';

export const tex = String.raw;

const italian = new Intl.NumberFormat('it-IT', { maximumSignificantDigits: 8, useGrouping: false });
export const decimal = (value: number) => italian.format(value).replace(',', '{,}');

export function fraction(numerator: number, denominator: number) {
  let p = Math.abs(numerator), q = denominator;
  while (q) [p, q] = [q, p % q];
  const a = numerator / p, b = denominator / p;
  return b === 1 ? String(a) : tex`${a < 0 ? '-' : ''}\frac{${Math.abs(a)}}{${b}}`;
}

export function numeric(prompt: string, value: number | string, retry: string, tolerance?: number): Problem['answer'] {
  return { prompt, value: String(value), retry, ...(tolerance === undefined ? {} : { tolerance }) };
}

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
