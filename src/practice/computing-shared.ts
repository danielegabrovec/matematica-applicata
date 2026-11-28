import type { Family } from './types'

export function exerciseFamily(
  id: string,
  chapter: string,
  title: string,
  level: Family['level'],
  theory: string,
  build: Family['build'],
): Family {
  return { id, chapter, title, level, theory, build }
}

export function answer(prompt: string, value: number, retry: string, tolerance?: number) {
  return { prompt, value: String(value), retry, tolerance }
}

export function binomial(n: number, k: number): number {
  let result = 1
  for (let i = 1; i <= k; i += 1) result = (result * (n - i + 1)) / i
  return result
}

export function binary(value: number, width: number): string {
  return value.toString(2).padStart(width, '0')
}

export function tex(text: string): string {
  return '$' + text + '$'
}

export const formatDecimal = (value: number, digits = 3) => value.toLocaleString('it-IT', {
  maximumFractionDigits: digits, useGrouping: false,
})
