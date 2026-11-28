import { renderToStaticMarkup } from 'react-dom/server'
import type { ReactNode } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import remarkMath from 'remark-math'
import rehypeKatex from 'rehype-katex'
import { labs, type Chapter, type areas } from '../src/lib/catalog'
import PracticePlot from '../src/practice/PracticePlot'
import type { ChapterBank, FamilyInfo } from '../src/practice/types'

export const assetOrigin = 'https://collana.invalid'
export const chapterLinkOrigin = 'https://indice-collana.invalid'
export const license = 'https://creativecommons.org/licenses/by/4.0/'
export const author = 'Daniele Gabrvoec'
const palette = { blue: '#19489f', teal: '#146757', violet: '#514298' }

export type Area = typeof areas[number]
export type Mode = 'Teoria' | 'Eserciziario'
export type Volume = { area: Area; number: number; mode: Mode; version: string; chapters: Chapter[]; exercises: number }
export type ChapterRef = { chapter: Chapter; volume: number }
export type GlossaryItem = { term: string; chapter: string; definition: string; example?: string }
type References = Map<string, ChapterRef>

export function publicLink(value?: string) {
  if (!value?.startsWith('https://') && !value?.startsWith('http://')) return undefined
  const url = new URL(value)
  if (url.username || url.password || !url.hostname.includes('.') ||
      /(^[0-9.]+$|[.](?:local|test|invalid|internal|lan|localhost)$)/i.test(url.hostname)) return undefined
  return url.href
}

export const chapterLink = (id: string) => chapterLinkOrigin + '/' + id
const roman = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI']

