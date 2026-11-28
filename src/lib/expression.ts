import { parse, type MathNode } from 'mathjs';
type Scope = Record<string, number>;
type Compiled = (scope: Scope) => number;
const operations: Record<string, (a: number, b: number) => number> = {
  '+': (a, b) => a + b, '-': (a, b) => a - b, '*': (a, b) => a * b,
  '/': (a, b) => a / b, '^': (a, b) => a ** b, '%': (a, b) => a % b,
};
const functions: Record<string, { arity: number; call: (...args: number[]) => number }> = {
  sin: { arity: 1, call: Math.sin }, cos: { arity: 1, call: Math.cos }, tan: { arity: 1, call: Math.tan },
  asin: { arity: 1, call: Math.asin }, acos: { arity: 1, call: Math.acos }, atan: { arity: 1, call: Math.atan },
  atan2: { arity: 2, call: Math.atan2 }, exp: { arity: 1, call: Math.exp }, ln: { arity: 1, call: Math.log },
  log: { arity: 1, call: Math.log }, log10: { arity: 1, call: Math.log10 }, log2: { arity: 1, call: Math.log2 },
  sqrt: { arity: 1, call: Math.sqrt }, cbrt: { arity: 1, call: Math.cbrt },
  abs: { arity: 1, call: Math.abs }, floor: { arity: 1, call: Math.floor }, ceil: { arity: 1, call: Math.ceil },
  round: { arity: 1, call: Math.round }, min: { arity: 2, call: Math.min }, max: { arity: 2, call: Math.max },
  hypot: { arity: 2, call: Math.hypot }, pow: { arity: 2, call: Math.pow }, sign: { arity: 1, call: Math.sign },
  sinh: { arity: 1, call: Math.sinh }, cosh: { arity: 1, call: Math.cosh }, tanh: { arity: 1, call: Math.tanh },
};
export function compileExpression(source: string, variables: readonly string[] = []): (scope?: Scope) => number {
  if (typeof source !== 'string' || !source.trim()) throw new Error('Inserisci una formula.');
  if (source.length > 600) throw new Error('La formula supera i 600 caratteri.');
  const twoArg = /\b(min|max|atan2|hypot|pow)\s*\(([^(),;]+),([^(),;]+)\)/g;
  const protectedArgs = source.includes(';')
    ? source
    : source.replace(twoArg, (_m, fn, a, b) => `${fn}(${a}; ${b})`);
  const normalized = protectedArgs.replace(/^\s*[yz]\s*=\s*/, '').replace(/−/g, '-').replace(/×|·/g, '*')
    .replace(/÷/g, '/').replace(/π/g, 'pi').replace(/√\s*\(/g, 'sqrt(').replace(/√([0-9]+(?:[.,][0-9]+)?|[a-zA-Z])/g, 'sqrt($1)')
    .replace(/([0-9]),(?=[0-9])/g, '$1.').replace(/;/g, ', ');
  let tree: MathNode;
  try { tree = parse(normalized); }
  catch { throw new Error('Controlla la sintassi della formula e le parentesi.'); }
  let nodes = 0;
  function build(node: MathNode, depth = 0): Compiled {
    if (++nodes > 130 || depth > 28) throw new Error('La formula è troppo complessa.');
    if (node.type === 'ParenthesisNode' && 'content' in node) return build(node.content as MathNode, depth + 1);
    if (node.type === 'ConstantNode' && 'value' in node && typeof node.value === 'number' && Number.isFinite(node.value)) {
      const value = node.value;
      return () => value;
    }
    if (node.type === 'SymbolNode' && 'name' in node && typeof node.name === 'string') {
      const name = node.name;
      if (name === 'pi') return () => Math.PI;
      if (name === 'e') return () => Math.E;
      if (variables.includes(name)) return (scope) => scope[name];
      throw new Error('Variabile sconosciuta: ' + name + '.');
    }
    if (node.type === 'OperatorNode' && 'op' in node && 'args' in node && typeof node.op === 'string' && Array.isArray(node.args)) {
      const args = node.args as MathNode[];
      const operation = Object.hasOwn(operations, node.op) ? operations[node.op] : undefined;
      if (args.length === 2 && operation) {
        const a = build(args[0], depth + 1), b = build(args[1], depth + 1);
        return (scope) => operation(a(scope), b(scope));
      }
      if (args.length === 1 && (node.op === '+' || node.op === '-')) {
        const fn = build(args[0], depth + 1);
        return node.op === '+' ? fn : (scope) => -fn(scope);
      }
    }
    if (node.type === 'FunctionNode' && 'fn' in node && 'args' in node && Array.isArray(node.args)) {
      const symbol = node.fn as MathNode;
      const name = symbol.type === 'SymbolNode' && 'name' in symbol && typeof symbol.name === 'string' ? symbol.name : '';
      const fn = Object.hasOwn(functions, name) ? functions[name] : undefined;
      if (fn && fn.arity === node.args.length) {
        const args = (node.args as MathNode[]).map((arg) => build(arg, depth + 1));
        return (scope) => fn.call(...args.map((arg) => arg(scope)));
      }
      throw new Error('Funzione sconosciuta o argomenti non validi: ' + (name || 'espressione') + '.');
    }
    throw new Error('Usa soltanto numeri, variabili, operatori e funzioni matematiche.');
  }
  const evaluate = build(tree);
  return (scope = {}) => evaluate(scope);
}
