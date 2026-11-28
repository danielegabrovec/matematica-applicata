type Separator = ',' | ';' | '\t'
const MAX_LENGTH = 2_000_000

function readRows(source: string, separator: Separator, headerOnly = false): string[][] {
  const rows: string[][] = []
  let row: string[] = []
  let value = ''
  let quoted = false
  let quoteClosed = false
  let explicitCell = false
  const appendCell = () => {
    row.push(value.trim())
    value = ''
    quoteClosed = false
  }
  const appendRow = () => {
    appendCell()
    if (row.length > 1 || row[0] !== '' || explicitCell) rows.push(row)
    row = []
    explicitCell = false
  }
  for (let i = 0; i < source.length; i++) {
    const char = source[i]
    if (quoted) {
      if (char === '"' && source[i + 1] === '"') {
        value += '"'
        i++
      } else if (char === '"') {
        quoted = false
        quoteClosed = true
      } else value += char
    } else if (char === separator) appendCell()
    else if (char === '\r' || char === '\n') {
      appendRow()
      if (headerOnly && rows.length) return rows
      if (char === '\r' && source[i + 1] === '\n') i++
    } else if (quoteClosed) {
      if (!/\s/u.test(char)) throw new Error('Carattere inatteso dopo un campo CSV tra virgolette.')
    } else if (char === '"') {
      if (value.trim()) throw new Error('Virgolette non valide in un campo CSV.')
      quoted = true
      explicitCell = true
      value = ''
    } else value += char
  }
  if (quoted) throw new Error('Un campo CSV contiene virgolette di apertura senza chiusura.')
  appendRow()
  return rows
}

export function readTable(source: string) {
  if (source.length > MAX_LENGTH) throw new Error('Il CSV può contenere al massimo due milioni di caratteri.')
  const text = source.replace(/^\uFEFF/u, '')
  const separators: Separator[] = [',', ';', '\t']
  const candidates = separators.flatMap(separator => {
    try {
      const [header] = readRows(text, separator, true)
      return header ? [{ separator, width: header.length }] : []
    } catch {
      return []
    }
  })
  if (!candidates.length) throw new Error('Inserisci le intestazioni CSV. Controlla anche le virgolette.')
  const structured = candidates.some(candidate => candidate.width > 1)
  const errors: string[] = []
  let result: { headers: string[]; rows: string[][]; separator: Separator } | undefined
  for (const { separator, width } of candidates) {
    if (structured && width === 1) continue
    let parsed
    try {
      const [headers, ...rows] = readRows(text, separator)
      if (!rows.length) throw new Error('Aggiungi almeno una riga di dati dopo le intestazioni.')
      if (rows.length > 25_000 || width > 100) throw new Error('Usa al massimo 25.000 righe e 100 colonne.')
      const mismatch = rows.findIndex(row => row.length !== width)
      if (mismatch >= 0) throw new Error('La riga dati ' + (mismatch + 1) + ' ha ' + rows[mismatch].length + ' campi. Le intestazioni ne hanno ' + width + '.')
      if (headers.some(header => !header) || new Set(headers).size !== headers.length) {
        throw new Error('Ogni colonna deve avere un’intestazione non vuota e univoca.')
      }
      parsed = { headers, rows, separator }
    } catch (error) {
      errors.push(error instanceof Error ? error.message : String(error))
      continue
    }
    if (result) throw new Error('Le intestazioni usano più separatori possibili. Usa un solo separatore per tutte le colonne.')
    result = parsed
    if (!structured) break
  }
  if (!result) throw new Error(errors[0] ?? 'Controlla il separatore dei campi CSV.')
  return result
}

function readNumericCell(value: string) {
  const canonical = value.replace(',', '.')
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/iu.test(canonical)) return null
  const number = Number(canonical)
  return Number.isFinite(number) ? number : null
}

function quantile(sorted: number[], fraction: number) {
  const index = fraction * (sorted.length - 1)
  const lo = Math.floor(index)
  const hi = Math.ceil(index)
  const weight = index - lo
  return sorted[lo] * (1 - weight) + sorted[hi] * weight
}

