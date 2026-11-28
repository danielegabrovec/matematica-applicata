import { describe, expect, it } from 'vitest'
import { analyzeData, readTable, simulate } from './data'
import { calculate } from './engine'
import { lu, qr, readMatrix, solveSystem, svd } from './matrix'
import { derivative, findZeros, integrate } from './numerical'
import { currentForm, isCalculatorProject, makeProject, modes } from './project'
import type { CalculatorMode } from './project'
import { complexValue, exactValue } from './scalar'
import { convertUnits } from './units'

describe('aritmetica scientifica', () => {
  it('mantiene esatti i decimali e gli interi fuori dal campo IEEE-754', () => {
    expect(exactValue('0,1 + 0.2')).toMatchObject({ numerator: '3', denominator: '10' })
    expect(exactValue('9007199254740993 - 9007199254740992').numerator).toBe('1')
    expect(exactValue('-2^2 + 3^-2')).toMatchObject({ numerator: '-35', denominator: '9' })
    expect(exactValue('2^3^2').numerator).toBe('512')
    expect(() => exactValue('1 / 0')).toThrow('divisione per zero')
  })

  it('calcola modulo e argomento, inclusa la radice principale', () => {
    expect(complexValue('(1+2i)*(3-i)')).toMatchObject({ re: 5, im: 5 })
    expect(complexValue('sqrt(-4)')).toMatchObject({ re: 0, im: 2 })
    expect(complexValue('0').argument).toBeNull()
    expect(complexValue('arg(i)').re).toBeCloseTo(Math.PI / 2)
    expect(() => complexValue('some(2)')).toThrow('Funzione complessa sconosciuta')
  })

  it('converte grandezze lineari e temperature affini', () => {
    expect(convertUnits(90, 'speed', 'km/h', 'm/s').converted).toBeCloseTo(25)
    expect(convertUnits(212, 'temperature', 'F', 'C').converted).toBeCloseTo(100)
    expect(convertUnits(1, 'data', 'KiB', 'B').converted).toBeCloseTo(1024)
    expect(convertUnits(60, 'angularVelocity', 'rpm', 'rad/s').converted).toBeCloseTo(2 * Math.PI)
    expect(() => convertUnits(-300, 'temperature', 'C', 'K')).toThrow('zero assoluto')
    expect(() => convertUnits(1, 'length', 's', 'm')).toThrow('stessa grandezza')
  })

  it('accetta segno meno Unicode nelle matrici e funzioni iperboliche complesse', () => {
    expect(readMatrix('1 −2\n−3 4')).toEqual([[1, -2], [-3, 4]])
    expect(complexValue('sinh(0)').re).toBeCloseTo(0)
    expect(complexValue('cosh(0)').re).toBeCloseTo(1)
  })
})

describe('algebra lineare numerica', () => {
  it('distingue soluzione unica, famiglia e incompatibilità', () => {
    expect(solveSystem([[2, 1], [1, -1]], [4, 2])).toMatchObject({ kind: 'unique', solution: [2, 0] })
    const repeated = [[1, 2], [2, 4]]
    expect(solveSystem(repeated, [3, 6])).toMatchObject({ kind: 'infinite', kernel: [[-2, 1]] })
    expect(solveSystem(repeated, [3, 7])).toMatchObject({ kind: 'incompatible', rank: 1, augmentedRank: 2 })
    expect(() => readMatrix('1 2\n3')).toThrow('rettangolare')
  })

  it('ricostruisce fattori e rileva il condizionamento della SVD', () => {
    expect(lu([[0, 2], [3, 1]])).toMatchObject({ determinant: -6, residual: 0 })
    const householder = qr([[1, 1], [1, 2], [1, 3]])
    expect(householder.residual).toBeLessThan(1e-12)
    expect(householder.orthogonality).toBeLessThan(1e-12)
    const wide = svd([[2, 0, 0], [0, 1, 0]])
    expect(wide).toMatchObject({ rank: 2, values: [2, 1], condition: 2, converged: true })
    const degenerate = svd([[1, 2], [2, 4], [3, 6]])
    expect(degenerate).toMatchObject({ rank: 1, condition: null, converged: true })
    expect(degenerate.residual).toBeLessThan(1e-12)
    const rotated = svd([[4, 2, -1], [2, 3, 0.3], [-1, 2, 3], [2.1, 1.7, 0.3]])
    expect(rotated).toMatchObject({ rank: 3, converged: true })
    expect(rotated.residual).toBeLessThan(1e-12)
  })
})

describe('analisi numerica', () => {
  it('localizza più zeri e scarta un polo intermedio', () => {
    const zeros = findZeros(x => (x - Math.SQRT2) * (x + Math.SQRT2), -2, 2, 1e-10)
    expect(zeros.roots).toHaveLength(2)
    expect(zeros.roots[0].x).toBeCloseTo(-Math.SQRT2, 8)
    expect(zeros.roots[1].x).toBeCloseTo(Math.SQRT2, 8)
    expect(findZeros(x => 1 / (x - 0.3), 0, 1, 1e-9).roots).toHaveLength(0)
  })

  it('stima una derivata e un integrale orientato', () => {
    expect(derivative(Math.sin, 0).value).toBeCloseTo(1, 9)
    expect(derivative(Math.abs, 0)).toMatchObject({ left: -1, right: 1, discrepancy: 2 })
    expect(integrate(Math.sin, Math.PI, 0, 1e-9).value).toBeCloseTo(-2, 9)
    expect(() => integrate(x => 1 / x, -1, 1, 1e-9)).toThrow('dominio')
  })
})

