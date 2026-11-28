export type Matrix = number[][]

export function readMatrix(source: string): Matrix {
  const decimal = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/iu
  const normalized = source.replace(/−/gu, '-')
  const rows = normalized.trim().split(/[\n;]+/).filter(row => row.trim()).map(
    row => row.trim().split(/[\s,]+/).map(value => decimal.test(value) ? Number(value) : NaN),
  )
  const columns = rows[0]?.length ?? 0
  if (!source.trim() || !columns || rows.some(row => row.length !== columns || row.some(value => !Number.isFinite(value)))) {
    throw new Error('Inserisci una matrice rettangolare di numeri finiti, con una riga per linea.')
  }
  if (rows.length > 30 || columns > 30) throw new Error('La matrice può avere al massimo 30 righe e 30 colonne.')
  return rows
}

const transpose = (matrix: Matrix) => matrix[0].map((_, col) => matrix.map(row => row[col]))
const identity = (size: number) => Array.from({ length: size }, (_, i) => Array.from({ length: size }, (_, j) => Number(i === j)))
const maxAbs = (matrix: Matrix) => Math.max(...matrix.flat().map(Math.abs))
const numericTolerance = (matrix: Matrix) => maxAbs(matrix) * Math.max(matrix.length, matrix[0].length) * Number.EPSILON * 8
const norm = (matrix: Matrix) => Math.hypot(...matrix.flat())
const dot = (left: number[], right: number[]) => left.reduce((sum, value, index) => sum + value * right[index], 0)

function multiply(left: Matrix, right: Matrix): Matrix {
  const columns = transpose(right)
  return left.map(row => columns.map(column => dot(row, column)))
}

function differenceNorm(actual: Matrix, expected: Matrix): number {
  return norm(actual.map((row, i) => row.map((value, j) => value - expected[i][j])))
}

export function solveSystem(matrix: Matrix, values: number[]) {
  const columns = matrix[0].length
  if (values.length !== matrix.length) throw new Error('Il vettore b deve contenere un valore per ogni riga di A.')
  const work = matrix.map((row, index) => [...row, values[index]])
  const threshold = numericTolerance(matrix)
  const rhsThreshold = Math.max(...values.map(Math.abs)) * Math.max(matrix.length, columns) * Number.EPSILON * 8
  const pivots: number[] = []
  for (let j = 0; j < columns && pivots.length < work.length; j++) {
    const i = pivots.length
    let pivot = i
    for (let candidate = i + 1; candidate < work.length; candidate++) {
      if (Math.abs(work[candidate][j]) > Math.abs(work[pivot][j])) pivot = candidate
    }
    if (Math.abs(work[pivot][j]) <= threshold) continue
    ;[work[i], work[pivot]] = [work[pivot], work[i]]
    const divisor = work[i][j]
    work[i] = work[i].map(value => value / divisor)
    for (let k = 0; k < work.length; k++) {
      if (k === i) continue
      const factor = work[k][j]
      if (factor === 0) continue
      work[k] = work[k].map((value, col) => value - factor * work[i][col])
    }
    pivots.push(j)
  }
  const rank = pivots.length
  const incompatible = work.slice(rank).some(row => Math.abs(row[columns]) > rhsThreshold)
  if (incompatible) return { kind: 'incompatible' as const, rank, augmentedRank: rank + 1, reduced: work }
  const solution = Array<number>(columns).fill(0)
  pivots.forEach((column, index) => {
    const value = work[index][columns]
    solution[column] = value === 0 ? 0 : value
  })
  const freeColumns = solution.map((_, index) => index).filter(index => !pivots.includes(index))
  const kernel = freeColumns.map(freeColumn => {
    const vector = Array<number>(columns).fill(0)
    vector[freeColumn] = 1
    pivots.forEach((column, index) => { vector[column] = -work[index][freeColumn] })
    return vector
  })
  const residual = Math.hypot(...matrix.map((row, index) => dot(row, solution) - values[index]))
  return { kind: rank === columns ? 'unique' as const : 'infinite' as const, rank, augmentedRank: rank, solution, kernel, freeColumns, residual, reduced: work }
}

export function lu(matrix: Matrix) {
  const size = matrix.length
  if (matrix[0].length !== size) throw new Error('La fattorizzazione LU richiede una matrice quadrata.')
  const lower = identity(size)
  const upper = matrix.map(row => [...row])
  const permutation = identity(size)
  const tolerance = numericTolerance(matrix)
  let sign = 1
  let singular = false
  for (let i = 0; i < size; i++) {
    let pivot = i
    for (let k = i + 1; k < size; k++) {
      if (Math.abs(upper[k][i]) > Math.abs(upper[pivot][i])) pivot = k
    }
    if (Math.abs(upper[pivot][i]) <= tolerance) singular = true
    if (upper[pivot][i] === 0) continue
    if (pivot !== i) {
      ;[upper[i], upper[pivot]] = [upper[pivot], upper[i]]
      ;[permutation[i], permutation[pivot]] = [permutation[pivot], permutation[i]]
      for (let k = 0; k < i; k++) {
        ;[lower[i][k], lower[pivot][k]] = [lower[pivot][k], lower[i][k]]
      }
      sign *= -1
    }
    for (let k = i + 1; k < size; k++) {
      const factor = upper[k][i] / upper[i][i]
      lower[k][i] = factor
      upper[k][i] = 0
      for (let j = i + 1; j < size; j++) upper[k][j] -= factor * upper[i][j]
    }
  }
  const determinant = upper.reduce((product, row, i) => product * row[i], sign)
  return {
    lower, upper, permutation, determinant, singular,
    residual: differenceNorm(multiply(permutation, matrix), multiply(lower, upper)),
  }
}

