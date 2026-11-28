import { expect, it } from 'vitest';
import { createStudyBackup, parseProject, parseStudyBackup, projectEnvelope } from './projects';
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
it('esporta e convalida il backup dello studio e del quaderno', () => {
  const study = { completed: ['numeri-proporzioni'], bookmarks: ['limiti-metodi'], lastChapter: 'numeri-proporzioni', reviewed: ['numeri-proporzioni/esercizio-1'], textSize: 'grande' as const, theme: 'seppia' as const };
  const notebook = new Map([['numeri-proporzioni/esercizio-1', { notes: 'Passaggio', answer: '13/10' }]]);
  const backup = createStudyBackup(study, notebook);
  const restored = parseStudyBackup(JSON.stringify(backup));
  expect(restored.study).toEqual(study);
  expect(restored.notebook).toEqual({ 'numeri-proporzioni/esercizio-1': { notes: 'Passaggio', answer: '13/10' } });
  expect(() => parseStudyBackup('{')).toThrow(/sintassi/);
  expect(() => parseStudyBackup(JSON.stringify({ ...backup, schemaVersion: 99 }))).toThrow(/non supportati/);
});
it('indicizza allo stesso modo simboli e alias e tratta la ricerca italiana senza accenti', () => {
  expect(tokenize('∇')).toEqual(tokenize('gradiente'));
  expect(tokenize('\\nabla')).toEqual(tokenize('gradiente'));
  expect(tokenize('Probabilità')).toEqual(tokenize('probabilita'));
});