describe('dati riproducibili', () => {
  it('legge separatori locali, virgolette e valori mancanti senza confondere le colonne', () => {
    expect(readTable('\uFEFF"x";"misura, m"\r\n1;2,5\r\n2;4,5').headers).toEqual(['x', 'misura, m'])
    const analysis = analyzeData('x;y\n1;3\n2;5\n;7\n3;7\n4;errore', 'x', 'y')
    expect(analysis).toMatchObject({ paired: 3, invalidX: 1, invalidY: 1 })
    expect(analysis.regression).toMatchObject({ slope: 2, intercept: 1, rmse: 0 })
    expect(analysis.regression?.correlation).toBeCloseTo(1, 14)
  })

  it('rifiuta righe irregolari e dialetti ambigui, conservando celle vuote esplicite e campi su più righe', () => {
    expect(() => readTable('x,y\n1,2\n3')).toThrow('riga dati 2')
    expect(() => readTable('x,y;z\n1,2;3\n4,5;6')).toThrow('più separatori')
    expect(() => readTable('x,y')).toThrow('almeno una riga')
    expect(() => readTable('')).toThrow('intestazioni')
    expect(readTable('id,misura\n"nota,\ndoppia",1\n"virgolette ""qui""",2').rows).toEqual([
      ['nota,\ndoppia', '1'], ['virgolette "qui"', '2'],
    ])
    expect(analyzeData('temperatura\n12,5\n""\n9,0', '')).toMatchObject({ count: 3, x: { n: 2, mean: 10.75 }, missingX: 1 })
  })

  it('usa tutte le celle per le distribuzioni e solo coppie complete per la regressione', () => {
    const analysis = analyzeData('x;y\n1;2\n2;\n3;6\n4;errore\n;10\n5;10', 'x', 'y')
    expect(analysis).toMatchObject({
      x: { n: 5, mean: 3 }, y: { n: 4, mean: 7 },
      missingX: 1, missingY: 1, nonNumericY: 1, paired: 3,
      regression: { slope: 2, intercept: 0, rmse: 0 },
    })
    expect(analysis.binsX.map(bin => bin.count)).toEqual([1, 1, 1, 2])
    expect(analysis.binsY.reduce((sum, bin) => sum + bin.count, 0)).toBe(4)
    expect(analysis.regression?.series.map(point => point.row)).toEqual([1, 3, 6])
  })

  it('mantiene i punti con x costante, il modello orizzontale con y costante e le colonne utili con dati mancanti', () => {
    const constantX = calculate('csv', { csv: 'x;y\n1;2\n1;3', columnX: 'x', columnY: 'y' })
    expect(constantX.plot).toMatchObject({ points: [[1, 2], [1, 3]] })
    expect(constantX.note).toContain('X è costante')
    expect(constantX.plot).not.toHaveProperty('line')
    const constantY = calculate('csv', { csv: 'x;y\n1;3\n2;3', columnX: 'x', columnY: 'y' })
    expect(constantY.headline).toBe(0)
    expect(constantY.note).toContain('Y è costante')
    expect(constantY.additionalPlots).toContainEqual(expect.objectContaining({ zeroReference: true }))
    expect(constantY.additionalPlots).toContainEqual(expect.objectContaining({ bins: [{ lower: 3, upper: 3, count: 2 }] }))
    const gaps = calculate('csv', { csv: 'x;y\n;2\nmancante;4', columnX: 'x', columnY: 'y' })
    expect(gaps).toMatchObject({ headline: 3, label: 'Media di y' })
    expect(gaps.plot).toBeUndefined()
    expect(gaps.additionalPlots).toHaveLength(1)
    expect(calculate('csv', { csv: 'x\nassente', columnX: '', columnY: '' }).headline).toBe('Nessun valore numerico')
  })

  it('equilibra traslazioni grandi e scale molto piccole nella stima OLS', () => {
    const near = analyzeData('x;y\n10000000000000000;1\n10000000000000002;4', 'x', 'y')
    expect(near.regression?.slope).toBeCloseTo(1.5, 14)
    expect(near.regression?.series.map(point => point.predicted)).toEqual([1, 4])
    expect(near.x?.variance).toBeCloseTo(2, 14)
    const tiny = analyzeData('x;y\n0;0\n1e-200;1\n2e-200;2', 'x', 'y')
    expect(tiny.regression?.slope).toBe(1e200)
    expect(tiny.regression?.rmse).toBe(0)
  })

  it('ripete una simulazione e conserva il numero di prove', () => {
    const first = simulate('pi', 10_000, 42)
    expect(simulate('pi', 10_000, 42)).toEqual(first)
    expect(first.outcomes.reduce((total, value) => total + value)).toBe(10_000)
    expect(first.interval[0]).toBeLessThan(Math.PI)
    expect(first.interval[1]).toBeGreaterThan(Math.PI)
  })

  it('calcola tutti i preset e respinge progetti incompatibili', () => {
    for (const mode of Object.keys(modes) as CalculatorMode[]) {
      const project = makeProject(mode)
      expect(isCalculatorProject(project)).toBe(true)
      expect(calculate(mode, currentForm(project)).headline).not.toBeNull()
    }
    expect(makeProject('monte-carlo').active).toBe('simulation')
    expect(isCalculatorProject({ active: 'rational', forms: { rational: { some: 'key' } } })).toBe(false)
  })
})
