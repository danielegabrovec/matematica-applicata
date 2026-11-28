import familyList from './generated/families.json';
import type {FamilyInfo} from './practice/types';
import { Sigma } from 'lucide-react';
import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { Bookmark, BookOpen, FlaskConical, FolderOpen, Info, Menu, MonitorCheck, NotebookPen, Trash2, X } from 'lucide-react';
import generated from './generated/chapters.json';
import { areas, labs, areaPath, chapterPath, labPath, type AreaId, type Chapter, type LabId } from './lib/catalog';
import { deleteProject, emptyStudy, listProjects, readStudy, storeStudy, type SavedProject, type StudyState } from './lib/projects';
import { HeroPlot, Icon, IconTile } from './ui';
import SearchDialog from './SearchDialog';
import { About, StudyPaths, Workbook } from './StudyLibrary';
import LabHost from './LabHost';

const Reader = lazy(() => import('./Reader'));
const chapters = generated as Chapter[];
const first = chapters.find((chapter) => chapter.id === 'numeri-proporzioni');
const exerciseCount = chapters.reduce((total, chapter) => total + (chapter.markdown.match(/^### Esercizio /gmi)?.length ?? 0), 0);

const families = familyList as FamilyInfo[];
const variantCount = families.reduce((sum,f)=>sum+f.size,0);
const PracticeLibrary = lazy(()=>import('./practice/PracticeLibrary'));
const PracticeReader = lazy(()=>import('./practice/PracticeReader'));
const Worksheet = lazy(()=>import('./practice/Worksheet'));
const NotebookPage = lazy(()=>import('./practice/NotebookPage'));
const Glossary=lazy(()=>import('./Glossary'));
const FormulaLibrary = lazy(() => import('./FormulaLibrary'));
function getRoute() {
  const [pathname, query] = (window.location.hash.replace(/^#\/?/, '') || 'home').split('?');
  const [page, id, detail] = pathname.split('/');
  return { page, id, detail, params: new URLSearchParams(query), key: window.location.hash };
}
function SectionHead({ title, href, action }: { title: string; href?: string; action?: string }) {
  return <div className="section-head"><h2>{title}</h2>{href && <a className="text-link" href={href}>{action}<Icon name="right" size={16}/></a>}</div>;
}
function AreaCard({ id, study }: { id: AreaId; study: StudyState }) {
  const area = areas.find((entry) => entry.id === id)!;
  const entries = chapters.filter((entry) => entry.area === id);
  const completed = entries.filter((entry) => study.completed.includes(entry.id)).length;
  return <a className="area-card" href={areaPath(id)}>
    <div className="area-card-top"><IconTile icon={area.icon} color={area.color}/><Icon className="card-arrow" name="right" size={18}/></div>
    <h3>{area.short}</h3><p>{area.description}</p>
    <div className="area-card-count">{entries.length} {entries.length === 1 ? 'capitolo' : 'capitoli'}{completed > 0 && <span><Icon name="complete" size={13}/> {completed} {completed === 1 ? 'completato' : 'completati'}</span>}</div>
  </a>;
}
function LabCards() {
  return <div className="lab-cards">{labs.map((entry) => <a className="lab-card" href={labPath(entry.id)} key={entry.id}>
    <IconTile icon={entry.icon} color={entry.color}/><div><h3>{entry.title}</h3><p>{entry.description}</p></div><Icon className="card-arrow" name="chevron" size={18}/>
  </a>)}</div>;
}
function Home({ study }: { study: StudyState }) {
  const resume = chapters.find((entry) => entry.id === study.lastChapter);
  const completedCount = study.completed.length;
  const reviewedCount = study.reviewed?.length ?? 0;
  const bookmarkCount = study.bookmarks.length;
  return <div className="content-wrap home">
    <section className="hero">
      <div className="hero-copy"><span className="hero-label"><BookOpen size={16}/> Manuale interattivo di Daniele Gabrovec</span>
        <h1>La matematica,<br/>da esplorare.</h1>
        <p>{chapters.length} capitoli e {labs.length} laboratori, dalle frazioni al controllo di un robot. {exerciseCount} problemi di capitolo e {variantCount.toLocaleString('it-IT')} varianti con svolgimento.</p>
        <div className="hero-actions">
          <a className="button hero-main" href={resume ? chapterPath(resume.id) : first ? chapterPath(first.id) : '#/indice'}>{resume ? 'Riprendi lo studio' : 'Inizia dalle basi'}<Icon name="right" size={18}/></a>
          <a className="button hero-alt" href={labPath('graph', 'copertina')}><Icon name="activity" size={17}/> Esplora in 3D</a>
        </div>
      </div>
      <div className="hero-illustration"><HeroPlot/><a className="hero-caption" href={labPath('graph', 'copertina')}><span/> Superfici e curve di livello<Icon name="chevron" size={13}/></a></div>
    </section>
    {(completedCount > 0 || reviewedCount > 0 || bookmarkCount > 0) && (
      <section className="study-progress-bar" aria-label="Riepilogo dello studio">
        <div><strong>{completedCount}</strong><span>su {chapters.length} capitoli completati</span></div>
        <div><strong>{reviewedCount}</strong><span>{reviewedCount === 1 ? 'esercizio ripassato' : 'esercizi ripassati'}</span></div>
        <div><a className="text-link" href="#/preferiti"><strong>{bookmarkCount}</strong> {bookmarkCount === 1 ? 'preferito' : 'preferiti'}</a></div>
        <a className="text-link" href="#/quaderno">Apri il quaderno <Icon name="right" size={15}/></a>
      </section>
    )}
    <section className="home-section"><SectionHead title="Percorso di studio" href="#/indice" action="Vedi l’indice completo"/>
      <StudyPaths chapters={chapters} study={study}/>
    </section>
    <section className="home-section"><SectionHead title="Laboratori" href="#/laboratori" action="Tutti i laboratori"/><LabCards/></section>
  </div>;
}
function ChapterList({ title, summary, entries, study, back }: { title: string; summary?: string; entries: Chapter[]; study: StudyState; back?: string }) {
  return <div className="content-wrap catalog">
    {back && <a className="text-link" href={back}><Icon name="left" size={16}/> Indice completo</a>}
    <header className="page-title"><h1>{title}</h1>{summary && <p>{summary}</p>}</header>
    {entries.length ? <div className="chapter-list">{entries.map((chapter, index) => <a key={chapter.id} href={chapterPath(chapter.id)} className="chapter-row">
      <span className="chapter-number">{String(index + 1).padStart(2, '0')}</span>
      <span><strong>{chapter.title}</strong><span>{chapter.summary}</span></span>
      {study.completed.includes(chapter.id) ? <Icon name="complete" size={20}/> : <Icon name="chevron" size={19}/>}</a>)}</div>
      : <p className="empty-state">{title === 'Preferiti' ? 'Apri un capitolo e aggiungilo ai preferiti per ritrovarlo qui.' : 'I capitoli di quest’area saranno disponibili al prossimo aggiornamento.'}</p>}
  </div>;
}
function Projects() {
  const [items, setItems] = useState<SavedProject[] | null>(null);
  const [kindFilter, setKindFilter] = useState('');
  const [query, setQuery] = useState('');
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [error, setError] = useState(false);
  useEffect(() => {
    let live = true;
    listProjects().then((projects) => { if (live) setItems(projects); }).catch(() => { if (live) setError(true); });
    return () => { live = false; };
  }, []);
  async function remove(id: string) {
    try {
      await deleteProject(id);
      setItems((prev) => prev ? prev.filter((item) => item.id !== id) : prev);
      setConfirmId(null);
    } catch {
      setError(true);
    }
  }
  const needle = query.trim().toLocaleLowerCase('it');
  const visible = (items ?? []).filter((project) =>
    (!kindFilter || project.kind === kindFilter) &&
    (!needle || (project.name || 'progetto senza nome').toLocaleLowerCase('it').includes(needle)),
  );
  return <div className="content-wrap catalog"><header className="page-title"><h1>I miei progetti</h1><p>Costruzioni e calcoli salvati su questo dispositivo.</p></header>
    {error ? <p role="status">Impossibile leggere l’archivio dei progetti.</p> : !items ? <p className="muted">Caricamento…</p>
      : items.length ? <>
        <div className="work-filters project-filters">
          <label>Cerca progetto<input type="search" value={query} placeholder="Nome del progetto…" onChange={(e) => setQuery(e.target.value)}/></label>
          <label>Laboratorio<select value={kindFilter} onChange={(e) => setKindFilter(e.target.value)}>
            <option value="">Tutti i laboratori</option>
            {labs.map((l) => <option key={l.id} value={l.id}>{l.title}</option>)}
          </select></label>
        </div>
        <p className="result-count" role="status">{visible.length === 1 ? '1 progetto' : visible.length + ' progetti'}{(kindFilter || needle) ? ' su ' + items.length : ''}</p>
        {visible.length ? <div className="chapter-list">{visible.map((project) => <div className="project-row" key={project.id}>
          <a className="chapter-row" href={labPath(project.kind, project.preset) + '?progetto=' + project.id}>
            <FolderOpen size={20}/><span><strong>{project.name || 'Progetto senza nome'}</strong><span>{labs.find((lab) => lab.id === project.kind)?.title} · {new Date(project.updated).toLocaleDateString('it-IT')}</span></span><Icon name="chevron" size={18}/>
          </a>
          {confirmId === project.id ? <div className="project-confirm">
            <button type="button" className="button primary" onClick={() => void remove(project.id)}>Elimina</button>
            <button type="button" className="button secondary" onClick={() => setConfirmId(null)}>Annulla</button>
          </div> : <button type="button" className="icon-button project-delete" aria-label={'Elimina ' + (project.name || 'progetto')} title="Elimina progetto" onClick={() => setConfirmId(project.id)}><Trash2 size={17}/></button>}
        </div>)}</div> : <p className="empty-state">Nessun progetto corrisponde ai filtri selezionati.</p>}
      </>
      : <div className="empty-state"><p>Apri un laboratorio per creare il tuo primo progetto.</p><a className="button primary" href="#/laboratori">Vai ai laboratori<Icon name="right" size={17}/></a></div>}
  </div>;
}

export default function App() {
  const [route, setRoute] = useState(getRoute);
  const [study, setStudy] = useState<StudyState>(emptyStudy);
  const [ready, setReady] = useState(false);
  const [studyIssue, setStudyIssue] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const latest = useRef(study);
  const chapter = route.page === 'capitolo' ? chapters.find((entry) => entry.id === route.id) : undefined;
  const area = areas.find((entry) => entry.id === (chapter?.area ?? route.id));
  const lab = route.page === 'laboratorio' ? labs.find((entry) => entry.id === route.id) : undefined;
  const home = route.page === 'home';
  const practicePages=['esercizi','pratica','scheda','quaderno'];
  const series=route.page==='pratica'&&route.id?families.find(f=>f.id===route.id):undefined;
  const number=Number(route.detail??1);
  const practiceChapter=series&&chapters.find(c=>c.id===series.chapter);
  const inLabs = route.page === 'laboratori' || !!lab;
  const go = useCallback((href: string) => { if (location.hash !== href) location.hash = href; else setRoute(getRoute()); }, []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);
  useEffect(() => {
    function locationChanged() { setRoute(getRoute()); setMobileOpen(false); }
    function shortcut(event: KeyboardEvent) { if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); setSearchOpen((value) => !value); } }
    window.addEventListener('hashchange', locationChanged);
    window.addEventListener('keydown', shortcut);
    return () => {window.removeEventListener('hashchange', locationChanged); window.removeEventListener('keydown', shortcut);};
  }, []);
  useEffect(() => {
    let live = true;
    readStudy().then((saved) => { if (live) { latest.current = saved; setStudy(saved); } })
      .catch(() => { if (live) setStudyIssue(true); }).finally(() => { if (live) setReady(true); });
    return () => { live = false; };
  }, []);
  const update = useCallback((change: (state: StudyState) => StudyState) => {
    if (!ready) return;
    const next = change(latest.current);
    latest.current = next;
    setStudy(next);
    void storeStudy(next).catch(() => setStudyIssue(true));
  }, [ready]);
  useEffect(() => {
    if (chapter && ready && latest.current.lastChapter !== chapter.id) update((saved) => ({ ...saved, lastChapter: chapter.id }));
  }, [chapter, ready, update]);
  const crumb = chapter ? chapter.title : lab ? lab.title : series ? series.title : area && route.page === 'indice' ? area.short :
    ({ home: 'Panoramica', indice: 'Indice completo', laboratori: 'Laboratori', preferiti: 'Preferiti', progetti: 'I miei progetti', esercizi: 'Eserciziario', pratica:'Serie di allenamento', scheda:'Schede di prova', quaderno:'Il mio quaderno', formulario: 'Formulario', glossario:'Glossario e indice analitico', informazioni: 'Informazioni e licenze' }[route.page] ?? 'Biblioteca');
  useEffect(() => {
    const title = home ? '' : (route.page === 'indice' && area ? area.title : crumb);
    document.title = (title ? title + ' · ' : '') + 'Matematica Applicata';
    const frame = requestAnimationFrame(() => {
      if (!(chapter && route.detail) && !(route.page === 'informazioni' && route.id)) window.scrollTo(0, 0);
    });
    return () => cancelAnimationFrame(frame);
  }, [route, chapter, lab, area, home, crumb]);
  return <div className="app-shell">
    <a className="skip-link" href="#main-content" onClick={(e) => {e.preventDefault(); document.getElementById('main-content')?.focus();}}>Vai al contenuto</a>
    {mobileOpen && <button className="side-overlay" aria-label="Chiudi menu" onClick={() => setMobileOpen(false)}/>}
    <aside className={'sidebar' + (mobileOpen ? ' mobile-open' : '')} aria-label="Navigazione principale">
      <a className="brand" href="#/" aria-label="Matematica Applicata, panoramica"><span className="brand-icon"><SigmaMark/></span><span>Matematica<small>Applicata</small></span></a>
      <button type="button" onClick={() => setMobileOpen(false)} className="icon-button mobile-close" aria-label="Chiudi menu"><X size={20}/></button>
      <nav className="side-nav">
        <a className={home ? 'selected' : ''} aria-current={home ? 'page' : undefined} href="#/"><Icon name="layout" size={19}/> Panoramica</a>
        <a className={route.page === 'indice' && !area ? 'selected' : ''} aria-current={route.page === 'indice' && !area ? 'page' : undefined} href="#/indice"><BookOpen size={19} strokeWidth={1.75}/> Indice completo</a>
        <a className={practicePages.includes(route.page) ? 'selected' : ''} aria-current={practicePages.includes(route.page) ? 'page' : undefined} href="#/esercizi"><NotebookPen size={18}/> Eserciziario</a>
        <a className={route.page === 'formulario' ? 'selected' : ''} aria-current={route.page === 'formulario' ? 'page' : undefined} href="#/formulario"><Sigma size={18}/> Formulario</a>
        <a className={inLabs ? 'selected' : ''} aria-current={inLabs ? 'page' : undefined} href="#/laboratori"><FlaskConical size={18} strokeWidth={1.75}/> Laboratori</a>
      </nav>
      <div className="side-label">Materie</div>
      <nav className="area-nav" aria-label="Materie">{areas.map((entry) => <a className={area?.id === entry.id ? 'selected' : ''} aria-current={area?.id === entry.id ? 'page' : undefined} key={entry.id} href={areaPath(entry.id)}>
        <Icon name={entry.icon} size={17}/><span>{entry.short}</span>{area?.id === entry.id && <Icon name="chevron" className="side-chevron" size={14}/>}</a>)}</nav>
      <div className="side-bottom">
        <nav className="side-nav" aria-label="Dati locali">
          <a className={route.page === 'preferiti' ? 'selected' : ''} aria-current={route.page === 'preferiti' ? 'page' : undefined} href="#/preferiti"><Bookmark size={17} strokeWidth={1.75}/> Preferiti</a>
          <a className={route.page === 'progetti' ? 'selected' : ''} aria-current={route.page === 'progetti' ? 'page' : undefined} href="#/progetti"><FolderOpen size={17} strokeWidth={1.75}/> I miei progetti</a>
        </nav>
        <div className="offline"><MonitorCheck size={16}/><span>Disponibile offline</span><a href="#/informazioni" className="info-link" aria-label="Informazioni e licenze" title="Informazioni e licenze"><Info size={17}/></a></div>
      </div>
    </aside>
    <div className="app-main">
      <header className="topbar"><div className="breadcrumbs">
        <button type="button" onClick={() => setMobileOpen(!mobileOpen)} className="icon-button mobile-menu" aria-label="Apri menu" aria-expanded={mobileOpen}><Menu size={22}/></button>
        <a className="breadcrumb-root" href="#/">{inLabs ? 'Spazio di lavoro' : 'Biblioteca'}</a><Icon name="chevron" size={14}/><span>{crumb}</span>
      </div><button className="global-search" type="button" onClick={() => setSearchOpen(true)}><Icon name="search" size={18}/><span>Cerca argomenti, formule, esercizi…</span><kbd>Ctrl K</kbd></button></header>
      <main id="main-content" tabIndex={-1}>
        {studyIssue && <p className="content-wrap notice" role="status">Il salvataggio dei progressi non è disponibile su questo dispositivo.</p>}
        {home ? <Home study={study}/> : chapter ? <Suspense fallback={<div className="content-wrap muted">Apertura del capitolo…</div>}><Reader key={chapter.id} chapter={chapter} chapters={chapters} study={study} update={update} anchor={route.detail} openSolution={route.params.get('soluzione') === '1'}/></Suspense>
          : lab ? <LabHost key={route.key} kind={lab.id as LabId} preset={route.detail} id={route.params.get('progetto') ?? undefined} fresh={route.params.get('nuovo') === '1'} navigate={go}/>
          : route.page === 'indice' && area ? <ChapterList title={area.title} summary={area.description} entries={chapters.filter((entry) => entry.area === area.id)} study={study} back="#/indice"/>
          : route.page === 'indice' ? <div className="content-wrap catalog"><header className="page-title"><h1>Indice completo</h1><p>{areas.length} materie per studiare dalle basi e ritrovare i concetti quando servono.</p><a className="text-link" href="#/glossario">Consulta il glossario e l’indice analitico →</a></header><div className="area-cards">{areas.map(({id}) => <AreaCard key={id} id={id} study={study}/>)}</div></div>
          : route.page === 'laboratori' ? <div className="content-wrap catalog"><header className="page-title"><h1>Laboratori</h1><p>Costruisci modelli, osserva i risultati e salva il tuo lavoro.</p></header><LabCards/></div>
          : route.page==='glossario'? <Suspense fallback={<p className="content-wrap">Apertura del glossario…</p>}><Glossary key={route.key} chapters={chapters} initial={route.params.get('q')??''}/></Suspense>
          : route.page === 'formulario' ? <Suspense fallback={<p className="content-wrap">Apertura del formulario…</p>}><FormulaLibrary chapters={chapters}/></Suspense>
          : route.page==='pratica' && !route.id ? <Suspense fallback={<p className="content-wrap">Apertura delle serie…</p>}><PracticeLibrary key={route.key} families={families} chapters={chapters} params={route.params} study={study}/></Suspense>
          : series && practiceChapter && Number.isInteger(number) && number>=1 && number<=series.size ? <Suspense fallback={<p className="content-wrap">Apertura dell’esercizio…</p>}><PracticeReader key={route.key} family={series} n={number} chapter={practiceChapter} showSolution={route.params.get('soluzione')==='1'} study={study} update={update}/></Suspense>
          : route.page==='scheda' ? <Suspense fallback={<p className="content-wrap">Apertura delle schede…</p>}><Worksheet key={route.key} chapters={chapters} families={families} params={route.params}/></Suspense>
          : route.page==='quaderno' ? <Suspense fallback={<p className="content-wrap">Apertura del quaderno…</p>}><NotebookPage chapters={chapters} families={families}/></Suspense>
          : route.page === 'esercizi' ? <Workbook chapters={chapters} study={study} families={families}/>
          : route.page === 'informazioni' ? <About article={route.id} study={study} update={update}/>
          : route.page === 'preferiti' ? <ChapterList title="Preferiti" entries={chapters.filter((entry) => study.bookmarks.includes(entry.id))} study={study}/>
          : route.page === 'progetti' ? <Projects/>
          : <div className="content-wrap catalog"><h1>Pagina non disponibile</h1><a className="text-link" href="#/indice">Vai all’indice <Icon name="right" size={17}/></a></div>}
      </main>
    </div>
    <SearchDialog open={searchOpen} close={closeSearch} go={go}/>
  </div>;
}
function SigmaMark() {
  return <svg viewBox="0 0 32 32" width="26" height="26" fill="none" aria-hidden="true">
    <path d="M23 7H9l7 9-7 9h14" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M3.5 16h7m11 0h7" stroke="currentColor" strokeWidth="1.1" strokeDasharray="1 2" strokeLinecap="round" opacity=".58"/>
  </svg>;
}
