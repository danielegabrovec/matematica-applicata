import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Shuffle } from 'lucide-react';
import { Markdown } from '../Reader';
import ExerciseNotebook from '../ExerciseNotebook';
import { chapterPath, type Chapter } from '../lib/catalog';
import type { StudyState } from '../lib/projects';
import { loadBank, practiceCode, practiceKey, practicePath } from './library';
import type { ChapterBank, FamilyInfo } from './types';
import PracticePlot from './PracticePlot';
export default function PracticeReader({
  family,
  n,
  chapter,
  showSolution,
  study,
  update,
}: {
  family: FamilyInfo;
  n: number;
  chapter: Chapter;
  showSolution: boolean;
  study: StudyState;
  update: (action: (s: StudyState) => StudyState) => void;
}) {
  const [block, setBlock] = useState<ChapterBank[number]>();
  const [issue, setIssue] = useState('');
  useEffect(() => {
    let live = true;
    loadBank(family.chapter)
      .then((bank) => {
        const row = bank.find((b) => b.id === family.id);
        if (!row) throw Error('Serie non disponibile.');
        if (live) setBlock(row);
      })
      .catch((e) => {
        if (live) setIssue(String(e));
      });
    return () => {
      live = false;
    };
  }, [family]);
  const key = practiceKey(family.id, n),
    reviewed = study.reviewed?.includes(key) ?? false;
  const p = block?.problems[n - 1];
  return (
    <div className="content-wrap catalog practice-reader">
      <a className="text-link" href={'#/pratica?capitolo=' + chapter.id}>
        <ArrowLeft size={15} /> Serie di questo capitolo
      </a>
      <header className="page-title">
        <p className="practice-kicker">
          {chapter.title} · {family.level}
        </p>
        <h1>{family.title}</h1>
      </header>
      <div className="variant-nav">
        <a
          aria-label="Variante precedente"
          aria-disabled={n === 1 ? 'true' : undefined}
          className={'button secondary' + (n === 1 ? ' muted-link' : '')}
          href={n > 1 ? practicePath(family.id, n - 1) : undefined}
        >
          <ArrowLeft size={16} />
        </a>
        <label>
          Variante{' '}
          <select
            aria-label="Variante"
            value={n}
            onChange={(e) => (location.hash = practicePath(family.id, Number(e.target.value)))}
          >
            {Array.from({ length: family.size }, (_, i) => (
              <option key={i} value={i + 1}>
                {i + 1} di {family.size}
              </option>
            ))}
          </select>
        </label>
        <a
          aria-label="Variante successiva"
          aria-disabled={n === family.size ? 'true' : undefined}
          className={'button secondary' + (n === family.size ? ' muted-link' : '')}
          href={n < family.size ? practicePath(family.id, n + 1) : undefined}
        >
          <ArrowRight size={16} />
        </a>
        {family.size > 1 && (
          <button
            type="button"
            className="button secondary"
            onClick={() => {
              let next = 1 + (crypto.getRandomValues(new Uint32Array(1))[0] % family.size);
              if (next === n) next = (n % family.size) + 1;
              location.hash = practicePath(family.id, next);
            }}
          >
            <Shuffle size={15} /> Casuale
          </button>
        )}
      </div>
      {issue && <p role="alert">{issue}</p>}
      {block && p ? (
        <article className="chapter-prose exercise practice-question">
          <h2>Consegna</h2>
          <Markdown>{p.statement}</Markdown>
          <ExerciseNotebook entry={key} check={p.answer} />
          <details>
            <summary>Richiamo di teoria</summary>
            <Markdown>{block.theory}</Markdown>
            <a className="text-link" href={chapterPath(chapter.id)}>
              Leggi il capitolo · {chapter.title}
            </a>
          </details>
          <details>
            <summary>Suggerimento</summary>
            <Markdown>{p.hint}</Markdown>
          </details>
          <details className="worked-solution" open={showSolution || undefined}>
            <summary>Mostra la soluzione</summary>
            <Markdown>{p.solution}</Markdown>
            {p.plot && <PracticePlot plot={p.plot} />}
            <h3>Verifica</h3>
            <Markdown>{p.verification}</Markdown>
            <button
              className="review-exercise"
              aria-pressed={reviewed}
              onClick={() =>
                update((s) => {
                  const items = s.reviewed ?? [];
                  return {
                    ...s,
                    reviewed: items.includes(key) ? items.filter((id) => id !== key) : [...items, key],
                  };
                })
              }
            >
              <Check size={16} />
              {reviewed ? 'Ripassato' : 'Segna come ripassato'}
            </button>
          </details>
          <p className="practice-code">Riferimento · {practiceCode(family.id, n)}</p>
        </article>
      ) : (
        !issue && <p role="status">Caricamento della consegna…</p>
      )}
    </div>
  );
}
