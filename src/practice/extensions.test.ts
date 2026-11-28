import { describe, expect, it } from 'vitest';
import { extensions } from './extensions';
import { checkAnswer } from '../lib/answers';

const get = (id: string, i: number) => extensions.find((f) => f.id === id)!.build(i);
describe('Controlli indipendenti sulle serie interdisciplinari', () => {
  it('decodifica tutte le parole ricevute degli esercizi con la distanza minima', () => {
    function valid(word: string) {
      return [1, 2, 4].every(
        (p) => [...word].reduce((sum, b, j) => sum + ((j + 1) & p ? Number(b) : 0), 0) % 2 === 0,
      );
    }
    const legal = Array.from({ length: 128 }, (_, i) => i.toString(2).padStart(7, '0')).filter(valid);
    expect(legal).toHaveLength(16);
    for (let i = 0; i < 32; i++) {
      const p = get('hamming-correggi-sindrome', i),
        word = /ricevuta è ([01]{7})/.exec(p.statement)![1];
      const nearest = legal.filter(
        (candidate) => [...candidate].filter((v, k) => v !== word[k]).length === 1,
      );
      expect(nearest).toHaveLength(1);
      const position = [...word].findIndex((v, k) => v !== nearest[0][k]) + 1;
      expect(checkAnswer(String(position), p.answer!)).toBe('correct');
    }
  });
  it('confronta i 32 profili termici con una seconda implementazione dello stencil', () => {
    for (let i = 0; i < 32; i++) {
      const p = get('calore-profilo-nodi', i),
        before = p.plot!.series[0].points.map((v) => v[1]),
        after = p.plot!.series[1].points.map((v) => v[1]);
      expect(after).toEqual(
        before.map((v, j) => (j === 0 || j === 4 ? 0 : v + 0.25 * (before[j - 1] - 2 * v + before[j + 1]))),
      );
      expect(checkAnswer(String(after[2]), p.answer!)).toBe('correct');
    }
  });
  it('controlla l’errore delle quartiche tramite i valori nodali e una primitiva', () => {
    for (let i = 0; i < 32; i++) {
      const p = get('gauss-errore-quartica', i);
      const [, amplitude, radius] = /f\(x\)=(\d*)x⁴ su \[−(\d+),/.exec(p.statement)!;
      const c = Number(amplitude || 1),
        h = Number(radius),
        a = h / Math.sqrt(3),
        integral = (c * (h ** 5 - (-h) ** 5)) / 5,
        gauss = h * (c * a ** 4 + c * (-a) ** 4);
      const [num, den] = p.answer!.value.split('/').map(Number);
      expect(num / den).toBeCloseTo(integral - gauss, 8);
    }
  });
});
