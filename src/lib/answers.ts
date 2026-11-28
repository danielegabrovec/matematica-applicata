export type AnswerCheck = { prompt: string; value: string; retry: string; tolerance?: number };
type Rational = [bigint, bigint];
function decimalPart(input: string): Rational | undefined {
  const token = input.trim().replace(/−/g, '-').replace(',', '.');
  const parts = /^([+-]?)(?:(\d+)(?:\.(\d+))?|\.(\d+))(?:[eE]([+-]?\d+))?$/.exec(token);
  if (!parts) return;
  const decimal = parts[3] ?? parts[4] ?? '';
  const exp = parts[5] ? Number(parts[5]) : 0;
  if (!Number.isSafeInteger(exp) || Math.abs(exp) > 100) return;
  const digits = (parts[2] ?? '0') + decimal;
  const sign = parts[1] === '-' ? -1n : 1n;
  const shift = exp - decimal.length;
  if (shift >= 0) return [sign * BigInt(digits) * 10n ** BigInt(shift), 1n];
  return [sign * BigInt(digits), 10n ** BigInt(-shift)];
}
export function readAnswer(input: string): Rational | undefined {
  if (input.length > 96) return;
  const parts = input.trim().split('/');
  if (parts.length > 2) return;
  const a = decimalPart(parts[0]),
    b = parts.length === 2 ? decimalPart(parts[1]) : ([1n, 1n] as Rational);
  if (!a || !b || b[0] === 0n) return;
  let num = a[0] * b[1];
  let den = a[1] * b[0];
  if (den < 0n) {
    num = -num;
    den = -den;
  }
  return [num, den];
}
export function checkAnswer(input: string, spec: AnswerCheck): 'invalid' | 'correct' | 'retry' {
  const a = readAnswer(input),
    b = readAnswer(spec.value);
  if (!a || !b) return 'invalid';
  const diffNum = a[0] * b[1] - b[0] * a[1];
  if (diffNum === 0n) return 'correct';
  if (spec.tolerance !== undefined && Number.isFinite(spec.tolerance) && spec.tolerance > 0) {
    const tol = decimalPart(String(spec.tolerance));
    if (tol) {
      const absDiff = diffNum < 0n ? -diffNum : diffNum;
      const diffDen = a[1] * b[1];
      if (absDiff * tol[1] <= tol[0] * diffDen) return 'correct';
    }
  }
  return 'retry';
}
