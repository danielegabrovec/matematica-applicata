import { compileExpression } from '../../lib/expression'
import { analyzeData, simulate } from './data'
import type { Simulation } from './data'
import { lu, qr, readMatrix, solveSystem, svd } from './matrix'
import type { Matrix } from './matrix'
import { derivative, findZeros, integrate } from './numerical'
import { displayNumber } from './presentation'
import type { CalculatorForm, CalculatorMode } from './project'
import { complexValue, exactValue } from './scalar'
import { convertUnits } from './units'

export type Cell = string | number | null
export type ResultsTable = { title: string; columns: string[]; rows: Cell[][] }
export type Series = { title: string; xLabel: string; yLabel: string; points: [number, number][]; line?: [number, number][] }
export type Result = {
  headline: Cell
  label: string
  method: string
  metrics?: [string, Cell][]
  tables?: ResultsTable[]
  matrices?: [string, Matrix][]
  plot?: Series
  note?: string
  raw?: unknown
}

function scalar(source: string, name: string) {
  try {
    const value = compileExpression(source)()
    if (Number.isFinite(value)) return value
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error)
    throw new Error(name + ' — ' + detail)
  }
  throw new Error(name + ' deve essere un numero reale finito.')
}

function requireFinite(value: number, name: string) {
  if (!Number.isFinite(value)) throw new Error(name + ' supera la scala numerica disponibile. Riscala i dati.')
  return value
}

export function calculate(mode: CalculatorMode, form: CalculatorForm): Result {
  switch (mode) {
    case 'real': return { headline: scalar(form.expression, 'Espressione'), label: 'Risultato reale', method: 'Aritmetica in virgola mobile a 64 bit.' }
    case 'rational': {
      const output = exactValue(form.expression)
      const { numerator, denominator } = output
      return {
        headline: denominator === '1' ? numerator : numerator + ' / ' + denominator,
        label: 'Risultato esatto', method: 'Numeratore e denominatore interi, ridotti con il massimo comune divisore.',
        metrics: [['Approssimazione decimale', output.approximate]], raw: output,
      }
    }
    case 'complex': {
      const output = complexValue(form.expression)
      const imaginary = displayNumber(Math.abs(output.im)) + 'i'
      const headline = output.im === 0 ? displayNumber(output.re) : displayNumber(output.re) + (output.im < 0 ? ' − ' : ' + ') + imaginary
      return {
        headline, label: 'Forma cartesiana', method: 'Aritmetica complessa. Logaritmo, radice e potenze usano il ramo principale.',
        metrics: [['Parte reale', output.re], ['Parte immaginaria', output.im], ['Modulo', requireFinite(output.modulus, 'Il modulo')], ['Argomento (rad)', output.argument]],
        raw: output,
      }
    }
    case 'units': {
      const value = scalar(form.expression, 'Quantità')
      const output = convertUnits(value, form.unitGroup, form.from, form.to)
      return {
        headline: displayNumber(output.converted) + ' ' + output.target,
        label: 'Valore convertito', method: 'Conversione mediante un’unità di riferimento comune: moltiplica e aggiungi l’eventuale offset, poi inverti per l’unità di destinazione.',
        metrics: [['Valore di partenza (' + output.source + ')', value], ['Valore di riferimento (' + output.canonicalUnit + ')', output.canonical]],
        raw: output,
      }
    }
    case 'system': {
      const matrix = readMatrix(form.matrix)
      const values = readMatrix(form.vector).flat()
      const output = solveSystem(matrix, values)
      const headline = { unique: 'Soluzione unica', infinite: 'Infinite soluzioni', incompatible: 'Sistema incompatibile' }[output.kind]
      const result: Result = {
        headline, label: 'Esito del sistema', method: 'Eliminazione di Gauss–Jordan con pivot parziale. Il confronto tra i ranghi di A e [A | b] determina la compatibilità.',
        metrics: [['Rango A', output.rank], ['Rango [A | b]', output.augmentedRank], ['Incognite', matrix[0].length]],
        matrices: [['Matrice aumentata ridotta', output.reduced]], raw: output,
      }
      if (output.kind !== 'incompatible') {
        result.metrics?.push(['Residuo ‖Ax − b‖₂', requireFinite(output.residual, 'Il residuo')])
        result.tables = [{ title: 'Soluzione particolare', columns: ['Incognita', 'Valore'], rows: output.solution.map((value, i) => ['x' + (i + 1), value]) }]
        if (output.kind === 'infinite') {
          result.matrices?.push(['Base del nucleo (un vettore per riga)', output.kernel])
          result.note = 'Somma alla soluzione particolare una combinazione lineare arbitraria dei vettori del nucleo.'
        }
      }
      return result
    }
    case 'lu': {
      const output = lu(readMatrix(form.matrix))
      return {
        headline: requireFinite(output.determinant, 'Il determinante'), label: 'Determinante',
        method: 'LU con pivot parziale. La matrice di permutazione P dà PA = LU.',
        metrics: [['Residuo ‖PA − LU‖F', requireFinite(output.residual, 'Il residuo')]],
        matrices: [['Permutazione P', output.permutation], ['Triangolare inferiore L', output.lower], ['Triangolare superiore U', output.upper]],
        note: output.singular ? 'Il sistema di pivot segnala una matrice singolare alla precisione utilizzata.' : undefined, raw: output,
      }
    }
    case 'qr': {
      const output = qr(readMatrix(form.matrix))
      return {
        headline: requireFinite(output.residual, 'Il residuo'), label: 'Residuo ‖A − QR‖F',
        method: 'Riflessioni di Householder. Q è ortogonale e R ha forma triangolare superiore.',
        metrics: [['Perdita di ortogonalità ‖QᵀQ − I‖F', requireFinite(output.orthogonality, 'L’errore di ortogonalità')]],
        matrices: [['Fattore Q', output.orthogonal], ['Fattore R', output.upper]], raw: output,
      }
    }
    case 'svd': {
      const output = svd(readMatrix(form.matrix))
      return {
        headline: output.rank, label: 'Rango numerico', method: 'SVD compatta con iterazioni di Jacobi a un lato. A ≈ UΣVᵀ.',
        metrics: [['Residuo ‖A − UΣVᵀ‖F', requireFinite(output.residual, 'Il residuo')], ['Condizionamento κ₂', output.condition], ['Iterazioni complete', output.sweeps]],
        matrices: [['Vettori singolari sinistri U', output.left], ['Vettori singolari destri V', output.right]],
        tables: [{ title: 'Valori singolari', columns: ['Indice', 'σ'], rows: output.values.map((value, index) => [index + 1, value]) }],
        note: !output.converged ? 'L’algoritmo ha raggiunto il limite di iterazioni. Controlla il residuo prima di usare il risultato.'
          : output.condition === null ? 'Il rango è insufficiente per ottenere un numero di condizionamento finito.' : undefined, raw: output,
      }
    }
    case 'roots':
    case 'derivative':
    case 'integral': {
      const evaluate = compileExpression(form.expression, ['x'])
      return calculateAnalysis(mode, form, x => evaluate({ x }))
    }
    case 'csv': return calculateStats(form)
    case 'simulation': return calculateSimulation(form)
  }
}

