import { importAttempts, notebookEntries, type Attempt } from './lib/notebook';
import checks from '../content/controlli.json';
import Navigation from './practice/Navigation';
import { exportNotes } from './practice/notes';
import type { FamilyInfo } from './practice/types';
import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, BookOpen, Check, Download, FileText, Layers3, Network, NotebookPen, Route, Upload } from 'lucide-react';
import { areas, chapterPath, chapterSections, type Chapter } from './lib/catalog';
import { createStudyBackup, downloadFile, parseStudyBackup, type StudyState } from './lib/projects';
import { version } from '../package.json';

const EditorialSources = lazy(() => import('./EditorialSources'));

const paths = [
  {
    name: 'Fondamenti',
    icon: BookOpen,
    goal: 'Dai numeri al primo studio di funzione',
    ids: [
      'numeri-proporzioni',
      'equazioni-disequazioni',
      'funzioni-parabola',
      'rette-luoghi-piano',
      'successioni-limiti',
      'derivate-taylor',
      'integrali-serie',
    ],
  },
  {
    name: 'Informatica',
    icon: Network,
    goal: 'Dalla logica alla CPU',
    ids: [
      'logica-dimostrazioni',
      'induzione-combinatoria',
      'grafi-algoritmi',
      'binario-booleano',
      'stato-clock',
      'architettura-calcolatori',
      'indirizzi-stack-io',
    ],
  },
  {
    name: 'AI',
    icon: Layers3,
    goal: 'Dalle matrici alla classificazione',
    ids: [
      'matrici-gauss',
      'spazi-map-proiezioni',
      'eventi-bayes',
      'superfici-gradiente',
      'ottimizzazione-regressione',
      'pca-dimensioni',
      'classificazione-backprop',
    ],
  },
  {
    name: 'Robotica',
    icon: Route,
    goal: 'Dalle coordinate al controllo',
    ids: [
      'rette-luoghi-piano',
      'vettori-rette-piani',
      'matrici-gauss',
      'equazioni-dinamica',
      'riferimenti-rigidi',
      'cinematica-jacobiano',
      'traiettorie-controllo-stima',
    ],
  },
];

