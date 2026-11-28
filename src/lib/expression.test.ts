import { describe, expect, it } from 'vitest';
import { compileExpression } from './expression';

describe('Parser di espressioni matematiche', () => {
  it('gestisce virgola decimale italiana, funzioni a due argomenti senza spazio e radicali', () => {
    expect(compileExpression('1,5 + 2,25')()).toBe(3.75);
    expect(compileExpression('max(1,2)')()).toBe(2);
    expect(compileExpression('min(5,3)')()).toBe(3);
    expect(compileExpression('atan2(1,0)')()).toBeCloseTo(Math.PI / 2, 12);
    expect(compileExpression('max(1,5; 2,5)')()).toBe(2.5);
    expect(compileExpression('hypot(3,4)')()).toBe(5);
    expect(compileExpression('pow(2,5)')()).toBe(32);
    expect(compileExpression('√9 + √(16)')()).toBe(7);
    expect(compileExpression('√x', ['x'])({ x: 25 })).toBe(5);
    expect(compileExpression('log2(8) + cbrt(27) + round(2,6)')()).toBe(9);
  });

  it('rifiuta espressioni vuote, variabili sconosciute e chiamate non ammesse', () => {
    expect(() => compileExpression('')).toThrow();
    expect(() => compileExpression('x + 1')).toThrow(/sconosciuta/);
    expect(() => compileExpression('eval(1)')).toThrow();
    expect(() => compileExpression('max(1)')).toThrow();
  });
});
