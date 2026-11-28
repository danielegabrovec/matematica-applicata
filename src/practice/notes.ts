import type { Attempt } from '../lib/notebook';
import { downloadFile } from '../lib/projects';
import { chapterPath, chapterSections, type Chapter } from '../lib/catalog';
import type { FamilyInfo } from './types';
import { practicePath } from './library';
export function labelNotes(entries: Map<string, Attempt>, chapters: Chapter[], families: FamilyInfo[]) {
  const basic = new Map(
    chapters.flatMap((ch) =>
      chapterSections(ch.markdown).flatMap((s) =>
        (s.exercises ?? []).map(
          (ex) =>
            [
              ch.id + '/' + ex.id,
              { title: ex.title, chapter: ch.title, href: chapterPath(ch.id, ex.id) },
            ] as const,
        ),
      ),
    ),
  );
  const familyMap = new Map(families.map((f) => [f.id, f]));
  return [...entries].map(([key, note]) => {
    const [, id, n] = key.split('/');
    const f = key.startsWith('pratica/') && familyMap.get(id);
    const label = f
      ? {
          title: f.title + ' · Variante ' + n,
          chapter: chapters.find((c) => c.id === f.chapter)?.title ?? '',
          href: practicePath(f.id, Number(n)),
        }
      : basic.get(key);
    return { key, note, ...(label ?? { title: key, chapter: '', href: '' }) };
  });
}
export function exportNotes(entries: Map<string, Attempt>, chapters: Chapter[], families: FamilyInfo[]) {
  const rows = labelNotes(entries, chapters, families).map(({ title, chapter, note }) =>
    [chapter + ' — ' + title, note.notes, note.answer ? 'Risposta numerica: ' + note.answer : '']
      .filter(Boolean)
      .join('\n'),
  );
  downloadFile(
    'Matematica-Applicata-quaderno.txt',
    'Il mio quaderno · Matematica Applicata\n\n' + rows.join('\n\n────────────────\n\n'),
  );
}
