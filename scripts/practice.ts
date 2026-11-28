import { extensions } from '../src/practice/extensions';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { readAnswer } from '../src/lib/answers';
import type { Chapter } from '../src/lib/catalog';
import type { SearchDocument } from '../src/lib/search';
import type { ChapterBank, Family, FamilyInfo, Problem } from '../src/practice/types';
import { foundations } from '../src/practice/foundations';
import { computing } from '../src/practice/computing';
import { applied } from '../src/practice/applied';

const familySize = 32;
function inspectProblem(p: Problem, checkMath: (s: string) => void) {
  for (const value of [p.statement, p.hint, p.solution, p.verification]) {
    if (
      typeof value !== 'string' ||
      !value.trim() ||
      /[\x00-\x08\x0b\x0c\x0e-\x1f]/.test(value) ||
      /\b(?:NaN|undefined)\b/.test(value)
    )
      throw Error('Testo mancante o calcolo non finito');
    checkMath(value);
  }
  if (
    p.answer &&
    (!p.answer.prompt?.trim() ||
      !p.answer.retry?.trim() ||
      !readAnswer(p.answer.value) ||
      (p.answer.tolerance === undefined && /\.\d{8,}/.test(p.answer.value)) ||
      (p.answer.tolerance !== undefined &&
        (!Number.isFinite(p.answer.tolerance) || p.answer.tolerance <= 0)))
  )
    throw Error('Risposta numerica non valida');
  if (
    p.plot &&
    (!p.plot.title?.trim() ||
      !p.plot.xLabel?.trim() ||
      !p.plot.yLabel?.trim() ||
      !p.plot.series?.length ||
      p.plot.series.some(
        (s) =>
          !s.label?.trim() ||
          !s.points.length ||
          s.points.some((pair) => pair.length !== 2 || !pair.every(Number.isFinite)),
      ))
  )
    throw Error('Dati della figura non validi');
}
export function buildPractice(
  chapters: Chapter[],
  documents: SearchDocument[],
  checkMath: (s: string) => void,
  draft = false,
) {
  const all: Family[] = [...foundations, ...computing, ...applied, ...extensions];
  const ids = new Set<string>(),
    seen = new Set<string>(),
    manifest: FamilyInfo[] = [];
  const banks = new Map<string, ChapterBank>(chapters.map((ch) => [ch.id, []]));
  const problems: string[] = [];
  let checked = 0,
    illustrated = 0;
  for (const family of all) {
    const ch = chapters.find((c) => c.id === family.chapter);
    if (
      !ch ||
      ids.has(family.id) ||
      !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(family.id) ||
      !family.title.trim() ||
      !family.theory.trim() ||
      !['Base', 'Intermedio', 'Avanzato'].includes(family.level)
    ) {
      problems.push('Metadati non validi: ' + family.id + ' / ' + family.chapter);
      continue;
    }
    ids.add(family.id);
    checkMath(family.theory);
    const collection: Problem[] = [];
    for (let i = 0; i < familySize; i++) {
      try {
        const p = family.build(i);
        inspectProblem(p, checkMath);
        const statement = p.statement.normalize('NFKC').trim().replace(/\s+/g, ' ');
        if (seen.has(statement)) throw Error('Quesito duplicato');
        seen.add(statement);
        collection.push(p);
        const code = family.id + '-' + String(i + 1).padStart(2, '0');
        const base = {
          area: ch.area,
          context: ch.title,
          aliases: code + ' ' + family.level,
          title: family.title + ' · ' + String(i + 1).padStart(2, '0'),
        };
        const dest = '#/pratica/' + family.id + '/' + (i + 1);
        documents.push(
          {
            ...base,
            id: 'pratica/' + code,
            type: 'Esercizio',
            href: dest,
            body: p.statement,
            preview: statement.slice(0, 150),
          },
          {
            ...base,
            id: 'pratica/' + code + '/sol',
            type: 'Soluzione',
            href: dest + '?soluzione=1',
            body: p.solution + ' ' + p.verification,
            preview: 'Svolgimento e verifica nel quaderno di ' + ch.title,
          },
        );
      } catch (e) {
        problems.push(family.id + ' / ' + (i + 1) + ' — ' + String(e));
      }
    }
    const numeric = collection.filter((p) => p.answer).length,
      images = collection.filter((p) => p.plot).length;
    checked += numeric;
    illustrated += images;
    manifest.push({
      id: family.id,
      chapter: ch.id,
      area: ch.area,
      title: family.title,
      level: family.level,
      size: collection.length,
      numeric,
      illustrated: images,
    });
    banks.get(ch.id)!.push({ id: family.id, theory: family.theory, problems: collection });
  }
  for (const ch of chapters)
    if (!draft && banks.get(ch.id)!.length < 2)
      problems.push(ch.id + ' — servono almeno due percorsi di esercitazione distinti');
  if (problems.length)
    throw Error(problems.length + ' problemi nel corpus:\n' + problems.slice(0, 120).join('\n'));
  mkdirSync('public/pratica', { recursive: true });
  mkdirSync('src/generated', { recursive: true });
  for (const [chapter, bank] of banks)
    writeFileSync(join('public', 'pratica', chapter + '.json'), JSON.stringify(bank));
  const order = new Map(chapters.map((c, i) => [c.id, i]));
  const levels = ['Base', 'Intermedio', 'Avanzato'];
  manifest.sort(
    (a, b) =>
      order.get(a.chapter)! - order.get(b.chapter)! ||
      levels.indexOf(a.level) - levels.indexOf(b.level) ||
      a.title.localeCompare(b.title, 'it'),
  );
  writeFileSync('src/generated/families.json', JSON.stringify(manifest));
  console.log(
    manifest.length +
      ' famiglie, ' +
      seen.size +
      ' varianti distinte, ' +
      checked +
      ' controlli numerici e ' +
      illustrated +
      ' soluzioni con figura parametrica.',
  );
}