function calculateAnalysis(mode: 'roots' | 'derivative' | 'integral', form: CalculatorForm, evaluate: (x: number) => number): Result {
  if (mode === 'derivative') {
    const point = scalar(form.point, 'Punto x')
    const step = form.step.trim() ? scalar(form.step, 'Passo h') : undefined
    const output = derivative(evaluate, point, step)
    const disagreement = output.discrepancy > 1e-4 * Math.max(1, Math.abs(output.left), Math.abs(output.right))
    return {
      headline: disagreement ? 'Limiti laterali da verificare' : requireFinite(output.value, 'La derivata'),
      label: disagreement ? 'Esito del controllo locale' : 'Derivata stimata',
      method: 'Differenze centrate a passi h e h/2, con estrapolazione di Richardson. Le differenze unilaterali servono da controllo locale.',
      metrics: [['Passo h', output.step], ['Differenza tra le stime', output.estimatedError], ['Stima da sinistra', output.left], ['Stima da destra', output.right], ['Valutazioni', output.evaluations]],
      note: disagreement ? 'Le stime unilaterali differiscono. Riduci il passo per verificare se la differenza diminuisce o se il grafico ha uno spigolo.' : undefined,
      raw: output,
    }
  }
  const start = scalar(form.start, 'Estremo a')
  const end = scalar(form.end, 'Estremo b')
  const tolerance = scalar(form.tolerance, 'Tolleranza')
  if (mode === 'roots') {
    const output = findZeros(evaluate, start, end, tolerance)
    return {
      headline: output.identicallySampledZero ? 'Tutti i campioni sono nulli' : output.roots.length, label: 'Zeri candidati',
      method: 'Campionamento regolare e bisezione sugli intervalli con cambio di segno. Si verifica anche il residuo.',
      metrics: [['Sottointervalli iniziali', output.brackets], ['Campioni fuori dominio', output.gaps], ['Cambi di segno scartati', output.rejected], ['Valutazioni', output.evaluations]],
      tables: [{ title: 'Approssimazioni', columns: ['x', 'f(x)', 'Ampiezza intervallo'], rows: output.roots.map(root => [root.x, root.value, root.width]) }],
      note: 'Il metodo può perdere radici tangenti, radici molto vicine e oscillazioni tra due campioni.',
      raw: output,
    }
  }
  const output = integrate(evaluate, start, end, tolerance)
  return {
    headline: requireFinite(output.value, 'L’integrale'), label: 'Integrale definito stimato',
    method: 'Quadratura adattiva di Simpson con suddivisione locale e correzione dell’errore.',
    metrics: [['Errore assoluto stimato', output.estimatedError], ['Valutazioni', output.evaluations]],
    note: output.converged
      ? 'La stima presuppone regolarità nell’intervallo. Integrali impropri e singolarità interne richiedono un’analisi distinta.'
      : 'Limite di suddivisione raggiunto. La tolleranza richiesta potrebbe non essere rispettata.',
    raw: output,
  }
}

