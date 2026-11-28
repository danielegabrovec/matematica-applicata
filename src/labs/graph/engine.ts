import { compileExpression } from '../../lib/expression';

type Formula = { id: string; formula: string };
export interface GraphProject {
  mode: '2d' | '3d'; curves: Formula[]; surfaces: Formula[];
  xMin: number; xMax: number; yMin: number; yMax: number; a: number;
  cursorX: number; cursorY: number; secantX?: number; showTangent?: boolean;
}
const coordinate = (value: unknown) => typeof value === 'number' && Number.isFinite(value) && Math.abs(value) <= 1e9;
function formulas(value: unknown, max: number) {
  return Array.isArray(value) && value.length >= 1 && value.length <= max &&
    value.every((f) => f && typeof f.id === 'string' && f.id.length > 0 && f.id.length <= 70 && typeof f.formula === 'string' && f.formula.length <= 600) &&
    new Set(value.map((f) => f.id)).size === value.length;
}
export function validGraph(value: unknown): value is GraphProject {
  if (!value || typeof value !== 'object') return false;
  const p = value as Partial<GraphProject>;
  return (p.mode === '2d' || p.mode === '3d') && formulas(p.curves, 4) && formulas(p.surfaces, 3) &&
    (p.secantX === undefined || coordinate(p.secantX)) &&
    (p.showTangent === undefined || typeof p.showTangent === 'boolean') &&
    [p.xMin, p.xMax, p.yMin, p.yMax, p.a, p.cursorX, p.cursorY].every(coordinate);
}
export function defaultGraph(preset?: string): GraphProject {
  const cover = preset === 'copertina';
  const surface = cover || preset === 'superficie';
  return {
    mode: surface ? '3d' : '2d', a: 0, xMin: surface ? -3 : -5, xMax: surface ? 3 : 5, yMin: -3, yMax: 3, cursorX: cover ? .1 : 1, cursorY: cover ? .78 : 1,
    curves: [{ id: 'f', formula: preset === 'asintoto' ? '1/x' : '(x-1)^2+a-1' }],
    surfaces: [{ id: 'g', formula: cover ? '1.55*exp(-(x^2+y^2)/3.1)*(cos(1.2*x)+sin(1.25*y))-0.12*x+a' : 'x^2+y^2+a' }],
  };
}
export type Point = [number, number];
export type Point3 = [number, number, number];
export type Curve = { id: string; formula: string; segments: Point[][]; value: number | null; secant?: { x: number; y: number; slope: number }; tangent?: { slope: number }; error?: string };
export type Surface = { id: string; formula: string; values: (number | null)[]; faces: number[]; slice: Point[][]; value: number | null; error?: string };
export type GraphResult =
  | { mode: '2d'; curves: Curve[]; yMin: number; yMax: number }
  | { mode: '3d'; surfaces: Surface[]; zMin: number; zMax: number; steps: number };
