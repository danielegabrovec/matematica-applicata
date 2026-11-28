export const CALCULATOR_ENGINE_VERSION = '1'

const numberFormat = new Intl.NumberFormat('it-IT', { maximumSignificantDigits: 9 })

export function displayNumber(value: number) {
  if (!Number.isFinite(value)) return '—'
  if (value === 0) return '0'
  const absolute = Math.abs(value)
  if (absolute >= 1e9 || absolute < 1e-5) return value.toExponential(7).replace('.', ',')
  return numberFormat.format(value)
}