export function StudyPaths({ chapters, study }: { chapters: Chapter[]; study: StudyState }) {
  const [choice, choose] = useState(0);
  const path = paths[choice];
  const lessons = path.ids.map((id) => chapters.find((chapter) => chapter.id === id)!);
  const count = lessons.filter((chapter) => study.completed.includes(chapter.id)).length;
  return (
    <section className="path-panel" aria-label="Percorsi di studio">
      <div className="path-select" role="group" aria-label="Scegli il percorso">
        {paths.map((item, i) => (
          <button key={item.name} aria-pressed={i === choice} onClick={() => choose(i)}>
            <item.icon size={16} />
            {item.name}
          </button>
        ))}
      </div>
      <div className="path-body">
        <div>
          <h3>{path.goal}</h3>
          <p>
            {count} di {lessons.length} capitoli completati
          </p>
          <progress value={count} max={lessons.length} aria-label="Avanzamento nel percorso" />
        </div>
        <ol>
          {lessons.map((chapter, i) => (
            <li key={chapter.id}>
              <a href={chapterPath(chapter.id)}>
                <span>
                  {study.completed.includes(chapter.id) ? (
                    <Check size={15} aria-label="Completato" />
                  ) : (
                    i + 1
                  )}
                </span>
                {chapter.title}
                <ArrowRight size={14} />
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Workbook({ chapters, study, families }: { chapters: Chapter[]; study: StudyState;families:FamilyInfo[] }) {
  const [area, setArea] = useState('');
  const [query, setQuery] = useState('');
  const [review, setReview] = useState('tutti');
  const [illustrated, setIllustrated] = useState(false);
  const [numeric,setNumeric]=useState(false);
  const [notesOnly,setNotesOnly]=useState(false);
  const [book,setBook]=useState(new Map<string,Attempt>());
  const [bookIssue,setBookIssue]=useState(false);
  useEffect(()=>{let active=true;notebookEntries().then(entries=>{if(active)setBook(entries);}).catch(()=>{if(active)setBookIssue(true);});return ()=>{active=false;};},[]);
  const [page, setPage] = useState(0);
  const all = useMemo(
    () =>
      chapters.flatMap((chapter) =>
        chapterSections(chapter.markdown).flatMap((section) =>
          (section.exercises ?? []).map((ex) => ({
            title: ex.title.replace(/^Esercizio\s+\d+\s*[.·:—–-]?\s*/i, ''),
            anchor: ex.id,
            chapter,
            key: chapter.id + '/' + ex.id,
            visual: /!\[[^\]]+\]\(/.test(ex.solution + ' ' + (ex.verification ?? '')),
          })),
        ),
      ),
    [chapters],
  );
  const normalize = (s: string) =>
    s
      .normalize('NFD')
      .replace(/\p{Diacritic}/gu, '')
      .toLocaleLowerCase('it');
  const reviewed = new Set(study.reviewed);
  const words = normalize(query.trim()).split(/\s+/);
  const found = all.filter(
    (e) =>
      (!area || e.chapter.area === area) &&
      (!illustrated || e.visual) && (!numeric || Object.hasOwn(checks,e.key)) && (!notesOnly || book.has(e.key)) &&
      (review === 'tutti' || reviewed.has(e.key) === (review === 'ripassati')) &&
      words.every((w) =>
        normalize(e.title + ' ' + e.chapter.title + ' ' + e.chapter.aliases.join(' ')).includes(w),
      ),
  );
  const last = Math.max(0, Math.ceil(found.length / 20) - 1),
    current = Math.min(page, last);
  return (
    <div className="content-wrap catalog workbook">
      <header className="page-title">
        <h1>Eserciziario</h1>
        <p>
          {all.length} problemi dei capitoli e {families.reduce((sum,f)=>sum+f.size,0).toLocaleString('it-IT')} varianti in {families.length} serie. Qui trovi i problemi che accompagnano la teoria. Le serie offrono altra pratica sul metodo scelto.
        </p>
      </header>
      <Navigation page="capitoli"/><p className="study-guide-links"><a className="text-link" href="#/informazioni/prove-di-sintesi">Prove di sintesi per materia →</a><a className="text-link" href="#/informazioni/guida-studio">Guida allo studio e alla correzione →</a></p>
      <div className="work-filters">
        <label>
          Cerca un esercizio
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(0);
            }}
            placeholder="Titolo o argomento"
          />
        </label>
        <label>
          Materia
          <select
            value={area}
            onChange={(e) => {
              setArea(e.target.value);
              setPage(0);
            }}
          >
            <option value="">Tutte le materie</option>
            {areas.map((a) => (
              <option value={a.id} key={a.id}>
                {a.short}
              </option>
            ))}
          </select>
        </label>
        <label>
          Avanzamento
          <select
            value={review}
            onChange={(e) => {
              setReview(e.target.value);
              setPage(0);
            }}
          >
            <option value="tutti">Tutti</option>
            <option value="aperti">Da ripassare</option>
            <option value="ripassati">Ripassati</option>
          </select>
        </label>
        <label className="work-check">
          <input
            type="checkbox"
            checked={illustrated}
            onChange={(e) => {
              setIllustrated(e.target.checked);
              setPage(0);
            }}
          />
          Soluzione illustrata
        </label>
        <label className="work-check"><input type="checkbox" checked={numeric} onChange={e=>{setNumeric(e.target.checked);setPage(0);}}/>Controllo numerico</label>
        <label className="work-check"><input type="checkbox" checked={notesOnly} onChange={e=>{setNotesOnly(e.target.checked);setPage(0);}}/>Con i miei tentativi</label>
      </div>
      <p className="result-count" role="status">
        {found.length} {found.length === 1 ? 'esercizio' : 'esercizi'}
        {found.length > 20 && ' · Pagina ' + (current + 1) + ' di ' + (last + 1)}
        {(area || query || review !== 'tutti' || illustrated || numeric || notesOnly) && (
          <>
            {' · '}
            <button
              type="button"
              className="text-link"
              onClick={() => {
                setArea('');
                setQuery('');
                setReview('tutti');
                setIllustrated(false);
                setNumeric(false);
                setNotesOnly(false);
                setPage(0);
              }}
            >
              Azzera filtri
            </button>
          </>
        )}
      </p>
      {bookIssue && <p role="status">Quaderno locale non disponibile.</p>}
      {book.size>0 && <button type="button" className="button secondary export-notes" onClick={()=>{
        exportNotes(book,chapters,families);
      }}>Esporta i miei tentativi (.txt)</button>}
      <div className="work-results">
        {found.slice(current * 20, current * 20 + 20).map((e) => (
          <a href={chapterPath(e.chapter.id, e.anchor)} key={e.key}>
            {reviewed.has(e.key) ? <Check size={20} /> : <NotebookPen size={20} />}
            <span>
              <strong>{e.title}</strong>
              <small>{e.chapter.title}</small>
            </span>
            <span className="work-tags">
              {Object.hasOwn(checks, e.key) && <span className="figure-tag">Controllo</span>}
              {book.has(e.key) && <span className="figure-tag">Quaderno</span>}
              {e.visual && <span className="figure-tag">Illustrato</span>}
            </span>
            <ArrowRight size={16} />
          </a>
        ))}
      </div>
      {!found.length && <p>Nessun esercizio corrisponde ai filtri selezionati.</p>}
      {last > 0 && (
        <div className="work-pages">
          <button disabled={current === 0} onClick={() => setPage(current - 1)}>
            Precedente
          </button>
          <button disabled={current === last} onClick={() => setPage(current + 1)}>
            Successiva
          </button>
        </div>
      )}
    </div>
  );
}

const documents = [
  ['Software · MIT', 'licenze/LICENSE.txt'],
  ['Testi e figure · CC BY 4.0', 'licenze/LICENSE-CONTENUTI.txt'],
  ['Licenze delle dipendenze', 'third-party-notices.txt'],
] as const;
export function About({
  article,
  study,
  update,
}: {
  article?: string;
  study?: StudyState;
  update?: (change: (state: StudyState) => StudyState) => void;
}) {
  const [file, setFile] = useState('');
  const currentRequest = useRef(0);
  const [body, setBody] = useState('');
  const [error, setError] = useState('');
  const [backupStatus, setBackupStatus] = useState('');
  const backupInput = useRef<HTMLInputElement>(null);
  async function exportBackup() {
    if (!study) return;
    try {
      const entries = await notebookEntries();
      const payload = createStudyBackup(study, entries);
      downloadFile(
        'Matematica-Applicata-backup-studio.json',
        JSON.stringify(payload, null, 2),
        'application/json;charset=utf-8',
      );
      setBackupStatus(
        'Backup esportato: ' +
          study.completed.length +
          ' capitoli completati, ' +
          study.bookmarks.length +
          ' preferiti, ' +
          entries.size +
          ' appunti del quaderno.',
      );
    } catch {
      setBackupStatus('Impossibile leggere i dati locali per il backup.');
    }
  }
  async function restoreBackup(picked: File) {
    if (!update) return;
    try {
      if (picked.size > 5_000_000) throw new Error('Il file supera i 5 MB.');
      const parsed = parseStudyBackup(await picked.text());
      await importAttempts(parsed.notebook);
      update((current) => ({
        completed: [...new Set([...current.completed, ...parsed.study.completed])],
        bookmarks: [...new Set([...current.bookmarks, ...parsed.study.bookmarks])],
        reviewed: [...new Set([...(current.reviewed ?? []), ...(parsed.study.reviewed ?? [])])],
        lastChapter: parsed.study.lastChapter ?? current.lastChapter,
        textSize: parsed.study.textSize ?? current.textSize,
        theme: parsed.study.theme ?? current.theme,
      }));
      setBackupStatus(
        'Backup importato: uniti ' +
          parsed.study.completed.length +
          ' capitoli completati e ' +
          Object.keys(parsed.notebook).length +
          ' appunti.',
      );
    } catch (err) {
      setBackupStatus(err instanceof Error ? err.message : 'Impossibile importare il backup.');
    }
  }
  async function openFile(url: string) {
    const request = ++currentRequest.current;
    setFile(url);
    setBody('');
    setError('');
    try {
      const response = await fetch('./' + url);
      if (!response.ok) throw Error();
      const content = await response.text();
      if (request === currentRequest.current) setBody(content);
    } catch {
      if (request === currentRequest.current) setError('Impossibile aprire il testo della licenza.');
    }
  }
  return (
    <div className="content-wrap catalog about">
      <header className="page-title">
        <h1>Informazioni e licenze</h1>
        <p>Matematica Applicata · Edizione {version}</p>
      </header>
      <article>
        <h2>L’opera</h2>
        <p>
          Manuale e laboratori di <strong>Daniele Gabrovec</strong>. Gli indici editoriali e i programmi
          universitari citati nei capitoli hanno guidato la scelta degli argomenti. Le spiegazioni, le
          figure didattiche e gli esercizi sono originali.
        </p>
        <h2>Collana in PDF</h2>
        <p>Ogni materia ha un volume di teoria e un eserciziario con le serie risolte. Dopo aver scaricato e aperto l’archivio puoi leggere i PDF offline.</p>
        <p><a className="text-link" href={'https://github.com/danielegabrovec/matematica-applicata/releases/download/v'+version+'/Matematica-Applicata-'+version+'-Volumi-PDF.zip'} target="_blank" rel="noreferrer">Scarica i 22 volumi da GitHub</a></p>
        <h2>Il tuo spazio di studio</h2>
        <p>
          Preferiti, appunti, ripasso e progetti sono salvati in questo profilo sul dispositivo. Puoi esportare il quaderno dall’eserciziario, salvare un backup completo dello studio qui sotto e trasferire i progetti dal laboratorio. I collegamenti alle fonti esterne richiedono Internet.
        </p>
        {study && update && (
          <div className="backup-actions">
            <button type="button" className="button secondary" onClick={() => void exportBackup()}>
              <Download size={15} /> Esporta backup studio (.json)
            </button>
            <button type="button" className="button secondary" onClick={() => backupInput.current?.click()}>
              <Upload size={15} /> Importa backup studio (.json)
            </button>
            <input
              ref={backupInput}
              type="file"
              accept=".json,application/json"
              hidden
              onChange={(event) => {
                const picked = event.target.files?.[0];
                event.target.value = '';
                if (picked) void restoreBackup(picked);
              }}
            />
          </div>
        )}
        {backupStatus && (
          <p className="notice" role="status">
            {backupStatus}
          </p>
        )}
        <h2>Condizioni di riuso</h2>
        <p>
          Il codice originale è distribuito con licenza MIT. La licenza CC BY 4.0 si applica ai testi
          didattici e alle figure originali. Per riutilizzarli cita l’opera e l’autore, indica la licenza e
          segnala eventuali modifiche.
        </p>
        <div className="legal-buttons">
          {documents.map(([title, url]) => (
            <button key={url} className="button secondary" onClick={() => void openFile(url)}>
              <FileText size={15} />
              {title}
            </button>
          ))}
        </div>
        {file && (
          <div className="legal-text">
            <h3>{documents.find((d) => d[1] === file)?.[0]}</h3>
            {error ? <p role="alert">{error}</p> : <pre tabIndex={0}>{body || 'Apertura…'}</pre>}
          </div>
        )}
        <Suspense fallback={<p>Caricamento degli indici…</p>}>
          <EditorialSources active={article}/>
        </Suspense>
        <p>
          <a
            className="text-link"
            href="https://github.com/danielegabrovec/matematica-applicata"
            target="_blank"
            rel="noreferrer"
          >
            Repository e segnalazioni <ArrowRight size={15} />
          </a>
        </p>
      </article>
    </div>
  );
}