function centered(values: number[]) {
  const origin = values[0]
  const offsets = values.map(value => value - origin)
  let maxOffset = 0
  for (const offset of offsets) maxOffset = Math.max(maxOffset, Math.abs(offset))
  if (!Number.isFinite(maxOffset)) throw new Error('La scala dei valori supera la precisione numerica disponibile. Riscalali prima dell’analisi.')
  const scale = maxOffset || 1
  const scaled = offsets.map(value => value / scale)
  const center = scaled.reduce((sum, value) => sum + value, 0) / scaled.length
  return { origin, scale, scaled, center, mean: origin + center * scale, values: scaled.map(value => value - center) }
}

function summary(numbers: number[]) {
  const sorted = [...numbers].sort((first, second) => first - second)
  const { mean, values, scale } = centered(numbers)
  const sumSquares = values.reduce((sum, value) => sum + value * value, 0)
  const deviation = numbers.length > 1 ? Math.sqrt(sumSquares / (numbers.length - 1)) * scale : null
  const variance = deviation === null ? null : deviation ** 2
  if (!Number.isFinite(mean) || (variance !== null && !Number.isFinite(variance))) {
    throw new Error('La scala dei valori supera la precisione numerica disponibile. Riscalali prima dell’analisi.')
  }
  return {
    n: numbers.length, mean, variance, deviation,
    min: sorted[0], max: sorted[sorted.length - 1],
    q1: quantile(sorted, 0.25), median: quantile(sorted, 0.5), q3: quantile(sorted, 0.75),
  }
}

type DataSummary = ReturnType<typeof summary>
export type HistogramBin = { lower: number; upper: number; count: number }

function histogram(numbers: number[], summary: DataSummary): HistogramBin[] {
  const { min, max, n } = summary
  if (min === max) return [{ lower: min, upper: max, count: n }]
  const count = Math.min(16, Math.ceil(1 + Math.log2(n)))
  const bins: HistogramBin[] = []
  let lower = min
  for (let i = 1; i <= count; i++) {
    const upper = i === count ? max : min + (max - min) * (i / count)
    if (upper <= lower) continue
    bins.push({ lower, upper, count: 0 })
    lower = upper
  }
  for (const value of numbers) {
    const target = bins.find(bin => value < bin.upper) ?? bins[bins.length - 1]
    target.count++
  }
  return bins
}

type DataPair = { x: number; y: number; row: number }

function fitRegression(pairs: DataPair[]) {
  const x = centered(pairs.map(pair => pair.x))
  const y = centered(pairs.map(pair => pair.y))
  let ssx = 0
  let ssy = 0
  let cross = 0
  for (let i = 0; i < pairs.length; i++) {
    const dx = x.values[i]
    const dy = y.values[i]
    ssx += dx * dx
    ssy += dy * dy
    cross += dx * dy
  }
  if (ssx === 0) return null
  const normalizedSlope = cross / ssx
  const slope = (normalizedSlope * y.scale) / x.scale
  const intercept = y.mean - slope * x.mean
  let squaredErrors = 0
  const series = pairs.map((pair, i) => {
    const prediction = y.center + normalizedSlope * x.values[i]
    const error = y.scaled[i] - prediction
    squaredErrors += error * error
    return { ...pair, predicted: y.origin + prediction * y.scale, residual: error * y.scale }
  })
  const rmse = Math.sqrt(squaredErrors / pairs.length) * y.scale
  if (![slope, intercept, rmse].every(Number.isFinite) ||
      series.some(point => !Number.isFinite(point.predicted) || !Number.isFinite(point.residual))) {
    throw new Error('Riscala i dati prima di calcolare la regressione.')
  }
  const correlation = ssy > 0 ? Math.max(-1, Math.min(1, cross / Math.sqrt(ssx) / Math.sqrt(ssy))) : null
  return { slope, intercept, correlation, rSquared: correlation === null ? null : correlation ** 2, rmse, series }
}