function Markdown({ children, area, refs }: { children: string; area: Area['id']; refs: References }) {
  return <ReactMarkdown remarkPlugins={[remarkGfm, remarkMath]}
    rehypePlugins={[[rehypeKatex, { strict: 'ignore', throwOnError: true }]]}
    components={{
      img: ({ src, alt }) => {
        if (!src?.startsWith('/figures/')) throw Error('Figura non locale nel testo: ' + src)
        return <span className="book-figure">
          <img src={assetOrigin + src} alt={alt || 'Figura didattica'}/>
          {alt && <span className="caption">{alt}</span>}
        </span>
      },
      a: ({ children: label, href }) => {
        const internalId = href?.match(/^#\/capitolo\/([^/?#]+)/)?.[1]
        const internal = internalId ? refs.get(internalId) : undefined
        const labId = href?.match(/^#\/laboratorio\/([^/?#]+)/)?.[1]
        if (internal) return internal.chapter.area === area
          ? <a href={chapterLink(internal.chapter.id)}>{label}</a>
          : <span>{label} <span className="xref">(vol. {roman[internal.volume - 1]})</span></span>
        if (labId) return <span>{label} <span className="xref">(laboratorio nell’app)</span></span>
        const external = publicLink(href)
        return external ? <a href={external}>{label}</a> : <span>{label}</span>
      },
    }}
  >{children}</ReactMarkdown>
}

function ChapterIntro({ volume, chapter, chapterNumber }: { volume: Volume; chapter: Chapter; chapterNumber: number }) {
  return <header className="chapter-head">
    <p className="eyebrow">{volume.mode} · Capitolo {chapterNumber}</p>
    <h1>{chapter.title}</h1>
    <p className="abstract">{chapter.summary}</p>
  </header>
}

export function TheoryChapter({ volume, chapter, chapterNumber, refs }: {
  volume: Volume; chapter: Chapter; chapterNumber: number; refs: References
}) {
  const prerequisites = chapter.prerequisites.map(id => refs.get(id)).filter(ref => ref !== undefined)
  const lab = labs.find(entry => entry.id === chapter.lab)
  return <article className="chapter theory">
    <ChapterIntro volume={volume} chapter={chapter} chapterNumber={chapterNumber}/>
    <aside className="objectives">
      <h2>Obiettivi del capitolo</h2>
      <ul>{chapter.objectives.map(item => <li key={item}>{item}</li>)}</ul>
      {prerequisites.length > 0 && <p><b>Prerequisiti</b> {prerequisites.map((ref, index) => <span key={ref.chapter.id}>
        {index > 0 && ' · '}{ref.chapter.area === chapter.area
          ? <a href={chapterLink(ref.chapter.id)}>{ref.chapter.title}</a>
          : <>{ref.chapter.title} (vol. {roman[ref.volume - 1]})</>}
      </span>)}</p>}
      {lab && <p><b>Laboratorio nell’app</b> {lab.title}</p>}
    </aside>
    <Markdown area={chapter.area} refs={refs}>{chapter.markdown}</Markdown>
    {chapter.sources.length > 0 && <section className="sources">
      <h2>Fonti e letture</h2>
      <ul>{chapter.sources.map(({ title, url }) => {
        const href = publicLink(url)
        return <li key={title}><span>{title}</span>{href && <a href={href}>{href}</a>}</li>
      })}</ul>
    </section>}
  </article>
}

export function PracticeChapter({ volume, chapter, chapterNumber, bank, families, refs }: {
  volume: Volume; chapter: Chapter; chapterNumber: number; bank: ChapterBank;
  families: Map<string, FamilyInfo>; refs: References
}) {
  const prose = { area: chapter.area, refs }
  return <article className="chapter practice">
    <ChapterIntro volume={volume} chapter={chapter} chapterNumber={chapterNumber}/>
    {bank.map(({ id, theory, problems }) => {
      const { title, level } = families.get(id)!
      return <section key={id} className="family">
        <div className="family-head">
          <p className="eyebrow">{level} · {problems.length} varianti</p>
          <h2>{title}</h2>
          <div className="method"><b>Richiamo di teoria</b><Markdown {...prose}>{theory}</Markdown></div>
        </div>
        {problems.map(({ statement, hint, solution, verification, plot }, i) => <section className="exercise" key={i}>
          <header><h3>Esercizio {String(i + 1).padStart(2, '0')}</h3><Markdown {...prose}>{statement}</Markdown></header>
          <h4>Suggerimento</h4><Markdown {...prose}>{hint}</Markdown>
          <h4>Svolgimento</h4><Markdown {...prose}>{solution}</Markdown>
          {plot && <PracticePlot plot={plot}/>}
          <h4>Verifica</h4><Markdown {...prose}>{verification}</Markdown>
        </section>)}
      </section>
    })}
  </article>
}

export function Cover({ volume }: { volume: Volume }) {
  const title = volume.area.title
  const count = volume.mode === 'Teoria'
    ? volume.chapters.length + ' capitoli'
    : volume.exercises.toLocaleString('it-IT') + ' esercizi svolti'
  return <main className="cover">
    <p className="eyebrow">Matematica applicata · Edizione {volume.version}</p>
    <div className="cover-main">
      <p className="cover-volume">Volume {roman[volume.number - 1]} · {volume.mode}</p>
      <h1>{title}</h1>
      <p className="cover-description">{volume.area.description}</p>
      <svg className="cover-mark" viewBox="0 0 600 202" role="img" aria-label="Reticolo di punti con quattro traiettorie">
        <defs><pattern id="reticolo" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.15" fill="currentColor" opacity=".43"/>
        </pattern></defs>
        <rect width="600" height="202" fill="url(#reticolo)"/>
        <path d="M2 170C105 174 135 130 208 129S339 162 406 91 525 33 598 34M2 130C88 120 126 159 208 150S324 68 406 63 524 107 598 82M2 77C85 105 145 102 208 70S328 48 406 120 504 161 598 132" stroke="currentColor" strokeWidth="2" fill="none" opacity=".65"/>
        <path d="M2 55L112 82l96-26 92 12 106 25 98 24 94-28" stroke="currentColor" fill="none" strokeDasharray="4 4" opacity=".55"/>
        <g fill="white" stroke="currentColor" strokeWidth="3">
          <circle cx="208" cy="129" r="5"/><circle cx="406" cy="91" r="5"/><circle cx="406" cy="63" r="5"/>
          <circle cx="504" cy="117" r="5"/><circle cx="208" cy="70" r="5"/>
        </g>
      </svg>
    </div>
    <div className="cover-bottom">
      <p className="cover-author">{author}</p>
      <p>{count} · <a href={license}>CC BY 4.0</a></p>
    </div>
  </main>
}

export type ContentsEntry = { title: string; id: string; number: number; page: number; exerciseCount?: number }
export function Contents({ volume, entries }: { volume: Volume; entries: ContentsEntry[] }) {
  return <main className="contents">
    <p className="eyebrow">Volume {roman[volume.number - 1]} · {volume.mode}</p>
    <h1>Indice</h1>
    <ol>{entries.map(entry => <li key={entry.id}>
      <a href={chapterLink(entry.id)}>
        <span className="chapter-index">{entry.number ? String(entry.number).padStart(2, '0') : 'A'}</span>
        <span>{entry.title}{entry.exerciseCount !== undefined && <small>{entry.exerciseCount} esercizi</small>}</span>
        <span className="page-index">{entry.page}</span>
      </a>
    </li>)}</ol>
    <div className="edition">
      <p>{volume.mode === 'Teoria'
        ? 'I capitoli comprendono spiegazioni, esempi, esercizi svolti e fonti. I riferimenti agli altri volumi indicano il numero del volume.'
        : 'Ogni famiglia inizia con un richiamo di teoria. Per ogni variante sono riportati consegna, suggerimento, svolgimento e verifica.'}</p>
      <p><strong>{author}</strong> · Edizione {volume.version}. Testi e figure originali con licenza <a href={license}>Creative Commons Attribuzione 4.0 Internazionale</a>.</p>
    </div>
  </main>
}

export function Glossary({ volume, entries, refs }: { volume: Volume; entries: GlossaryItem[]; refs: References }) {
  return <main className="chapter glossary">
    <header className="chapter-head">
      <p className="eyebrow">Appendice</p>
      <h1>Glossario</h1>
      <p className="abstract">Definizioni e applicazioni dei termini usati nel volume.</p>
    </header>
    {entries.map(entry => {
      const source = refs.get(entry.chapter)
      return <section key={entry.term} className="glossary-entry">
        <h2>{entry.term}</h2>
        <Markdown area={volume.area.id} refs={refs}>{entry.definition}</Markdown>
        {entry.example && <Markdown area={volume.area.id} refs={refs}>{entry.example}</Markdown>}
        {source && <p className="xref"><a href={chapterLink(source.chapter.id)}>{source.chapter.title}</a></p>}
      </section>
    })}
  </main>
}

export function html(element: ReactNode, title: string, volume: Volume) {
  return '<!doctype html>' + renderToStaticMarkup(<html lang="it">
    <head>
      <meta charSet="utf-8"/><title>{title}</title>
      <link rel="stylesheet" href={assetOrigin + '/assets/katex/katex.min.css'}/>
      <link rel="stylesheet" href={assetOrigin + '/assets/volumi.css'}/>
    </head>
    <body style={{ '--accent': palette[volume.area.color] } as React.CSSProperties}>{element}</body>
  </html>)
}