export const scale = (value: number, min: number, max: number) => (value - min) / (max - min);
const finite = (value: number) => Number.isFinite(value) && Math.abs(value) < 1e100 ? value : null;
function range(values: number[], trim: boolean): [number, number] {
  if (!values.length) return [-1, 1];
  values.sort((a, b) => a - b);
  const margin = trim && values.length > 30 ? Math.floor(values.length * .04) : 0;
  let low = values[margin], high = values[values.length - 1 - margin];
  const middle = Math.max(1e-9, high - low);
  if (low - values[0] < middle * 1.5) low = values[0];
  if (values[values.length - 1] - high < middle * 1.5) high = values[values.length - 1];
  const gap = high - low;
  const padding = gap > Math.max(1, Math.abs(low)) * 1e-14 ? gap * .085 : Math.max(1, Math.abs(low) * .08);
  return [low - padding, high + padding];
}
function lineSamples(min: number, max: number, evaluate: (x: number) => number, resolution: number) {
  return Array.from({ length: resolution + 1 }, (_, i) => {
    const x = min + (max - min) * i / resolution;
    return { x, y: finite(evaluate(x)) };
  });
}
function segments(samples: { x: number; y: number | null }[], evaluate: (x: number) => number, span: number): Point[][] {
  const result: Point[][] = [];
  let previous: Point | undefined;
  let run: Point[] = [];
  function split() { if (run.length > 1) result.push(run); run = []; }
  for (const { x, y } of samples) {
    if (y === null) { split(); previous = undefined; continue; }
    if (previous) {
      const m = finite(evaluate((previous[0] + x) / 2));
      const jump = Math.abs(y - previous[1]);
      if (m === null || (jump > span * 0.45 && Math.abs(m - (y + previous[1]) / 2) > span * .18)) split();
    }
    run.push([x, y]);
    previous = [x, y];
  }
  split();
  return result;
}
export function sampleGraph(project: GraphProject): GraphResult {
  const { xMin, xMax, yMin, yMax, a, cursorX, cursorY, mode } = project;
  if (!(xMax - xMin > 1e-8) || (mode === '3d' && !(yMax - yMin > 1e-8))) throw new Error('L’estremo massimo deve superare il minimo.');
  if (mode === '2d') {
    const entries = project.curves.map((curve) => {
      try {
        const fn = compileExpression(curve.formula, ['x', 'a']);
        const evaluate = (x: number) => fn({ x, a });
        return { ...curve, error: undefined, evaluate, points: lineSamples(xMin, xMax, evaluate, 480) };
      } catch (error) { return { ...curve, evaluate: undefined, points: undefined, error: (error as Error).message }; }
    });
    const [low, high] = range(entries.flatMap((entry) => entry.points?.flatMap(({y}) => y === null ? [] : [y]) ?? []), true);
    return {
      mode, yMin: low, yMax: high, curves: entries.map(({ id, formula, evaluate, points, error }) => {
        const segmentsHere = points && evaluate ? segments(points, evaluate, high - low) : [];
        const value = evaluate ? finite(evaluate(cursorX)) : null;
        const second = project.secantX;
        let secant: Curve['secant'];
        if (second !== undefined && second !== cursorX && value !== null && evaluate) {
          const left = Math.min(second,cursorX), right = Math.max(second,cursorX);
          const sameBranch = segmentsHere.some(run => run[0][0] <= left && run[run.length-1][0] >= right);
          const y = finite(evaluate(second));
          if (sameBranch && y !== null) {
            const slope = finite((y - value) / (second - cursorX));
            if (slope !== null) secant = { x: second, y, slope };
          }
        }
        let tangent: Curve['tangent'];
        if (project.showTangent && value !== null && evaluate) {
          const h = Math.max(1e-6, (xMax - xMin) * 1e-5);
          const left = finite(evaluate(cursorX - h)), right = finite(evaluate(cursorX + h));
          if (left !== null && right !== null) {
            const slope = finite((right - left) / (2 * h));
            const leftSlope = finite((value - left) / h), rightSlope = finite((right - value) / h);
            if (slope !== null && leftSlope !== null && rightSlope !== null
              && Math.abs(rightSlope - leftSlope) <= 1e-2 * Math.max(1, Math.abs(slope))) {
              tangent = { slope };
            }
          }
        }
        return { id, formula, segments: segmentsHere, value, secant, tangent,
          error: error ?? (points?.some(({y}) => y !== null) ? undefined : 'Nessun valore reale finito in questo intervallo.') };
      }),
    };
  }
  const steps = 44;
  const dimension = steps + 1;
  const entries = project.surfaces.map((surface) => {
    try {
      const fn = compileExpression(surface.formula, ['x', 'y', 'a']);
      const evaluate = (x: number, y: number) => fn({ x, y, a });
      const values = Array.from({ length: dimension ** 2 }, (_, i) => finite(evaluate(
        xMin + (xMax - xMin) * (i % dimension) / steps, yMin + (yMax - yMin) * Math.floor(i / dimension) / steps,
      )));
      return { ...surface, error: undefined, evaluate, values };
    } catch (error) { return { ...surface, evaluate: undefined, error: (error as Error).message, values: [] as (number | null)[] }; }
  });
  const [zMin, zMax] = range(entries.flatMap((entry) => entry.values.filter((v): v is number => v !== null)), true);
  const surfaces = entries.map(({ id, formula, values, evaluate, error }) => {
    const faces: number[] = [];
    if (evaluate) for (let row = 0; row < steps; row++) for (let col = 0; col < steps; col++) {
      const p = row * dimension + col, q = p + 1, r = p + dimension, s = r + 1;
      for (const face of [[p,q,r], [q,s,r]]) {
        const heights = face.map((i) => values[i]);
        if (heights.every((v) => v !== null && v >= zMin && v <= zMax)
          && Math.max(...(heights as number[])) - Math.min(...(heights as number[])) < (zMax - zMin) * .5) faces.push(...face);
      }
    }
    const slice = evaluate ? segments(lineSamples(xMin, xMax, (x) => evaluate(x, cursorY), 300), (x) => evaluate(x, cursorY), zMax - zMin) : [];
    return { id, formula, values, faces, slice, value: evaluate ? finite(evaluate(cursorX, cursorY)) : null,
      error: error ?? (faces.length ? undefined : 'Nessuna superficie finita campionabile nel dominio.') };
  });
  return { mode, steps, zMin, zMax, surfaces };
}
