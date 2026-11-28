import { useEffect, useState } from 'react';
import type { Chapter } from '../lib/catalog';
import { Markdown } from '../Reader';
import { FilterFields } from './PracticeLibrary';
import Navigation from './Navigation';
import PracticePlot from './PracticePlot';
import { loadBank, practiceCode, practicePath, sortForSheet, type Pick } from './library';
import type { FamilyInfo, Problem } from './types';

type SheetItem = Pick & { problem: Problem };
const counts = [4, 8, 12, 20];
export default function Worksheet({
  chapters,
  families,
  params,
}: {
  chapters: Chapter[];
  families: FamilyInfo[];
  params: URLSearchParams;
}) {
  const initial = chapters.find((c) => c.id === params.get('capitolo'));
  const [area, setArea] = useState(initial?.area ?? params.get('materia') ?? ''),
    [chapter, setChapter] = useState(initial?.id ?? ''),
    [level, setLevel] = useState(params.get('livello') ?? '');
  const [count, setCount] = useState(
    counts.includes(Number(params.get('numero'))) ? Number(params.get('numero')) : 8,
  );
  const [seed, setSeed] = useState(params.get('seme') ?? '1'),
    [message, setMessage] = useState(''),
    [sheet, setSheet] = useState<SheetItem[]>([]),
    [solutions, setSolutions] = useState(false);
  useEffect(() => {
    const raw = params.get('seme');
    if (!raw) return;
    let alive = true;
    if (!/^\d{1,10}$/.test(raw) || Number(raw) > 4294967295) {
      setMessage('Il seme deve essere un intero tra 0 e 4294967295.');
      return;
    }
    const selection = families.filter(
      (f) =>
        (!params.get('materia') || f.area === params.get('materia')) &&
        (!params.get('capitolo') || f.chapter === params.get('capitolo')) &&
        (!params.get('livello') || f.level === params.get('livello')),
    );
    const size = Number(params.get('numero')) || 8;
    const draw = sortForSheet(selection, Number(raw), counts.includes(size) ? size : 8);
    Promise.all(
      draw.map(async (p) => {
        const family = (await loadBank(p.family.chapter)).find((f) => f.id === p.family.id);
        if (!family) throw Error('Serie mancante.');
        return { ...p, problem: family.problems[p.number - 1] };
      }),
    )
      .then((rows) => {
        if (alive) {
          setSheet(rows);
          setMessage(rows.length ? '' : 'Nessuna serie per la combinazione scelta.');
        }
      })
      .catch(() => {
        if (alive) setMessage('Impossibile caricare la scheda.');
      });
    return () => {
      alive = false;
    };
  }, [params, families]);
  function build(value: string) {
    if (!/^\d{1,10}$/.test(value) || Number(value) > 4294967295) {
      setMessage('Il seme deve essere un intero tra 0 e 4294967295.');
      return;
    }
    const query = new URLSearchParams({ seme: value, numero: String(count) });
    if (area) query.set('materia', area);
    if (chapter) query.set('capitolo', chapter);
    if (level) query.set('livello', level);
    setMessage('');
    location.hash = '#/scheda?' + query.toString();
  }
  return (
    <div className="content-wrap catalog worksheet">
      <header className="page-title">
        <h1>Schede di prova</h1>
        <p className="sheet-description">
          Scegli le materie e il numero di quesiti. Con lo stesso seme e gli stessi filtri ottieni la stessa
          prova in questa edizione.
        </p>
      </header>
      <Navigation page="schede" />
      <form
        className="practice-filters"
        onSubmit={(e) => {
          e.preventDefault();
          build(seed);
        }}
      >
        <FilterFields {...{ chapters, area, setArea, chapter, setChapter, level, setLevel }} />
        <label>
          Numero di quesiti
          <select value={count} onChange={(e) => setCount(Number(e.target.value))}>
            {counts.map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </label>
        <label>
          Seme della scheda
          <input
            value={seed}
            maxLength={10}
            inputMode="numeric"
            onChange={(e) => setSeed(e.target.value)}
          />
        </label>
        <div className="sheet-actions">
          <button className="button primary">Genera scheda</button>
          <button
            type="button"
            className="button secondary"
            onClick={() => {
              const key = String(crypto.getRandomValues(new Uint32Array(1))[0]);
              setSeed(key);
              build(key);
            }}
          >
            Estrai nuova scheda
          </button>
        </div>
      </form>
      {message && <p role="status">{message}</p>}
      {sheet.length > 0 && (
        <>
          <div className="sheet-toolbar">
            <label>
              <input type="checkbox" checked={solutions} onChange={(e) => setSolutions(e.target.checked)} />{' '}
              Includi svolgimenti e verifiche
            </label>
            <button className="button secondary" onClick={() => window.print()}>
              Stampa scheda
            </button>
          </div>
          <p className="sheet-id">
            Matematica Applicata · Daniele Gabrovec · CC BY 4.0 · Seme {params.get('seme')} · {sheet.length}{' '}
            quesiti
          </p>
          <div className="chapter-prose sheet-paper">
            {sheet.map((item, i) => (
              <section key={item.family.id + '-' + item.number}>
                <small>
                  {item.family.level} · {chapters.find((c) => c.id === item.family.chapter)?.title}
                </small>
                <h2>
                  {i + 1}. {item.family.title}
                </h2>
                <Markdown>{item.problem.statement}</Markdown>
                <a className="sheet-open text-link" href={practicePath(item.family.id, item.number)}>
                  Apri nel quaderno
                </a>
                {solutions && (
                  <div className="sheet-key">
                    <h3>Svolgimento</h3>
                    <Markdown>{item.problem.solution}</Markdown>
                    {item.problem.plot && <PracticePlot plot={item.problem.plot} />}
                    <h3>Verifica</h3>
                    <Markdown>{item.problem.verification}</Markdown>
                  </div>
                )}
                <p className="practice-code">{practiceCode(item.family.id, item.number)}</p>
              </section>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
