const MAX_EVALUATIONS = 100_000

function checkedFunction(evaluate: (x: number) => number) {
  let evaluations = 0
  return {
    value(x: number) {
      if (++evaluations > MAX_EVALUATIONS) throw new Error('Limite di valutazioni raggiunto. Riduci l’intervallo o usa una tolleranza meno restrittiva.')
      const y = evaluate(x)
      if (!Number.isFinite(y)) throw new Error('La funzione non ha un valore reale finito in x = ' + x + '. Controlla il dominio.')
      return y
    },
    get evaluations() { return evaluations },
  }
}

function validateTolerance(tolerance: number) {
  if (!Number.isFinite(tolerance) || tolerance < 1e-14 || tolerance > 0.1) {
    throw new Error('Usa una tolleranza compresa tra 1e-14 e 0,1.')
  }
}

function bisect(
  evaluate: (x: number) => number,
  start: number,
  end: number,
  startValue: number,
  endValue: number,
  tolerance: number,
) {
  let left = start
  let right = end
  let leftValue = startValue
  let bestX = Math.abs(startValue) < Math.abs(endValue) ? start : end
  let bestValue = bestX === start ? startValue : endValue
  let iteration = 0
  while (iteration < 140 && right - left > tolerance * Math.max(1, Math.abs(bestX))) {
    const mid = left + (right - left) / 2
    if (mid === left || mid === right) break
    let value: number
    try {
      value = evaluate(mid)
    } catch {
      return { candidate: null, iteration }
    }
    iteration++
    if (Math.abs(value) < Math.abs(bestValue)) {
      bestX = mid
      bestValue = value
    }
    if (value === 0) return { candidate: { x: mid, value, width: 0 }, iteration }
    if (Math.sign(value) === Math.sign(leftValue)) {
      left = mid
      leftValue = value
    } else {
      right = mid
    }
  }
  // A pole can change sign without making |f(x)| smaller anywhere near the bracket.
  const reference = Math.min(Math.abs(startValue), Math.abs(endValue))
  const residualLimit = Math.max(tolerance, reference * 0.01)
  const candidate = Math.abs(bestValue) <= residualLimit && Math.abs(bestValue) < reference
    ? { x: bestX, value: bestValue, width: right - left }
    : null
  return { candidate, iteration }
}

export function findZeros(evaluate: (x: number) => number, start: number, end: number, tolerance: number) {
  validateTolerance(tolerance)
  if (!(start < end) || !Number.isFinite(end - start)) throw new Error('Inserisci un intervallo finito con a < b.')
  const fn = checkedFunction(evaluate)
  const brackets = 256
  const roots: { x: number; value: number; width: number }[] = []
  let previous: { x: number; value: number } | null = null
  let gaps = 0
  let rejected = 0
  let iterations = 0
  for (let i = 0; i <= brackets; i++) {
    const x = start + (end - start) * (i / brackets)
    let value: number
    try {
      value = fn.value(x)
    } catch {
      previous = null
      gaps++
      continue
    }
    if (value === 0) roots.push({ x, value, width: 0 })
    if (previous && value !== 0 && previous.value !== 0 && Math.sign(value) !== Math.sign(previous.value)) {
      const result = bisect(fn.value, previous.x, x, previous.value, value, tolerance)
      iterations += result.iteration
      if (result.candidate) roots.push(result.candidate)
      else rejected++
    }
    previous = { x, value }
  }
  const identicallySampledZero = roots.length === brackets + 1
  return { roots: identicallySampledZero ? [] : roots, identicallySampledZero, brackets, gaps, rejected, iterations, evaluations: fn.evaluations }
}

export function derivative(evaluate: (x: number) => number, x: number, step?: number) {
  const fn = checkedFunction(evaluate)
  const h = step ?? Math.cbrt(Number.EPSILON) * Math.max(1, Math.abs(x))
  if (!Number.isFinite(h) || h <= 0 || x + h / 2 === x || x - h / 2 === x) {
    throw new Error('Usa un passo positivo e rappresentabile alla scala di x.')
  }
  const coarse = (fn.value(x + h) - fn.value(x - h)) / (2 * h)
  const fine = (fn.value(x + h / 2) - fn.value(x - h / 2)) / h
  const result = fine + (fine - coarse) / 3
  const atPoint = fn.value(x)
  const right = (fn.value(x + h / 2) - atPoint) / (h / 2)
  const left = (atPoint - fn.value(x - h / 2)) / (h / 2)
  const discrepancy = Math.abs(right - left)
  return { value: result, step: h, estimatedError: Math.abs(result - fine), left, right, discrepancy, evaluations: fn.evaluations }
}

function simpson(a: number, b: number, fa: number, fm: number, fb: number) {
  return (b - a) * (fa + 4 * fm + fb) / 6
}

export function integrate(evaluate: (x: number) => number, start: number, end: number, tolerance: number) {
  validateTolerance(tolerance)
  if (!Number.isFinite(end - start)) throw new Error('Inserisci estremi di integrazione finiti.')
  if (start === end) return { value: 0, estimatedError: 0, evaluations: 0, converged: true }
  const fn = checkedFunction(evaluate)
  const sign = end > start ? 1 : -1
  const left = Math.min(start, end)
  const right = Math.max(start, end)
  const segments = 8
  let estimatedError = 0
  let converged = true
  function refine(a: number, b: number, fa: number, fm: number, fb: number, coarse: number, target: number, depth: number): number {
    const mid = a + (b - a) / 2
    const fq1 = fn.value(a + (mid - a) / 2)
    const fq3 = fn.value(mid + (b - mid) / 2)
    const first = simpson(a, mid, fa, fq1, fm)
    const second = simpson(mid, b, fm, fq3, fb)
    const delta = first + second - coarse
    const error = Math.abs(delta) / 15
    if (error <= target || depth === 0) {
      estimatedError += error
      if (error > target) converged = false
      return first + second + delta / 15
    }
    return refine(a, mid, fa, fq1, fm, first, target / 2, depth - 1)
      + refine(mid, b, fm, fq3, fb, second, target / 2, depth - 1)
  }
  let value = 0
  let fa = fn.value(left)
  for (let i = 0; i < segments; i++) {
    const a = left + (right - left) * (i / segments)
    const b = left + (right - left) * ((i + 1) / segments)
    const fm = fn.value(a + (b - a) / 2)
    const fb = fn.value(b)
    value += refine(a, b, fa, fm, fb, simpson(a, b, fa, fm, fb), tolerance / segments, 18)
    fa = fb
  }
  return { value: sign * value, estimatedError, converged, evaluations: fn.evaluations }
}