export function qr(matrix: Matrix) {
  const orthogonal = identity(matrix.length)
  const upper = matrix.map(row => [...row])
  for (let i = 0; i < Math.min(matrix.length, matrix[0].length); i++) {
    const vector = upper.slice(i).map(row => row[i])
    const length = Math.hypot(...vector)
    if (length === 0) continue
    const sign = vector[0] < 0 ? -1 : 1
    for (let k = 0; k < vector.length; k++) vector[k] /= length
    vector[0] += sign
    const scale = 2 / dot(vector, vector)
    for (let j = i; j < upper[0].length; j++) {
      const projection = vector.reduce((sum, value, k) => sum + value * upper[i + k][j], 0) * scale
      vector.forEach((value, k) => { upper[i + k][j] -= projection * value })
    }
    for (const row of orthogonal) {
      const projection = vector.reduce((sum, value, k) => sum + value * row[i + k], 0) * scale
      vector.forEach((value, k) => { row[i + k] -= projection * value })
    }
  }
  return {
    orthogonal, upper,
    residual: differenceNorm(matrix, multiply(orthogonal, upper)),
    orthogonality: differenceNorm(multiply(transpose(orthogonal), orthogonal), identity(orthogonal.length)),
  }
}

export function svd(matrix: Matrix) {
  const rows = matrix.length
  const cols = matrix[0].length
  if (rows < cols) {
    const result = svdTall(transpose(matrix))
    return { ...result, left: result.right, right: result.left }
  }
  return svdTall(matrix)
}

function svdTall(matrix: Matrix) {
  const scale = maxAbs(matrix) || 1
  const columns = transpose(matrix).map(column => column.map(value => value / scale))
  const rightColumns = identity(columns.length)
  const relativeTolerance = 8 * Number.EPSILON * matrix.length
  let converged = false
  let sweep = 0
  for (; sweep < 80; sweep++) {
    converged = true
    for (let i = 0; i < columns.length; i++) {
      for (let j = i + 1; j < columns.length; j++) {
        const a = dot(columns[i], columns[i])
        const b = dot(columns[j], columns[j])
        const c = dot(columns[i], columns[j])
        if (Math.abs(c) <= relativeTolerance * Math.sqrt(a) * Math.sqrt(b)) continue
        converged = false
        const tau = (b - a) / (2 * c)
        const t = (tau < 0 ? -1 : 1) / (Math.abs(tau) + Math.hypot(1, tau))
        const cosine = 1 / Math.hypot(1, t)
        const sine = t * cosine
        for (const vectors of [columns, rightColumns]) {
          const first = vectors[i]
          const second = vectors[j]
          vectors[i] = first.map((value, k) => cosine * value - sine * second[k])
          vectors[j] = first.map((value, k) => sine * value + cosine * second[k])
        }
      }
    }
    if (converged) break
  }
  const ordered = columns.map((column, index) => ({ column, index, length: Math.hypot(...column) }))
    .sort((first, second) => second.length - first.length)
  const threshold = ordered[0].length * relativeTolerance
  const rank = ordered.filter(entry => entry.length > threshold).length
  const leftColumns: Matrix = []
  for (const { column, length } of ordered) {
    if (length > threshold) {
      leftColumns.push(column.map(value => value / length))
      continue
    }
    // Complete a rank-deficient orthonormal basis without dividing by a singular value.
    let complement: number[] = []
    let greatestLength = 0
    for (let k = 0; k < matrix.length; k++) {
      let candidate = Array.from({ length: matrix.length }, (_, index) => Number(index === k))
      for (const previous of leftColumns) {
        const projection = dot(candidate, previous)
        candidate = candidate.map((value, index) => value - projection * previous[index])
      }
      const candidateLength = Math.hypot(...candidate)
      if (candidateLength > greatestLength) {
        greatestLength = candidateLength
        complement = candidate
      }
    }
    leftColumns.push(complement.map(value => value / greatestLength))
  }
  const values = ordered.map(({ length }) => length > threshold ? length * scale : 0)
  const left = transpose(leftColumns)
  const right = transpose(ordered.map(({ index }) => rightColumns[index]))
  const reconstruction = multiply(left.map(row => row.map((value, i) => value * values[i])), transpose(right))
  return {
    left, right, values, rank, converged, sweeps: Math.min(sweep + 1, 80),
    condition: rank === values.length ? values[0] / values[values.length - 1] : null,
    residual: differenceNorm(matrix, reconstruction),
  }
}
