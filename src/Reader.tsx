import { Printer, Bookmark, Check, ExternalLink, FlaskConical, List, PanelRightClose, PanelRightOpen, Maximize2, X, NotebookPen } from 'lucide-react';
import { useEffect, useId, useMemo, useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { areas, areaPath, chapterPath, chapterSections, labPath, type Chapter, type Exercise } from './lib/catalog';
import type { StudyState } from './lib/projects';
import { Icon } from './ui';
import LessonWidget from './LessonWidget';
import ExerciseNotebook from './ExerciseNotebook';

function LessonFigure({ src, alt }: { src: string; alt: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const caption = useId();
  return <span className="lesson-figure" role="group" aria-labelledby={caption}>
    <button type="button" onClick={() => dialog.current?.showModal()} aria-label={'Ingrandisci figura: ' + alt}>
      <img src={src} alt={alt} loading="lazy" decoding="async"/><span aria-hidden="true"><Maximize2 size={16}/></span>
    </button>
    <span className="figure-caption" id={caption}>{alt}</span>
    <dialog className="figure-dialog" ref={dialog} aria-label={alt} onClick={e => { if(e.target === dialog.current) dialog.current.close(); }}>
      <span><button type="button" autoFocus className="button secondary" onClick={()=>dialog.current?.close()}><X size={16}/> Chiudi figura</button>
      <img src={src} alt={alt}/><span>{alt}</span></span>
    </dialog>
  </span>;
}
export function Markdown({ children }: { children: string }) {
  return <ReactMarkdown remarkPlugins={[remarkGfm, remarkMath]} rehypePlugins={[[rehypeKatex, { strict: 'ignore' }]]}
    components={{ img: ({ src, alt }) => typeof src === 'string' ? <LessonFigure src={src} alt={alt || 'Figura didattica'}/> : null, a: ({ children, href }) => <a href={href} target={href?.startsWith('http') ? '_blank' : undefined} rel="noreferrer">{children}</a> }}
  >{children}</ReactMarkdown>;
}
function ExerciseBlock({ entry, exercise, reviewed, onReview }: { entry:string; exercise: Exercise; reviewed: boolean; onReview: () => void }) {
  return <div className="exercise" id={exercise.id}>
    <h3>{exercise.title}</h3>
    <Markdown>{exercise.statement}</Markdown>
    <ExerciseNotebook entry={entry}/>
    {exercise.hint && <details><summary>Suggerimento</summary><h4 className="print-only">Suggerimento</h4><Markdown>{exercise.hint}</Markdown></details>}
    <details className="worked-solution"><summary>Mostra la soluzione</summary><h4 className="print-only">Soluzione</h4><Markdown>{exercise.solution}</Markdown>
      {exercise.verification && <><h4>Verifica</h4><Markdown>{exercise.verification}</Markdown></>}
      <button type="button" className="review-exercise" aria-pressed={reviewed} onClick={onReview}><Check size={15}/>{reviewed ? 'Ripassato' : 'Segna come ripassato'}</button>
    </details>
  </div>;
}
export default function Reader({ chapter, chapters, study, update, anchor, openSolution }: { openSolution?: boolean; anchor?: string; chapter: Chapter; chapters: Chapter[]; study: StudyState; update: (change: (state: StudyState) => StudyState) => void }) {
  const sections = useMemo(() => chapterSections(chapter.markdown), [chapter]);
  const exercises = sections.flatMap(s=>s.exercises ?? []);
  const exerciseSection = sections.find(s=>s.exercises?.length);
  const widgetSection = sections.find((section) => /^laboratorio\b/i.test(section.title))?.id;
  const area = areas.find((entry) => entry.id === chapter.area)!;
  const sameArea = chapters.filter((entry) => entry.area === chapter.area);
  const position = sameArea.findIndex((entry) => entry.id === chapter.id);
  const previous = sameArea[position - 1], next = sameArea[position + 1];
  const completed = study.completed.includes(chapter.id);
  const bookmarked = study.bookmarks.includes(chapter.id);
  const [outline, setOutline] = useState(true);
  const [printSolutions, setPrintSolutions] = useState(false);
  const printRoot = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let previous: Array<[HTMLDetailsElement,boolean]> = [];
    const prepare = () => {
      if (previous.length) return;
      const parts = printRoot.current?.querySelectorAll<HTMLDetailsElement>('.exercise details:not(.exercise-notebook),.chapter-sources');
      previous = Array.from(parts ?? [], part => [part, part.open]);
      for (const [part] of previous) part.open = part.classList.contains('chapter-sources') || printSolutions;
    };
    const restore = () => { for (const [part,open] of previous) part.open = open; previous = []; };
    window.addEventListener('beforeprint',prepare);
    window.addEventListener('afterprint',restore);
    return () => {window.removeEventListener('beforeprint',prepare);window.removeEventListener('afterprint',restore);restore();};
  },[printSolutions]);
  async function printChapter() {
    const illustrations = printRoot.current?.querySelectorAll<HTMLImageElement>('.lesson-figure > button img');
    await Promise.all(Array.from(illustrations ?? [], image => { image.loading='eager'; return image.decode().catch(()=>{}); }));
    await document.fonts.ready;
    window.print();
  }
  const [visibleSection,setVisibleSection] = useState(sections[0]?.id);
  useEffect(() => {
    const elements = sections.map(s => document.getElementById(s.id)).filter((el): el is HTMLElement => el !== null);
    let pending = 0;
    function measure() {
      pending = 0;
      const line = (document.querySelector('.topbar')?.getBoundingClientRect().bottom ?? 0) + 70;
      let active = elements[0];
      for (const element of elements) {
        if (element.getBoundingClientRect().top > line) break;
        active = element;
      }
      if (active) setVisibleSection(active.id);
    }
    function onScroll() { if (!pending) pending = requestAnimationFrame(measure); }
    onScroll();
    window.addEventListener('scroll',onScroll,{passive:true});
    return () => {window.removeEventListener('scroll',onScroll);cancelAnimationFrame(pending);};
  },[sections]);
  useEffect(() => {
    if (!anchor) return;
    const frame = requestAnimationFrame(() => {
      const target = document.getElementById(anchor);
      if (target) { const solution=target.querySelector<HTMLDetailsElement>('.worked-solution'); if (openSolution && solution) solution.open=true; target.scrollIntoView({ block: 'start' }); target.tabIndex = -1; target.focus({ preventScroll: true }); }
    });
    return () => cancelAnimationFrame(frame);
  }, [anchor, openSolution]);
  function toggle(field: 'completed' | 'bookmarks') {
    update((state) => ({ ...state, [field]: state[field].includes(chapter.id) ? state[field].filter((id) => id !== chapter.id) : [...state[field], chapter.id] }));
  }
  return <div ref={printRoot} data-theme={study.theme ?? 'chiaro'} className={'content-wrap reader-layout' + (!outline ? ' reader-single' : '')}>
    <div className="reader-main">
      <header className="reader-head">
        <div className="reader-tools"><a className="text-link" href={areaPath(chapter.area)}><Icon name="left" size={16}/>{area.short}</a>
          <div><select className="reading-size" value={study.theme ?? 'chiaro'} aria-label="Sfondo di lettura" onChange={e=>{const theme=e.target.value as StudyState['theme']; update(saved=>({...saved,theme}));}}><option value="chiaro">Carta chiara</option><option value="seppia">Carta calda</option></select><select className="reading-size" value={study.textSize ?? 'normale'} aria-label="Dimensione del testo" onChange={e=>{const textSize=e.target.value as StudyState['textSize']; update(saved=>({...saved,textSize}));}}><option value="normale">Testo normale</option><option value="grande">Testo grande</option><option value="ampio">Testo molto grande</option></select><button className="icon-button" type="button" aria-pressed={bookmarked} aria-label={bookmarked ? 'Rimuovi dai preferiti' : 'Aggiungi ai preferiti'} onClick={() => toggle('bookmarks')}><Bookmark size={19} fill={bookmarked ? 'currentColor' : 'none'}/></button>
            <button className="icon-button outline-toggle" type="button" aria-label={outline ? 'Nascondi indice del capitolo' : 'Mostra indice del capitolo'} onClick={() => setOutline(!outline)}>{outline ? <PanelRightClose size={19}/> : <PanelRightOpen size={19}/>}</button></div>
        </div>
        <p className="print-only">Matematica Applicata · Daniele Gabrovec · CC BY 4.0</p><h1>{chapter.title}</h1>
        <p>{chapter.summary}</p>
        <div className="reader-meta"><span>Capitolo {position + 1} di {sameArea.length}</span>{exerciseSection && <a className="text-link" href={chapterPath(chapter.id,exerciseSection.id)}><NotebookPen size={15}/>{exercises.length} esercizi</a>}{completed && <span><Check size={16}/> Completato</span>}</div>
      </header>
      <article className="chapter-prose" data-size={study.textSize}>
        <section className="objectives"><h2>Obiettivi</h2><ul>{chapter.objectives.map((objective) => <li key={objective}>{objective}</li>)}</ul></section>
        {chapter.prerequisites.length > 0 && <details className="prerequisites"><summary>Prerequisiti</summary><ul>{chapter.prerequisites.map((id) => <li key={id}><a href={chapterPath(id)}>{chapters.find((entry) => entry.id === id)?.title ?? id}</a></li>)}</ul></details>}
        {sections.map((section) => <section key={section.id} id={section.id}><h2>{section.title}</h2>
          {section.markdown && <Markdown>{section.markdown}</Markdown>}
          {chapter.lab && widgetSection === section.id && <LessonWidget chapter={chapter}/>}
          {section.exercises?.map(exercise => {
            const key = chapter.id + '/' + exercise.id;
            return <ExerciseBlock key={key} entry={key} exercise={exercise} reviewed={study.reviewed?.includes(key) ?? false} onReview={() => update(saved=>{
              const reviewed = saved.reviewed ?? [];
              return {...saved, reviewed: reviewed.includes(key) ? reviewed.filter(id=>id!==key) : [...reviewed,key]};
            })}/>;
          })}
        </section>)}
        {chapter.lab && !widgetSection && <LessonWidget chapter={chapter}/>}
        <details className="chapter-sources"><summary>Fonti e letture</summary><h2 className="print-only">Fonti e letture</h2><ul>{chapter.sources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer">{source.title} <ExternalLink size={13} aria-label="Link esterno"/></a></li>)}</ul></details>
      </article>
      <div className="chapter-practice-link"><NotebookPen size={19}/><div><strong>Allenati su questo capitolo</strong><p>Prova altre consegne, cambia i dati o prepara una scheda da stampare.</p></div><a className="button secondary" href={'#/pratica?capitolo='+chapter.id}>Apri le serie</a></div>
      <div className="chapter-print"><button className="button secondary" type="button" onClick={()=>void printChapter()}><Printer size={16}/> Stampa capitolo</button><label><input type="checkbox" checked={printSolutions} onChange={e=>setPrintSolutions(e.target.checked)}/> Includi suggerimenti e soluzioni</label></div>
      <footer className="chapter-footer">
        <button className={'button ' + (completed ? 'secondary' : 'primary')} type="button" onClick={() => toggle('completed')}><Check size={16}/>{completed ? 'Capitolo completato' : 'Segna come completato'}</button>
        <div className="chapter-pagination">
          {previous && <a href={chapterPath(previous.id)}><Icon name="left" size={18}/>{previous.title}</a>}
          {next && <a href={chapterPath(next.id)}>{next.title}<Icon name="right" size={18}/></a>}
        </div>
      </footer>
    </div>
    {outline && <aside className="reader-outline" aria-label="In questo capitolo">
      <div><List size={17}/> In questo capitolo</div>
      {sections.map((section) => <a key={section.id} aria-current={visibleSection===section.id ? 'location' : undefined} href={chapterPath(chapter.id, section.id)}>{section.title}</a>)}
      {chapter.lab && <a className="text-link" href={labPath(chapter.lab, chapter.preset)}><FlaskConical size={16}/> Apri laboratorio</a>}
    </aside>}
  </div>;
}
