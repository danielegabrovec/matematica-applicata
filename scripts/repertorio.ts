import { readFileSync, writeFileSync } from 'node:fs';
import { areas, chapterSections, type Chapter } from '../src/lib/catalog';
import type { FamilyInfo } from '../src/practice/types';
const read = (file: string) => JSON.parse(readFileSync(file, 'utf8'));
const chapters: Chapter[] = read('src/generated/chapters.json'),
  families: FamilyInfo[] = read('src/generated/families.json');
const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);
const counts = chapters.map((ch) => {
  const exercises = chapterSections(ch.markdown).flatMap((s) => s.exercises ?? []);
  const group = families.filter((f) => f.chapter === ch.id);
  return {
    ch,
    base: exercises.length,
    series: group.length,
    variants: sum(group.map((f) => f.size)),
    visual: sum(group.map((f) => f.illustrated)),
    numeric: sum(group.map((f) => f.numeric)),
  };
});
const total = (k: 'base' | 'variants' | 'visual' | 'numeric') => sum(counts.map((x) => x[k]));
const lines = [
  '# Repertorio dell’opera',
  '',
  chapters.length +
    ' capitoli, ' +
    total('base') +
    ' problemi di capitolo e ' +
    total('variants') +
    ' varianti in ' +
    families.length +
    ' serie. Il totale è ' +
    (total('base') + total('variants')) +
    ' consegne con svolgimento e verifica.',
  '',
  'Una serie propone 32 istanze di un metodo. Per ogni istanza la build produce il testo, il suggerimento, la soluzione e un controllo legato ai dati. Ogni consegna è raggiungibile singolarmente e ha un riferimento stabile.',
  '',
  'Le varianti con controllo numerico sono ' +
    total('numeric') +
    '. Quelle accompagnate da una figura costruita dai dati sono ' +
    total('visual') +
    '. Le figure statiche dei capitoli costituiscono un conteggio separato.',
  '',
];
for (const area of areas) {
  lines.push(
    '## ' + area.title,
    '',
    '| Capitolo | Problemi del capitolo | Serie | Varianti risolte |',
    '|---|---:|---:|---:|',
  );
  for (const { ch, base, series, variants } of counts.filter((x) => x.ch.area === area.id)) {
    lines.push(
      '| [' +
        ch.title +
        '](../content/' +
        ch.area +
        '/' +
        ch.id +
        '.md) | ' +
        base +
        ' | ' +
        series +
        ' | ' +
        variants +
        ' |',
    );
  }
  lines.push('');
}
writeFileSync('docs/repertorio.md', lines.join('\n'));
console.log(lines[2]);
