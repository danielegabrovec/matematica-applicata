import { calculate } from './engine'
import type { CalculatorForm, CalculatorMode } from './project'

self.onmessage = (event: MessageEvent<{ id: number; operation: CalculatorMode; form: CalculatorForm }>) => {
  const { id, operation, form } = event.data
  try {
    self.postMessage({ id, result: calculate(operation, form) })
  } catch (error) {
    self.postMessage({ id, error: error instanceof Error ? error.message : String(error) })
  }
}