function readColumn(rows: string[][], index: number) {
  const values = index < 0 ? [] : rows.map(row => readNumericCell(row[index]))
  const finite = values.filter((value): value is number => value !== null)
  const missing = index < 0 ? 0 : rows.filter(row => row[index] === '').length
  const invalid = values.length - finite.length - missing
  const statistics = finite.length ? summary(finite) : null
  return { values, missing, invalid, statistics, bins: statistics ? histogram(finite, statistics) : [] }
}

export function analyzeData(source: string, xName: string, yName?: string) {
  const { rows, headers, separator } = readTable(source)
  const xIndex = xName ? headers.indexOf(xName) : 0
  const yIndex = yName ? headers.indexOf(yName) : -1
  if (xIndex < 0 || (yName && yIndex < 0)) throw new Error('Le colonne selezionate non esistono nel CSV.')
  const x = readColumn(rows, xIndex)
  const y = readColumn(rows, yIndex)
  const pairs = x.values.flatMap((value, index) => {
    const other = y.values[index]
    return value !== null && typeof other === 'number' ? [{ x: value, y: other, row: index + 1 }] : []
  })
  const regression = pairs.length > 1 ? fitRegression(pairs) : null
  return {
    count: rows.length, separator, headers,
    xName: headers[xIndex], x: x.statistics, invalidX: x.missing + x.invalid,
    yName: yName ?? '', y: y.statistics, invalidY: y.missing + y.invalid,
    missingX: x.missing, nonNumericX: x.invalid, missingY: y.missing, nonNumericY: y.invalid,
    binsX: x.bins, binsY: y.bins, paired: pairs.length, pairs, regression,
  }
}

function randomGenerator(seed: number) {
  let state = seed >>> 0
  return () => {
    state = (state + 0x6D2B79F5) | 0
    let mixed = Math.imul(state ^ state >>> 15, state | 1)
    mixed = (mixed + Math.imul(mixed ^ mixed >>> 7, mixed | 61)) ^ mixed
    return ((mixed ^ mixed >>> 14) >>> 0) / 4_294_967_296
  }
}

export type Simulation = 'pi' | 'coin' | 'dice'

export function simulate(kind: Simulation, count: number, seed: number) {
  if (!Number.isInteger(count) || count < 10 || count > 500_000) throw new Error('Scegli un numero intero di prove tra 10 e 500.000.')
  if (!Number.isInteger(seed) || seed < 0 || seed > 4_294_967_295) throw new Error('Scegli un seme intero tra 0 e 4.294.967.295.')
  const random = randomGenerator(seed)
  let mean = 0
  let squares = 0
  const outcomes = Array<number>(kind === 'dice' ? 6 : 2).fill(0)
  const checkpoints: { trials: number; estimate: number }[] = []
  for (let i = 1; i <= count; i++) {
    let outcome: number
    if (kind === 'pi') outcome = Number(random() ** 2 + random() ** 2 <= 1)
    else if (kind === 'coin') outcome = Number(random() < 0.5)
    else outcome = Math.floor(random() * 6)
    outcomes[outcome]++
    const value = kind === 'pi' ? outcome * 4 : kind === 'dice' ? outcome + 1 : outcome
    const delta = value - mean
    mean += delta / i
    squares += delta * (value - mean)
    if (i === count || i % Math.ceil(count / 100) === 0) checkpoints.push({ trials: i, estimate: mean })
  }
  const standardError = Math.sqrt(squares / (count - 1) / count)
  const critical = 1.959963984540054
  let interval = [mean - critical * standardError, mean + critical * standardError]
  if (kind !== 'dice') {
    const p = outcomes[1] / count
    const denominator = 1 + critical ** 2 / count
    const midpoint = (p + critical ** 2 / (2 * count)) / denominator
    const radius = critical * Math.sqrt(p * (1 - p) / count + critical ** 2 / (4 * count ** 2)) / denominator
    const scale = kind === 'pi' ? 4 : 1
    interval = [Math.max(0, midpoint - radius) * scale, Math.min(1, midpoint + radius) * scale]
  }
  return {
    mean, count, seed, standardError, interval, intervalType: kind === 'dice' ? 'normale asintotico' : 'Wilson',
    reference: kind === 'pi' ? Math.PI : kind === 'dice' ? 3.5 : 0.5, outcomes, checkpoints,
  }
}
