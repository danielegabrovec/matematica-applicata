import { expect, it } from 'vitest';
import { parseProject, projectEnvelope } from './projects';
import { tokenize } from './search';

it('mantiene il modello in un round-trip JSON e rifiuta un altro tipo o una versione sconosciuta', () => {
  const model = { value: '1/3' };
  const validate = (input: unknown) => Boolean(input && typeof input === 'object' && 'value' in input);
  const record = projectEnvelope('calculator', model);
  expect(parseProject(JSON.stringify(record), 'calculator', validate)).toEqual(model);
  expect(() => parseProject(JSON.stringify(record), 'circuit', validate)).toThrow();
  expect(() => parseProject(JSON.stringify({ ...record, schemaVersion: 50 }), 'calculator', validate)).toThrow();
  expect(() => parseProject(JSON.stringify({ ...record, model: null }), 'calculator', validate)).toThrow();
});
it('indicizza allo stesso modo simboli e alias e tratta la ricerca italiana senza accenti', () => {
  expect(tokenize('∇')).toEqual(tokenize('gradiente'));
  expect(tokenize('\\nabla')).toEqual(tokenize('gradiente'));
  expect(tokenize('Probabilità')).toEqual(tokenize('probabilita'));
});
