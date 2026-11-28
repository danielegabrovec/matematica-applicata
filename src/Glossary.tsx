import { useMemo, useState } from 'react';
import terms from '../content/glossario.json';
import { areas, chapterPath, type Chapter } from './lib/catalog';
import { tokenize } from './lib/search';

export default function Glossary({ chapters, initial }: { chapters: Chapter[]; initial: string }) {
  const [query, setQuery] = useState(initial),
    [letter, setLetter] = useState(''),
    [area, setArea] = useState(''),
    [mode, setMode] = useState<'definizioni' | 'indice'>('definizioni');
  const byId = useMemo(() => new Map(chapters.map((ch) => [ch.id, ch])), [chapters]);
  const index = useMemo(() => {
    const keywords = new Map<string, { name: string; chapters: Set<string> }>();
    for (const ch of chapters)
      for (const name of [...ch.aliases, ...terms.filter((t) => t.chapter === ch.id).map((t) => t.term)]) {
        const key = name.normalize('NFC').toLocaleLowerCase('it').trim();
        const group = keywords.get(key) ?? { name, chapters: new Set<string>() };
        group.chapters.add(ch.id);
        keywords.set(key, group);
      }
    return Array.from(keywords.values()).sort((a, b) => a.name.localeCompare(b.name, 'it'));
  }, [chapters]);
  const want = tokenize(query),
    matches = (s: string) => want.every((q) => tokenize(s).some((t) => t.includes(q)));
  const defs = terms.filter(
    (t) => (!area || byId.get(t.chapter)?.area === area) && matches(t.term + ' ' + t.definition),
  );
  const keys = index.filter(
    (k) => (!area || [...k.chapters].some((id) => byId.get(id)?.area === area)) && matches(k.name),
  );
  const groupKey = (s: string) => s.trim().charAt(0).toLocaleUpperCase('it');
  const letters = Array.from(
    new Set((mode === 'definizioni' ? defs.map((d) => d.term) : keys.map((k) => k.name)).map(groupKey)),
  ).sort((a, b) => a.localeCompare(b, 'it'));
  const shown = (s: string) => !letter || groupKey(s) === letter;
  return (
    <div className="content-wrap catalog glossary">
      <header className="page-title">
        <h1>Glossario e indice analitico</h1>
        <p>Consulta una definizione con un esempio oppure trova i capitoli che usano uno stesso termine.</p>
      </header>
      <div className="glossary-switch">
        <button
          className="button secondary"
          aria-pressed={mode === 'definizioni'}
          onClick={() => {
            setMode('definizioni');
            setLetter('');
          }}
        >
          Definizioni ed esempi
        </button>
        <button
          className="button secondary"
          aria-pressed={mode === 'indice'}
          onClick={() => {
            setMode('indice');
            setLetter('');
          }}
        >
          Indice per termine
        </button>
      </div>
      <div className="practice-filters">
        <label>
          Cerca un termine
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setLetter('');
            }}
          />
        </label>
        <label>
          Materia
          <select
            value={area}
            onChange={(e) => {
              setArea(e.target.value);
              setLetter('');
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
      </div>
      <nav className="glossary-letters" aria-label="Iniziale">
        <button aria-pressed={!letter} onClick={() => setLetter('')}>
          Tutte
        </button>
        {letters.map((l) => (
          <button key={l} aria-pressed={letter === l} onClick={() => setLetter(l)}>
            {l}
          </button>
        ))}
      </nav>
      {mode === 'definizioni' ? (() => {
        const visibleDefs = defs.filter((t) => shown(t.term));
        return (
          <>
            <p role="status">
              {visibleDefs.length === 1 ? '1 definizione' : visibleDefs.length + ' definizioni'}
              {(query || area || letter) && (
                <>
                  {' · '}
                  <button
                    type="button"
                    className="text-link"
                    onClick={() => {
                      setQuery('');
                      setArea('');
                      setLetter('');
                    }}
                  >
                    Azzera filtri
                  </button>
                </>
              )}
            </p>
            {visibleDefs.length ? (
              <div className="formula-grid">
                {visibleDefs.map((t) => (
                  <article className="reference-card" key={t.term}>
                    <h2>{t.term}</h2>
                    <p>{t.definition}</p>
                    <dl>
                      <dt>Esempio</dt>
                      <dd>{t.example}</dd>
                    </dl>
                    <a className="text-link" href={chapterPath(t.chapter)}>
                      {byId.get(t.chapter)?.title} →
                    </a>
                  </article>
                ))}
              </div>
            ) : (
              <p className="empty-state">Nessuna definizione corrisponde ai filtri selezionati.</p>
            )}
          </>
        );
      })() : (() => {
        const visibleKeys = keys.filter((k) => shown(k.name));
        return (
          <>
            <p role="status">
              {visibleKeys.length === 1 ? '1 voce d’indice' : visibleKeys.length + ' voci d’indice'}
              {(query || area || letter) && (
                <>
                  {' · '}
                  <button
                    type="button"
                    className="text-link"
                    onClick={() => {
                      setQuery('');
                      setArea('');
                      setLetter('');
                    }}
                  >
                    Azzera filtri
                  </button>
                </>
              )}
            </p>
            {visibleKeys.length ? (
              <dl className="keyword-index">
                {visibleKeys.map((k) => (
                  <div key={k.name}>
                    <dt>{k.name}</dt>
                    <dd>
                      {[...k.chapters]
                        .filter((id) => !area || byId.get(id)?.area === area)
                        .map((id) => (
                          <a href={chapterPath(id)} key={id}>
                            {byId.get(id)?.title}
                          </a>
                        ))}
                    </dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="empty-state">Nessuna voce d’indice corrisponde ai filtri selezionati.</p>
            )}
          </>
        );
      })()}
    </div>
  );
}