function calculateStats(form: CalculatorForm): Result {
  const output = analyzeData(form.csv, form.columnX.trim(), form.columnY.trim())
  const { regression } = output
  const measures = ['Campioni', 'Media', 'Varianza campionaria', 'Deviazione standard', 'Minimo', 'Primo quartile', 'Mediana', 'Terzo quartile', 'Massimo']
  const keys = ['n', 'mean', 'variance', 'deviation', 'min', 'q1', 'median', 'q3', 'max'] as const
  const columns = ['Misura', output.xName, ...(output.y ? [output.yName] : [])]
  const result: Result = {
    headline: regression?.slope ?? output.x.mean, label: regression ? 'Pendenza retta OLS' : 'Media di ' + output.xName,
    method: 'Varianza con divisore n−1, quartili per interpolazione lineare e regressione ai minimi quadrati sulle coppie complete.',
    metrics: [['Righe totali', output.count], ['X mancanti o non numeriche', output.invalidX]],
    tables: [{ title: 'Statistiche per colonna', columns, rows: measures.map((label, i) => [label, output.x[keys[i]], ...(output.y ? [output.y[keys[i]]] : [])]) }],
    raw: output,
  }
  if (output.yName) result.metrics?.push(['Y mancanti o non numeriche', output.invalidY], ['Coppie complete', output.paired])
  if (regression) {
    const points = regression.series.map(({ x, y }): [number, number] => [x, y])
    const sorted = [...regression.series].sort((a, b) => a.x - b.x)
    const first = sorted[0]
    const last = sorted[sorted.length - 1]
    result.plot = {
      title: 'Diagramma di dispersione e retta stimata', xLabel: output.xName, yLabel: output.yName,
      points, line: [[first.x, first.predicted], [last.x, last.predicted]],
    }
    result.metrics?.push(['Intercetta', regression.intercept], ['Correlazione di Pearson', regression.correlation], ['R²', regression.rSquared], ['RMSE', regression.rmse])
    result.tables?.push({
      title: 'Osservazioni e residui', columns: ['Riga dati', output.xName, output.yName, 'Valore stimato', 'Residuo'],
      rows: regression.series.map(({ row, x, y, predicted, residual }) => [row, x, y, predicted, residual]),
    })
  } else if (output.yName) result.note = 'Per stimare una pendenza servono almeno due coppie numeriche con valori distinti di x.'
  return result
}

function calculateSimulation(form: CalculatorForm): Result {
  const experiment = form.experiment as Simulation
  const output = simulate(experiment, scalar(form.trials, 'Numero di prove'), scalar(form.seed, 'Seme'))
  const labels = experiment === 'dice' ? ['1', '2', '3', '4', '5', '6']
    : experiment === 'pi' ? ['Fuori dal quarto di cerchio', 'Nel quarto di cerchio'] : ['Croce', 'Testa']
  const target = experiment === 'pi' ? 'π' : experiment === 'dice' ? 'Media del dado' : 'Probabilità di testa'
  return {
    headline: output.mean, label: 'Stima Monte Carlo · ' + target,
    method: 'Campioni pseudocasuali Mulberry32 con seme riproducibile. Intervallo di confidenza al 95% (' + output.intervalType + ').',
    metrics: [
      ['Valore teorico', output.reference], ['Errore standard stimato', output.standardError], ['Estremo inferiore (95%)', output.interval[0]],
      ['Estremo superiore (95%)', output.interval[1]], ['Prove', output.count], ['Seme', output.seed],
    ],
    plot: { title: 'Evoluzione della stima', xLabel: 'Numero di prove', yLabel: target, points: [],
      line: output.checkpoints.map(({ trials, estimate }) => [trials, estimate]) },
    tables: [{ title: 'Frequenze osservate', columns: ['Esito', 'Conteggio', 'Frequenza'],
      rows: output.outcomes.map((count, index) => [labels[index], count, count / output.count]) },
    { title: 'Convergenza', columns: ['Prove', 'Stima'], rows: output.checkpoints.map(({ trials, estimate }) => [trials, estimate]) }],
    raw: output,
  }
}
