type Separator = ',' | ';' | '\t'
const MAX_LENGTH = 2_000_000

function readRows(source: string, separator: Separator): string[][] {
  const rows: string[][] = []
  let row: string[] = []
  let value = ''
  let quoted = false
  let quoteClosed = false
  const appendCell = () => {
    row.push(value.trim())
    value = ''
    quoteClosed = false
  }
  const appendRow = () => {
    appendCell()
    if (row.length > 1 || row[0] !== '') rows.push(row)
    row = []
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
      if (char === '\r' && source[i + 1] === '\n') i++
    } else if (quoteClosed) {
      if (!/\s/u.test(char)) throw new Error('Carattere inatteso dopo un campo CSV tra virgolette.')
    } else if (char === '"') {
      if (value.trim()) throw new Error('Virgolette non valide in un campo CSV.')
      quoted = true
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
  const tables = separators.flatMap(separator => {
    try {
      return [{ separator, rows: readRows(text, separator) }]
    } catch {
      return []
    }
  }).filter(table => table.rows.length >= 2 && table.rows.every(row => row.length === table.rows[0].length))
    .sort((first, second) => second.rows[0].length - first.rows[0].length)
  if (tables.length === 0) throw new Error('Servono intestazioni e almeno una riga CSV con lo stesso numero di campi.')
  const [{ rows: [headers, ...rows], separator }] = tables
  if (rows.length > 25_000 || headers.length > 100) throw new Error('Usa al massimo 25.000 righe e 100 colonne.')
  if (headers.some(header => !header) || new Set(headers).size !== headers.length) {
    throw new Error('Ogni colonna deve avere un’intestazione non vuota e univoca.')
  }
  return { headers, rows, separator }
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
  return sorted[lo] + (index - lo) * (sorted[hi] - sorted[lo])
}

function summary(numbers: number[]) {
  const sorted = [...numbers].sort((first, second) => first - second)
  let mean = 0
  let sumSquares = 0
  for (let i = 0; i < numbers.length; i++) {
    const delta = numbers[i] - mean
    mean += delta / (i + 1)
    sumSquares += delta * (numbers[i] - mean)
  }
  const variance = numbers.length > 1 ? Math.max(0, sumSquares / (numbers.length - 1)) : null
  if (!Number.isFinite(mean) || (variance !== null && !Number.isFinite(variance))) {
    throw new Error('La scala dei valori supera la precisione numerica disponibile. Riscalali prima dell’analisi.')
  }
  return {
    n: numbers.length, mean, variance,
    deviation: variance === null ? null : Math.sqrt(variance),
    min: sorted[0], max: sorted[sorted.length - 1],
    q1: quantile(sorted, 0.25), median: quantile(sorted, 0.5), q3: quantile(sorted, 0.75),
  }
}

export function analyzeData(source: string, xName: string, yName?: string) {
  const { rows, headers, separator } = readTable(source)
  const xIndex = xName ? headers.indexOf(xName) : 0
  const yIndex = yName ? headers.indexOf(yName) : -1
  if (xIndex < 0 || (yName && yIndex < 0)) throw new Error('Le colonne selezionate non esistono nel CSV.')
  const x = rows.map(row => readNumericCell(row[xIndex]))
  const validX = x.filter((value): value is number => value !== null)
  if (!validX.length) throw new Error('La colonna selezionata non contiene valori numerici finiti.')
  const y = yIndex < 0 ? [] : rows.map(row => readNumericCell(row[yIndex]))
  const validY = y.filter((value): value is number => value !== null)
  const pairs = x.flatMap((value, index) => {
    const other = y[index]
    return value !== null && typeof other === 'number' ? [{ x: value, y: other, row: index + 1 }] : []
  })
  let regression = null
  if (pairs.length > 1) {
    const xMean = summary(pairs.map(pair => pair.x)).mean
    const yMean = summary(pairs.map(pair => pair.y)).mean
    let ssx = 0
    let ssy = 0
    let cross = 0
    for (const pair of pairs) {
      const dx = pair.x - xMean
      const dy = pair.y - yMean
      ssx += dx * dx
      ssy += dy * dy
      cross += dx * dy
    }
    if (ssx > 0) {
      const slope = cross / ssx
      const intercept = yMean - slope * xMean
      let squaredErrors = 0
      const series = pairs.map(pair => {
        const predicted = yMean + slope * (pair.x - xMean)
        const residual = pair.y - predicted
        squaredErrors += residual * residual
        return { ...pair, predicted, residual }
      })
      const correlation = ssy > 0 ? Math.max(-1, Math.min(1, cross / Math.sqrt(ssx) / Math.sqrt(ssy))) : null
      if (![slope, intercept, squaredErrors].every(Number.isFinite)) throw new Error('Riscala i dati prima di calcolare la regressione.')
      regression = {
        slope, intercept, correlation,
        rSquared: correlation === null ? null : correlation ** 2,
        rmse: Math.sqrt(squaredErrors / pairs.length),
        series,
      }
    }
  }
  return {
    count: rows.length, separator, headers,
    xName: headers[xIndex], x: summary(validX), invalidX: x.length - validX.length,
    yName: yName ?? '', y: validY.length ? summary(validY) : null, invalidY: y.length - validY.length,
    paired: pairs.length, regression,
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
