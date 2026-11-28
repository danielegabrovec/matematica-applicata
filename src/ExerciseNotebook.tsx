import { useEffect, useRef, useState } from 'react';
import { NotebookPen } from 'lucide-react';
import { blank, getAttempt, setAttempt, type Attempt } from './lib/notebook';
import { checkAnswer, type AnswerCheck } from './lib/answers';
import checks from '../content/controlli.json';

const checkIndex: Record<string, AnswerCheck> = checks;
type Props = {entry:string; check?:AnswerCheck};
function AttemptEditor({ entry, check }: Props) {
  const [attempt, setLocal] = useState<Attempt>(blank);
  const [ready, setReady] = useState(false),
    [save, setSave] = useState('');
  const [feedback, setFeedback] = useState<ReturnType<typeof checkAnswer>>();
  const revision = useRef(0);
  const spec = check ?? checkIndex[entry];
  useEffect(() => {
    let active = true;
    getAttempt(entry)
      .then((saved) => {
        if (active) setLocal(saved);
      })
      .catch(() => {
        if (active) setSave('Archivio locale non disponibile.');
      })
      .finally(() => {
        if (active) setReady(true);
      });
    return () => {
      active = false;
    };
  }, [entry]);
  function write(field: keyof Attempt, value: string) {
    const serial = ++revision.current;
    setLocal((a) => ({ ...a, [field]: value }));
    if (field === 'answer') setFeedback(undefined);
    setSave('Salvataggio…');
    void setAttempt(entry, { [field]: value })
      .then(() => {
        if (serial === revision.current) setSave('Salvato sul dispositivo');
      })
      .catch(() => {
        if (serial === revision.current)
          setSave('Salvataggio non riuscito. Copia qui il tuo testo prima di uscire.');
      });
  }
  return (
    <div className="notebook-body">
      <label>
        I miei passaggi
        <textarea
          value={attempt.notes}
          disabled={!ready}
          maxLength={20000}
          rows={4}
          onChange={(e) => write('notes', e.target.value)}
          placeholder="Scrivi l’ipotesi, i passaggi e come controlleresti il risultato."
        />
      </label>
      {spec && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setFeedback(checkAnswer(attempt.answer, spec));
          }}
        >
          <label>
            {spec.prompt}
            <input
              type="text"
              maxLength={96}
              value={attempt.answer}
              disabled={!ready}
              onChange={(e) => write('answer', e.target.value)}
              placeholder="Numero o frazione"
            />
          </label>
          <small>
            {spec.tolerance !== undefined
              ? 'Tolleranza assoluta ±' + spec.tolerance.toLocaleString('it-IT') + '.'
              : 'Sono accettate frazioni equivalenti e scritture decimali esatte.'}
          </small>
          <button type="submit" className="button secondary" disabled={!ready || !attempt.answer.trim()}>
            Controlla il risultato
          </button>
          {feedback && (
            <p className={'answer-feedback ' + feedback} role="status">
              {feedback === 'correct'
                ? 'Risultato corretto. Confronta i tuoi passaggi con lo svolgimento.'
                : feedback === 'invalid'
                  ? 'Usa un numero (anche con virgola) o una frazione con denominatore diverso da zero.'
                  : 'Riprova. ' + spec.retry}
            </p>
          )}
        </form>
      )}
      <div className="notebook-footer">
        <small className="note-status">{save}</small>
        {(attempt.notes.trim() || attempt.answer.trim()) && (
          <button
            type="button"
            className="text-link"
            disabled={!ready}
            onClick={() => {
              const serial = ++revision.current;
              setLocal(blank);
              setFeedback(undefined);
              setSave('Rimozione…');
              void setAttempt(entry, blank)
                .then(() => {
                  if (serial === revision.current) setSave('Tentativo cancellato');
                })
                .catch(() => {
                  if (serial === revision.current) setSave('Impossibile aggiornare il quaderno locale.');
                });
            }}
          >
            Cancella tentativo
          </button>
        )}
      </div>
    </div>
  );
}
export default function ExerciseNotebook({ entry,check }: Props) {
  const [loaded, setLoaded] = useState(false);
  return (
    <details
      className="exercise-notebook"
      onToggle={(e) => {
        if (e.currentTarget.open) setLoaded(true);
      }}
    >
      <summary>
        <NotebookPen size={16} /> Prova nel quaderno
      </summary>
      {loaded && <AttemptEditor key={entry} entry={entry} check={check}/>}
    </details>
  );
}
