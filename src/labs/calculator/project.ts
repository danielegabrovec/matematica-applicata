import { unitGroups } from './units'

export const modes = {
  real: { title: 'Espressioni reali', example: { expression: 'sin(pi/6)^2 + sqrt(9)' } },
  rational: { title: 'Frazioni esatte', example: { expression: '0,125 + 2/3 - (1/2)^3' } },
  complex: { title: 'Numeri complessi', example: { expression: '(1 + 2i)*(3 - i)' } },
  units: { title: 'Conversione di unità', example: { expression: '90', unitGroup: 'speed', from: 'km/h', to: 'm/s' } },
  system: { title: 'Sistema lineare', example: { matrix: '2 1 -1\n-3 -1 2\n-2 1 2', vector: '8 -11 -3' } },
  lu: { title: 'Fattorizzazione LU', example: { matrix: '0 2 1\n2 2 1\n1 1 3' } },
  qr: { title: 'Fattorizzazione QR', example: { matrix: '1 1\n1 2\n1 3' } },
  svd: { title: 'Decomposizione SVD', example: { matrix: '2 0\n0 1\n1 0' } },
  roots: { title: 'Ricerca degli zeri', example: { expression: 'x^3 - x - 1', start: '0', end: '2', tolerance: '1e-9' } },
  derivative: { title: 'Derivata numerica', example: { expression: 'sin(x) + x^2', point: '1', step: '' } },
  integral: { title: 'Integrale numerico', example: { expression: 'sin(x)', start: '0', end: 'pi', tolerance: '1e-8' } },
  csv: { title: 'Statistiche e regressione', example: {
    csv: 'ore;misura\n1;2,1\n2;4,2\n3;5,8\n4;8,4\n5;9,8\n6;12,1\n7;14,2\n8;15,9',
    columnX: 'ore', columnY: 'misura',
  } },
  simulation: { title: 'Simulazione Monte Carlo', example: { experiment: 'pi', trials: '10000', seed: '42' } },
} satisfies Record<string, { title: string; example: Record<string, string> }>

export type CalculatorMode = keyof typeof modes
export type CalculatorForm = Record<string, string>
export type CalculatorProject = { active: CalculatorMode; forms: Partial<Record<CalculatorMode, CalculatorForm>> }

const aliases: Record<string, CalculatorMode> = {
  reale: 'real', razionali: 'rational', complessi: 'complex', 'conversione-unita': 'units',
  'sistema-lineare': 'system', 'decomposizione-lu': 'lu', 'decomposizione-qr': 'qr', 'decomposizione-svd': 'svd',
  'ricerca-zeri': 'roots', derivata: 'derivative', integrale: 'integral', regressione: 'csv', 'monte-carlo': 'simulation',
}

export function isCalculatorMode(value: unknown): value is CalculatorMode {
  return typeof value === 'string' && Object.hasOwn(modes, value)
}

export function makeProject(preset?: string): CalculatorProject {
  const mode = isCalculatorMode(preset) ? preset : preset && Object.hasOwn(aliases, preset) ? aliases[preset] : 'rational'
  return { active: mode, forms: {} }
}

export function currentForm(project: CalculatorProject): CalculatorForm {
  return project.forms[project.active] ?? modes[project.active].example
}

const isObject = (value: unknown): value is Record<string, unknown> => Boolean(value && typeof value === 'object' && !Array.isArray(value))

export function isCalculatorProject(value: unknown): value is CalculatorProject {
  if (!isObject(value) || !isCalculatorMode(value.active) || !isObject(value.forms)) return false
  return Object.entries(value.forms).every(([mode, form]) => {
    if (!isCalculatorMode(mode) || !isObject(form)) return false
    const keys = Object.keys(modes[mode].example)
    if (Object.keys(form).length !== keys.length) return false
    if (!keys.every(key => typeof form[key] === 'string' && (form[key] as string).length <= (key === 'csv' ? 2_000_000 : 8000))) {
      return false
    }
    if (mode === 'units') {
      const group = unitGroups.find(unit => unit.id === form.unitGroup)
      return Boolean(group?.units.some(unit => unit.id === form.from) && group.units.some(unit => unit.id === form.to))
    }
    return mode !== 'simulation' || ['pi', 'coin', 'dice'].includes(form.experiment as string)
  })
}
