import { describe, it, expect } from 'vitest';
import { sortForSheet } from './library';
import type { FamilyInfo } from './types';
const families: FamilyInfo[] = ['a', 'b', 'c'].map((id) => ({
  id,
  title: id,
  chapter: id,
  area: 'basi',
  level: 'Base',
  size: 32,
  numeric: 32,
  illustrated: 0,
}));
describe('Schede di allenamento riproducibili', () => {
  it('distribuisce gli esercizi tra i metodi e riproduce una scheda anche riordinando il catalogo', () => {
    const s = sortForSheet(families, 507, 12);
    expect(s).toEqual(sortForSheet([...families].reverse(), 507, 12));
    expect(s).not.toEqual(sortForSheet(families, 508, 12));
    expect(new Set(s.slice(0, 3).map((x) => x.family.id)).size).toBe(3);
  });
  it('esaurisce una selezione piccola senza ripetizioni o indici non validi', () => {
    const s = sortForSheet(families, 0, 200);
    expect(new Set(s.map((x) => x.family.id + '-' + x.number)).size).toBe(96);
    expect(s.every((x) => x.number >= 1 && x.number <= 32)).toBe(true);
    expect(sortForSheet([], 5, 8)).toEqual([]);
  });
});
