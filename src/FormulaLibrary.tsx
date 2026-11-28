import { useMemo, useState } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import cards from '../content/formulario.json';
import { areas, chapterPath, type Chapter } from './lib/catalog';
import { tokenize } from './lib/search';

export default function FormulaLibrary({ chapters }: { chapters: Chapter[] }) {
  const [subject, setSubject] = useState('');
  const [query, setQuery] = useState('');
  const entries = useMemo(
    () =>
      cards.map((card) => {
        const chapter = chapters.find((item) => item.id === card.chapter)!;
        const terms = tokenize(
          [card.title, card.meaning, card.conditions, card.aliases, card.tex, chapter.title].join(' '),
        );
        const html = katex.renderToString(card.tex, {
          displayMode: true,
          output: 'htmlAndMathml',
          trust: false,
        });
        return { card, chapter, terms, html };
      }),
    [chapters],
  );
  const wanted = tokenize(query);
  const visible = entries.filter(
    ({ chapter, terms }) =>
      (!subject || chapter.area === subject) &&
      wanted.every((word) => terms.some((term) => term.startsWith(word))),
  );
  return (
    <div className="content-wrap catalog formula-library">
      <header className="page-title">
        <h1>Formulario ragionato</h1>
        <p>Cerca una relazione, controlla le ipotesi e segui il rimando alla spiegazione nel capitolo.</p>
      <a className="text-link" href="#/glossario">Glossario e indice analitico →</a></header>
      <div className="formula-tools">
        <label>
          Cerca nel formulario
          <input
            type="search"
            value={query}
            placeholder="Gradiente, ∇, probabilità…"
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <label>
          Materia
          <select value={subject} onChange={(e) => setSubject(e.target.value)}>
            <option value="">Tutte le materie</option>
            {areas.map((area) => (
              <option key={area.id} value={area.id}>
                {area.short}
              </option>
            ))}
          </select>
        </label>
      </div>
      <p aria-live="polite">{visible.length === 1 ? 'Una scheda' : visible.length + ' schede'}</p>
      {visible.length === 0 && <p>Nessuna corrispondenza. Cambia la ricerca o scegli un’altra materia.</p>}
      <div className="formula-grid">
        {visible.map(({ card, chapter, html }) => (
          <article className="reference-card" key={card.id}>
            <span className="reference-area">{areas.find((a) => a.id === chapter.area)?.short}</span>
            <h2>{card.title}</h2>
            <div className="reference-equation" dangerouslySetInnerHTML={{ __html: html }} />
            <p>{card.meaning}</p>
            <dl>
              <dt>Quando si applica</dt>
              <dd>{card.conditions}</dd>
              <dt>Esempio</dt>
              <dd>{card.example}</dd>
            </dl>
            <a className="text-link" href={chapterPath(chapter.id, card.section)}>
              {chapter.title} →
            </a>
          </article>
        ))}
      </div>
    </div>
  );
}
