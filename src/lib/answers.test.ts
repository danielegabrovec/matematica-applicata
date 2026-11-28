import { expect, it } from 'vitest';
import { checkAnswer } from './answers';
const spec = { prompt: 'Somma', value: '13/10', retry: 'Controlla i denominatori.' };
it('riconosce frazioni equivalenti e la virgola italiana senza arrotondamenti', () => {
  for (const v of ['39/30', '1,30', '−39 / -30']) expect(checkAnswer(v, spec)).toBe('correct');
  expect(checkAnswer('1.3000000000000001', spec)).toBe('retry');
});
it('distingue sintassi, risposta errata e tolleranza esplicita', () => {
  for (const v of ['1/0', '1,2,3', '', '2/3/4', 'abc']) expect(checkAnswer(v, spec)).toBe('invalid');
  expect(checkAnswer('1.', spec)).toBe('invalid');
  expect(checkAnswer('3,16', { ...spec, value: '3.1606028', tolerance: 0.005 })).toBe('correct');
});
