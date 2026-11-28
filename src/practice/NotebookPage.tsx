import { useEffect, useState } from 'react';
import { Trash2 } from 'lucide-react';
import { deleteAttempt, notebookEntries, type Attempt } from '../lib/notebook';
import { exportNotes, labelNotes } from './notes';
import { type Chapter } from '../lib/catalog';
import { tokenize } from '../lib/search';
import type { FamilyInfo } from './types';
import Navigation from './Navigation';

export default function NotebookPage({
  chapters,
  families,
}: {
  chapters: Chapter[];
  families: FamilyInfo[];
}) {
  const [notes, setNotes] = useState(new Map<string, Attempt>()),
    [query, setQuery] = useState(''),
    [ready, setReady] = useState(false),
    [error, setError] = useState(false);
  useEffect(() => {
    let live = true;
    notebookEntries()
      .then((data) => {
        if (live) setNotes(data);
      })
      .catch(() => {
        if (live) setError(true);
      })
      .finally(() => {
        if (live) setReady(true);
      });
    return () => {
      live = false;
    };
  }, []);
  const labeled = labelNotes(notes, chapters, families);
  const words = tokenize(query);
  const visible = labeled.filter((e) => {
    if (!words.length) return true;
    const text = tokenize([e.chapter, e.title, e.note.notes, e.note.answer].join(' '));
    return words.every((w) => text.some((t) => t.includes(w)));
  });
  async function removeEntry(key: string) {
    try {
      await deleteAttempt(key);
      setNotes((prev) => {
        const next = new Map(prev);
        next.delete(key);
        return next;
      });
    } catch {
      setError(true);
    }
  }
  return (
    <div className="content-wrap catalog">
      <header className="page-title">
        <h1>Il mio quaderno</h1>
        <p>
          Ritrova i tentativi che hai scritto accanto ai problemi dei capitoli e alle varianti di
          allenamento.
        </p>
      </header>
      <Navigation page="quaderno" />
      {error ? (
        <p role="alert">Impossibile aprire gli appunti locali.</p>
      ) : !ready ? (
        <p role="status">Apertura del quaderno…</p>
      ) : !notes.size ? (
        <p>Per iniziare, apri un esercizio e scegli «Prova nel quaderno».</p>
      ) : (
        <>
          <div className="practice-list-head">
            <label className="notebook-search">
              Filtra appunti
              <input
                type="search"
                value={query}
                placeholder="Cerca nel quaderno…"
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
            <button type="button" className="button secondary" onClick={() => exportNotes(notes, chapters, families)}>
              Esporta i miei tentativi (.txt)
            </button>
          </div>
          <p role="status">
            {visible.length === 1 ? '1 tentativo salvato' : visible.length + ' tentativi salvati'}
            {query.trim() && ' su ' + notes.size}
          </p>
          {visible.length ? (
            <div className="series-list">
              {visible.map((e) => (
                <article key={e.key} className="notebook-card">
                  <div className="notebook-card-head">
                    <small>{e.chapter}</small>
                    <button
                      type="button"
                      className="icon-button"
                      aria-label={'Elimina tentativo per ' + e.title}
                      title="Elimina tentativo"
                      onClick={() => void removeEntry(e.key)}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                  <h2>{e.href ? <a href={e.href}>{e.title}</a> : e.title}</h2>
                  {e.note.notes && <p className="note-preview">{e.note.notes}</p>}
                  {e.note.answer && <p>Risposta numerica · {e.note.answer}</p>}
                </article>
              ))}
            </div>
          ) : (
            <p className="empty-state">Nessun appunto corrisponde alla ricerca.</p>
          )}
        </>
      )}
    </div>
  );
}
