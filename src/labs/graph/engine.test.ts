import { describe, expect, it } from 'vitest';
import { compileExpression } from '../../lib/expression';
import { defaultGraph, sampleGraph } from './engine';

describe('campionamento matematico', () => {
  it('non collega i due rami di 1/x attraverso l’asintoto', () => {
    const result = sampleGraph({ ...defaultGraph('asintoto'), cursorX: 0 });
    expect(result.mode).toBe('2d');
    if (result.mode !== '2d') throw new Error('Modalità non valida');
    expect(result.curves[0].value).toBeNull();
    expect(result.curves[0].segments.length).toBeGreaterThanOrEqual(2);
    for (const segment of result.curves[0].segments) {
      expect(segment.every(([x]) => x < 0) || segment.every(([x]) => x > 0)).toBe(true);
    }
  });
  it('allinea quota e sezione del paraboloide al cursore', () => {
    const result = sampleGraph({ ...defaultGraph('superficie'), a: 2, cursorX: 0, cursorY: 1.5 });
    if (result.mode !== '3d') throw new Error('Modalità non valida');
    expect(result.surfaces[0].value).toBe(4.25);
    expect(result.surfaces[0].slice.flat().find(([x]) => x === 0)?.[1]).toBe(4.25);
    expect(result.surfaces[0].faces.length).toBe(result.steps ** 2 * 6);
  });
  it('ignora le celle del dominio in cui z non è reale', () => {
    const base = defaultGraph('superficie');
    const result = sampleGraph({ ...base, surfaces: [{ id: 'p', formula: 'sqrt(x)' }] });
    if (result.mode !== '3d') throw new Error('Modalità non valida');
    expect(result.surfaces[0].values.some((value) => value === null)).toBe(true);
    for (const index of result.surfaces[0].faces) expect(result.surfaces[0].values[index]).not.toBeNull();
  });
  it('accetta virgola decimale e radianti e respinge istruzioni estranee', () => {
    expect(compileExpression('1,5 + sin(π/2)')()).toBe(2.5);
    expect(compileExpression('max(1, 3)')()).toBe(3);
    expect(() => compileExpression('a = 5')).toThrowError();
    expect(() => compileExpression('import(1)')).toThrowError();
  });
});

it('calcola la secante di una parabola e separa i rami di un asintoto', () => {
  const project = {...defaultGraph('parabola'), curves:[{id:'f',formula:'x^2'}],cursorX:1,secantX:3};
  const quadratic = sampleGraph(project);
  if (quadratic.mode !== '2d') throw new Error();
  expect(quadratic.curves[0].secant?.slope).toBe(4);
  const asymptote = sampleGraph({...defaultGraph('asintoto'),cursorX:-1,secantX:1});
  if (asymptote.mode !== '2d') throw new Error();
  expect(asymptote.curves[0].secant).toBeUndefined();
});

it('stima la pendenza della tangente nei punti regolari e la omette sugli spigoli', () => {
  const smooth = sampleGraph({ ...defaultGraph('parabola'), curves: [{ id: 'f', formula: 'x^2' }], cursorX: 3, showTangent: true });
  if (smooth.mode !== '2d') throw new Error();
  expect(smooth.curves[0].tangent?.slope).toBeCloseTo(6, 5);
  const corner = sampleGraph({ ...defaultGraph('parabola'), curves: [{ id: 'f', formula: 'abs(x)' }], cursorX: 0, showTangent: true });
  if (corner.mode !== '2d') throw new Error();
  expect(corner.curves[0].tangent).toBeUndefined();
});
