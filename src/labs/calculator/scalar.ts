import { add, complex, cos, cosh, divide, exp, log, multiply, pow, sin, sinh, sqrt, subtract, tan, tanh } from 'mathjs'
import type { Complex } from 'mathjs'

type Algebra<T> = {
  number: (source: string) => T
  symbol: (name: string) => T
  call: (name: string, value: T) => T
  operation: (operator: string, a: T, b: T) => T
}

const precedences: Record<string, number> = { '+': 1, '-': 1, '*': 2, '/': 2, '^': 4 }

function parseScalar<T>(source: string, algebra: Algebra<T>): T {
  const canonical = source.trim().replace(/−/gu, '-').replace(/[×·]/gu, '*').replace(/÷/gu, '/')
    .replace(/(?<=\d),(?=\d)/gu, '.')
  if (!canonical || canonical.length > 512) throw new Error('Inserisci un’espressione fra 1 e 512 caratteri.')
  const lexer = /\s+|(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?|[a-zA-Zπ]+|[()+\-*/^]/uy
  const tokens: string[] = []
  for (let cursor = 0; cursor < canonical.length; cursor = lexer.lastIndex) {
    lexer.lastIndex = cursor
    const match = lexer.exec(canonical)
    if (!match) throw new Error('Carattere non ammesso nella posizione ' + (cursor + 1) + '.')
    if (match[0].trim()) tokens.push(match[0])
  }
  let index = 0
  const read = () => tokens[index++]
  const peek = () => tokens[index]
  const expectClose = () => {
    if (read() !== ')') throw new Error('Manca la parentesi di chiusura.')
  }
  function expression(minimum = 1): T {
    const token = read()
    let left: T
    if (token === '(') {
      left = expression()
      expectClose()
    } else if (token === '+' || token === '-') {
      const value = expression(3)
      left = token === '+' ? value : algebra.operation('-', algebra.number('0'), value)
    } else if (token && /^[\d.]/u.test(token)) left = algebra.number(token)
    else if (token && /^[a-zA-Zπ]+$/u.test(token)) {
      if (peek() === '(') {
        read()
        const value = expression()
        expectClose()
        left = algebra.call(token.toLowerCase(), value)
      } else left = algebra.symbol(token.toLowerCase())
    } else throw new Error('Manca un numero o un’espressione.')

    while (index < tokens.length) {
      const next = peek()
      const implicitProduct = next === 'i' && /^[\d.]/u.test(tokens[index - 1] ?? '')
      const operator = implicitProduct ? '*' : next
      const precedence = precedences[operator] ?? 0
      if (precedence < minimum) break
      if (!implicitProduct) read()
      const right = expression(operator === '^' ? precedence : precedence + 1)
      left = algebra.operation(operator, left, right)
    }
    return left
  }
  const result = expression()
  if (index !== tokens.length) throw new Error('Controlla le parentesi e scrivi esplicitamente gli operatori.')
  return result
}

type Fraction = { numerator: bigint; denominator: bigint }

function gcd(a: bigint, b: bigint): bigint {
  let first = a < 0n ? -a : a
  let second = b < 0n ? -b : b
  while (second !== 0n) [first, second] = [second, first % second]
  return first
}

function fraction(numerator: bigint, denominator: bigint): Fraction {
  if (denominator === 0n) throw new Error('La divisione per zero è indefinita.')
  const divisor = gcd(numerator, denominator) * (denominator < 0n ? -1n : 1n)
  const value = { numerator: numerator / divisor, denominator: denominator / divisor }
  if (value.numerator.toString().length > 2500 || value.denominator.toString().length > 2500) {
    throw new Error('Il risultato esatto supera 2.500 cifre nel numeratore o nel denominatore.')
  }
  return value
}

function parseFraction(source: string): Fraction {
  const [coefficient, exponent = '0'] = source.toLowerCase().split('e')
  const [whole, decimal = ''] = coefficient.split('.')
  const power = Number(exponent) - decimal.length
  if (!Number.isSafeInteger(power) || Math.abs(power) > 2500) throw new Error('L’esponente decimale è troppo grande.')
  const numerator = BigInt(whole + decimal)
  return power >= 0
    ? fraction(numerator * 10n ** BigInt(power), 1n)
    : fraction(numerator, 10n ** BigInt(-power))
}

function fractionOperation(operator: string, a: Fraction, b: Fraction): Fraction {
  const { numerator: n, denominator: d } = a
  const { numerator: m, denominator: e } = b
  switch (operator) {
    case '+': return fraction(n * e + m * d, d * e)
    case '-': return fraction(n * e - m * d, d * e)
    case '*': return fraction(n * m, d * e)
    case '/': return fraction(n * e, d * m)
    case '^': {
      if (e !== 1n || m < -200n || m > 200n) throw new Error('La potenza razionale esatta richiede un esponente intero tra −200 e 200.')
      const exponent = m < 0n ? -m : m
      if ((n.toString().length > 1 || d.toString().length > 1)
        && (BigInt(Math.max(n.toString().length, d.toString().length) - 1) * exponent > 2500n)) {
        throw new Error('La potenza supera il limite delle dimensioni per il risultato esatto.')
      }
      return m < 0n ? fraction(d ** exponent, n ** exponent) : fraction(n ** exponent, d ** exponent)
    }
    default: throw new Error('Operatore sconosciuto.')
  }
}

function scientificValue(value: bigint) {
  const sign = value < 0n ? -1 : 1
  const source = (value < 0n ? -value : value).toString()
  return { mantissa: Number(source.slice(0, 17)) / 10 ** (Math.min(source.length, 17) - 1) * sign, exponent: source.length - 1 }
}

export function exactValue(source: string) {
  const result = parseScalar(source, {
    number: parseFraction,
    symbol: () => { throw new Error('Il calcolo esatto ammette numeri razionali e operatori aritmetici.') },
    call: () => { throw new Error('Le funzioni trascendenti si calcolano in modalità reale o complessa.') },
    operation: fractionOperation,
  })
  const numerator = scientificValue(result.numerator)
  const denominator = scientificValue(result.denominator)
  const approximate = numerator.mantissa / denominator.mantissa * 10 ** (numerator.exponent - denominator.exponent)
  return {
    numerator: result.numerator.toString(), denominator: result.denominator.toString(),
    approximate: Number.isFinite(approximate) && (approximate !== 0 || result.numerator === 0n) ? approximate : null,
  }
}

function checkedComplex(value: number | Complex): Complex {
  const result = typeof value === 'number' ? complex(value, 0) : value
  if (!Number.isFinite(result.re) || !Number.isFinite(result.im)) {
    throw new Error('Il risultato complesso non è finito. Controlla il dominio e la divisione per zero.')
  }
  return result
}

function complexOperation(operator: string, a: Complex, b: Complex) {
  switch (operator) {
    case '+': return checkedComplex(add(a, b) as Complex)
    case '-': return checkedComplex(subtract(a, b) as Complex)
    case '*': return checkedComplex(multiply(a, b) as Complex)
    case '/': return checkedComplex(divide(a, b) as Complex)
    case '^': return checkedComplex(pow(a, b) as Complex)
    default: throw new Error('Operatore sconosciuto.')
  }
}

function complexFunction(name: string, value: Complex) {
  switch (name) {
    case 'sqrt': return checkedComplex(sqrt(value))
    case 'exp': return checkedComplex(exp(value) as Complex)
    case 'ln':
    case 'log': return checkedComplex(log(value) as Complex)
    case 'sin': return checkedComplex(sin(value) as Complex)
    case 'cos': return checkedComplex(cos(value) as Complex)
    case 'tan': return checkedComplex(tan(value) as Complex)
    case 'sinh': return checkedComplex(sinh(value) as Complex)
    case 'cosh': return checkedComplex(cosh(value) as Complex)
    case 'tanh': return checkedComplex(tanh(value) as Complex)
    case 'abs': return complex(Math.hypot(value.re, value.im), 0)
    case 'arg': return complex(Math.atan2(value.im, value.re), 0)
    case 'conj': return complex(value.re, -value.im)
    case 're': return complex(value.re, 0)
    case 'im': return complex(value.im, 0)
    default: throw new Error('Funzione complessa sconosciuta: ' + name + '.')
  }
}

export function complexValue(source: string) {
  const result = parseScalar(source, {
    number: token => checkedComplex(Number(token)),
    symbol: symbol => {
      if (symbol === 'i') return complex(0, 1)
      if (symbol === 'pi' || symbol === 'π') return complex(Math.PI, 0)
      if (symbol === 'e') return complex(Math.E, 0)
      throw new Error('Costante complessa sconosciuta: ' + symbol + '.')
    },
    call: complexFunction,
    operation: complexOperation,
  })
  const { re, im } = result
  return { re, im, modulus: Math.hypot(re, im), argument: re === 0 && im === 0 ? null : Math.atan2(im, re) }
}
