import { useEffect, useState } from 'react';
import { notebookEntries, type Attempt } from '../lib/notebook';
import { exportNotes, labelNotes } from './notes';
import { type Chapter } from '../lib/catalog';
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
          <button className="button secondary" onClick={() => exportNotes(notes, chapters, families)}>
            Esporta i miei tentativi (.txt)
          </button>
          <div className="series-list">
            {labelNotes(notes, chapters, families).map((e) => (
              <article key={e.key}>
                <small>{e.chapter}</small>
                <h2>{e.href ? <a href={e.href}>{e.title}</a> : e.title}</h2>
                {e.note.notes && <p className="note-preview">{e.note.notes}</p>}
                {e.note.answer && <p>Risposta numerica · {e.note.answer}</p>}
              </article>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
