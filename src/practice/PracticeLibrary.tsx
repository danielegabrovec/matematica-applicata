import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { areas, type Chapter } from '../lib/catalog';
import { tokenize } from '../lib/search';
import type { StudyState } from '../lib/projects';
import type { FamilyInfo } from './types';
import { practiceKey, practicePath } from './library';
import Navigation from './Navigation';
const levels = ['Base', 'Intermedio', 'Avanzato'];
export function FilterFields({
  chapters,
  area,
  chapter,
  level,
  setArea,
  setChapter,
  setLevel,
}: {
  chapters: Chapter[];
  area: string;
  chapter: string;
  level: string;
  setArea: (v: string) => void;
  setChapter: (v: string) => void;
  setLevel: (v: string) => void;
}) {
  return (
    <>
      <label>
        Materia
        <select
          value={area}
          onChange={(e) => {
            setArea(e.target.value);
            setChapter('');
          }}
        >
          <option value="">Tutte le materie</option>
          {areas.map((a) => (
            <option key={a.id} value={a.id}>
              {a.short}
            </option>
          ))}
        </select>
      </label>
      <label>
        Capitolo
        <select value={chapter} onChange={(e) => setChapter(e.target.value)}>
          <option value="">Tutti i capitoli</option>
          {chapters
            .filter((ch) => !area || ch.area === area)
            .map((ch) => (
              <option key={ch.id} value={ch.id}>
                {ch.title}
              </option>
            ))}
        </select>
      </label>
      <label>
        Difficoltà
        <select value={level} onChange={(e) => setLevel(e.target.value)}>
          <option value="">Tutti i livelli</option>
          {levels.map((l) => (
            <option key={l}>{l}</option>
          ))}
        </select>
      </label>
    </>
  );
}
export default function PracticeLibrary({
  families,
  chapters,
  params,
  study,
}: {
  families: FamilyInfo[];
  chapters: Chapter[];
  params: URLSearchParams;
  study: StudyState;
}) {
  const initial = chapters.find((c) => c.id === params.get('capitolo'));
  const [area, setArea] = useState(initial?.area ?? params.get('materia') ?? ''),
    [chapter, setChapter] = useState(initial?.id ?? ''),
    [level, setLevel] = useState(params.get('livello') ?? '');
  const [query, setQuery] = useState(''),
    [page, setPage] = useState(0);
  const catalog = new Map(chapters.map((ch) => [ch.id, ch]));
  const words = tokenize(query),
    reviewed = new Set(study.reviewed);
  const found = families.filter((f) => {
    const ch = catalog.get(f.chapter)!;
    const text = tokenize(f.title + ' ' + ch.title + ' ' + ch.aliases.join(' ') + ' ' + f.id);
    return (
      (!area || f.area === area) &&
      (!chapter || f.chapter === chapter) &&
      (!level || f.level === level) &&
      words.every((w) => text.some((t) => t.includes(w)))
    );
  });
  const total = found.reduce((n, f) => n + f.size, 0),
    last = Math.max(0, Math.ceil(found.length / 18) - 1),
    pos = Math.min(page, last);
  const sheet = new URLSearchParams();
  if (area) sheet.set('materia', area);
  if (chapter) sheet.set('capitolo', chapter);
  if (level) sheet.set('livello', level);
  return (
    <div className="content-wrap catalog practice-library">
      <header className="page-title">
        <h1>Serie di allenamento</h1>
        <p>
          Ogni serie allena un metodo con dati diversi. Scegli il capitolo e la difficoltà, oppure componi
          una prova su più metodi.
        </p>
      </header>
      <Navigation page="serie" />
      <div className="practice-filters">
        <label>
          Cerca un metodo
          <input
            type="search"
            value={query}
            placeholder="Per esempio, prodotto scalare"
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(0);
            }}
          />
        </label>
        <FilterFields
          {...{ chapters, area, chapter, level }}
          setArea={(v) => {
            setArea(v);
            setPage(0);
          }}
          setChapter={(v) => {
            setChapter(v);
            setPage(0);
          }}
          setLevel={(v) => {
            setLevel(v);
            setPage(0);
          }}
        />
      </div>
      <div className="practice-list-head">
        <p role="status">
          <strong>{total.toLocaleString('it-IT')} esercizi</strong> in {found.length} serie
        </p>
        <a className="button secondary" href={'#/scheda?' + sheet.toString()}>
          Componi una scheda
        </a>
      </div>
      <div className="series-list">
        {found.slice(pos * 18, pos * 18 + 18).map((f) => {
          const indices = Array.from({ length: f.size }, (_, i) => i + 1);
          const tried = indices.filter((n) => reviewed.has(practiceKey(f.id, n)));
          const next = indices.find((n) => !tried.includes(n)) ?? 1;
          return (
            <a key={f.id} href={practicePath(f.id, next)}>
              <div>
                <small>{catalog.get(f.chapter)?.title}</small>
                <h2>{f.title}</h2>
                <span>
                  {f.level} · {f.size} varianti{tried.length > 0 ? ' · ' + tried.length + ' ripassate' : ''}
                </span>
              </div>
              <ArrowRight size={20} />
            </a>
          );
        })}
      </div>
      {found.length === 0 && <p>Nessuna serie corrisponde ai filtri.</p>}
      {last > 0 && (
        <div className="work-pages">
          <button disabled={pos === 0} onClick={() => setPage(pos - 1)}>
            Precedente
          </button>
          <span>
            {pos + 1} / {last + 1}
          </span>
          <button disabled={pos === last} onClick={() => setPage(pos + 1)}>
            Successiva
          </button>
        </div>
      )}
    </div>
  );
}
