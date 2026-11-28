export type AnswerCheck = { prompt: string; value: string; retry: string; tolerance?: number };
type Rational = [bigint, bigint];
function decimalPart(input: string): Rational | undefined {
  const token = input.trim().replace('−', '-').replace(',', '.');
  const parts = /^([+-]?)(?:(\d+)(?:\.(\d+))?|\.(\d+))$/.exec(token);
  if (!parts) return;
  const decimal = parts[3] ?? parts[4] ?? '';
  return [
    BigInt((parts[1] === '-' ? '-' : '') + (parts[2] ?? '0') + decimal),
    10n ** BigInt(decimal.length),
  ];
}
export function readAnswer(input: string): Rational | undefined {
  if (input.length > 96) return;
  const parts = input.trim().split('/');
  if (parts.length > 2) return;
  const a = decimalPart(parts[0]),
    b = parts.length === 2 ? decimalPart(parts[1]) : ([1n, 1n] as Rational);
  if (!a || !b || b[0] === 0n) return;
  return [a[0] * b[1], a[1] * b[0]];
}
export function checkAnswer(input: string, spec: AnswerCheck): 'invalid' | 'correct' | 'retry' {
  const a = readAnswer(input),
    b = readAnswer(spec.value);
  if (!a || !b) return 'invalid';
  const exact = a[0] * b[1] === b[0] * a[1];
  const near =
    spec.tolerance !== undefined &&
    Math.abs(Number(a[0]) / Number(a[1]) - Number(b[0]) / Number(b[1])) <= spec.tolerance;
  return exact || near ? 'correct' : 'retry';
}
