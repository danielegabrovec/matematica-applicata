import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { copyFile, mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises'
import { availableParallelism, tmpdir } from 'node:os'
import { basename, dirname, extname, join, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium, type Page } from '@playwright/test'
import type { ReactNode } from 'react'
import { areas, slug, type Chapter } from '../src/lib/catalog'
import type { ChapterBank, FamilyInfo } from '../src/practice/types'
import { Contents, Cover, Glossary, PracticeChapter, TheoryChapter, assetOrigin, html,
  type ChapterRef, type ContentsEntry, type GlossaryItem, type Mode, type Volume } from './volumi-layout'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const pathFromRoot = (...parts: string[]) => join(root, ...parts)
const read = <T,>(path: string): T => JSON.parse(readFileSync(path, 'utf8').replace(/^\uFEFF/, ''))
const chapterData = pathFromRoot('src', 'generated', 'chapters.json')
const familyData = pathFromRoot('src', 'generated', 'families.json')
const glossaryData = pathFromRoot('content', 'glossario.json')
const version = read<{ version: string }>(pathFromRoot('package.json')).version
const outputDirectory = pathFromRoot('release', 'volumi')
const downstream = pathFromRoot('scripts', 'volumi-merge.py')
const python = process.env.MATEMATICA_VOLUMI_PYTHON || (process.platform === 'win32' ? 'python.exe' : 'python3')
const browserChannel = process.env.MATEMATICA_VOLUMI_BROWSER || (process.platform === 'win32' ? 'msedge' : 'chrome')
const modes: Mode[] = ['Teoria', 'Eserciziario']

type Part = { path: string; id: string; title: string; number: number; exercises: number; pages: number }
type PrintJob = { path: string; volume: Volume; title: string; content: ReactNode; expectedPlots?: number }
type BookPlan = { volume: Volume; title: string; cover: string; index: string; output: string; parts: Part[]; footer: string }
type Sample = typeof areas[number]['id']

function modeFor(arg?: string): Mode[] {
  if (arg === undefined) return modes
  if (arg === 'teoria') return ['Teoria']
  if (arg === 'eserciziari') return ['Eserciziario']
  throw Error('Usa --mode=teoria oppure --mode=eserciziari')
}

function options() {
  const args = process.argv.slice(2)
  const sample = args.find(arg => arg.startsWith('--sample='))?.slice('--sample='.length) as Sample | undefined
  const mode = args.find(arg => arg.startsWith('--mode='))?.slice('--mode='.length)
  if (args.some(arg => !arg.startsWith('--sample=') && !arg.startsWith('--mode='))) {
    throw Error('Opzioni disponibili: --sample=area, --mode=teoria e --mode=eserciziari')
  }
  if (sample && !areas.some(area => area.id === sample)) throw Error('Area campione inesistente: ' + sample)
  return { sample, selectedModes: modeFor(mode) }
}

function fileName(volume: Pick<Volume, 'number' | 'area' | 'mode'>) {
  return String(volume.number).padStart(2, '0') + '-' + slug(volume.area.title) + '-' + volume.mode.toLowerCase() + '.pdf'
}

function pythonRun(mode: string, manifest: string, silent = false): string {
  const result = execFileSync(python, [downstream, mode, manifest], {
    cwd: root, encoding: 'utf8', stdio: silent ? ['ignore', 'pipe', 'inherit'] : 'inherit',
  })
  return result || ''
}

function checkDependencies() {
  try {
    execFileSync(python, ['-c', 'import pypdf, reportlab'], { stdio: 'ignore' })
  } catch {
    throw Error('Servono Python 3 con pypdf e reportlab. Imposta MATEMATICA_VOLUMI_PYTHON oppure installa i due pacchetti.')
  }
}

const assetDirs = new Map([
  ['/assets/katex/', pathFromRoot('node_modules', 'katex', 'dist')],
  ['/assets/source-sans-3/', pathFromRoot('node_modules', '@fontsource-variable', 'source-sans-3', 'files')],
  ['/assets/stix/', pathFromRoot('node_modules', '@fontsource', 'stix-two-text', 'files')],
  ['/figures/', pathFromRoot('public', 'figures')],
])
const types = new Map([
  ['.css', 'text/css; charset=utf-8'], ['.woff2', 'font/woff2'], ['.woff', 'font/woff'],
  ['.ttf', 'font/ttf'], ['.svg', 'image/svg+xml'], ['.png', 'image/png'], ['.jpg', 'image/jpeg'],
])

function assetPath(requested: string) {
  if (requested === '/assets/volumi.css') return pathFromRoot('scripts', 'volumi.css')
  for (const [prefix, folder] of assetDirs) {
    if (!requested.startsWith(prefix)) continue
    const path = resolve(folder, decodeURIComponent(requested.slice(prefix.length)))
    if (path.startsWith(folder + sep) && existsSync(path)) return path
  }
  return undefined
}

async function sizeMathematics(page: Page) {
  return page.evaluate(async () => {
    await document.fonts.ready
    await Promise.all(Array.from(document.images, image => image.decode()))
    const range = document.createRange()
    const pageWidth = document.documentElement.clientWidth
    const minScale = 0.66
    document.querySelectorAll('.katex-mathml').forEach(node => node.setAttribute('aria-hidden', 'true'))
    document.querySelectorAll('.katex-html').forEach(node => node.removeAttribute('aria-hidden'))
    document.querySelectorAll<HTMLElement>('.katex-display').forEach(display => {
      const equation = display.querySelector('.katex-html')
      if (!equation) return
      range.selectNodeContents(equation)
      const width = range.getBoundingClientRect().width
      const available = display.getBoundingClientRect().width - 2
      if (width > available) display.style.fontSize = Math.max(minScale, available / width) * 100 + '%'
    })
    document.querySelectorAll<HTMLElement>('table').forEach(table => {
      const width = table.getBoundingClientRect().width
      if (width > pageWidth) {
        const size = parseFloat(getComputedStyle(table).fontSize)
        table.style.fontSize = size * Math.max(minScale, (pageWidth - 2) / width) + 'px'
      }
    })
    const wide = Array.from(document.querySelectorAll<HTMLElement>('.katex-html'))
      .map(node => {
        range.selectNodeContents(node)
        return [node.getBoundingClientRect(), range.getBoundingClientRect().width] as const
      })
      .filter(([box, width]) => box.x + width > pageWidth + 3)
    if (document.querySelector('.katex-error')) throw Error('Formula non renderizzata')
    return { overflowing: wide.length, plots: document.querySelectorAll('figure.practice-plot svg').length }
  })
}

async function renderer() {
  const browser = await chromium.launch({ channel: browserChannel, headless: true })
  const context = await browser.newContext({ viewport: { width: 657, height: 975 }, locale: 'it-IT' })
  const cache = new Map<string, Buffer>()
  const pending = new Map<string, string>()
  await context.route('**/*', async route => {
    const request = new URL(route.request().url())
    if (request.origin !== assetOrigin) return route.abort('blockedbyclient')
    const document = pending.get(request.pathname)
    if (document !== undefined) return route.fulfill({ body: document, contentType: 'text/html; charset=utf-8' })
    const file = assetPath(request.pathname)
    const contentType = file ? types.get(extname(file)) : undefined
    if (!file || !contentType) return route.fulfill({ status: 404 })
    if (!cache.has(file)) cache.set(file, readFileSync(file))
    return route.fulfill({ body: cache.get(file)!, contentType })
  })
  let total = 0
  const print = async (jobs: PrintJob[]) => {
    let next = 0
    let completed = 0
    const parallel = Math.min(4, availableParallelism(), jobs.length)
    await Promise.all(Array.from({ length: parallel }, async () => {
      const page = await context.newPage()
      await page.emulateMedia({ media: 'print' })
      try {
        while (next < jobs.length) {
          const job = jobs[next++]
          const key = '/pagina/' + (++total)
          pending.set(key, html(job.content, job.title, job.volume))
          try {
            await page.goto(assetOrigin + key, { waitUntil: 'load' })
            const report = await sizeMathematics(page)
            if (report.overflowing) console.warn('Controllare formule larghe in ' + job.title + ' (' + report.overflowing + ')')
            if (job.expectedPlots !== undefined && report.plots !== job.expectedPlots) {
              throw Error('Numero di grafici inatteso: ' + report.plots + ' anziché ' + job.expectedPlots)
            }
            await page.pdf({ path: job.path, preferCSSPageSize: true, printBackground: true, outline: true, tagged: true })
          } catch (error) {
            throw new Error(job.title + ': ' + String(error), { cause: error })
          } finally {
            pending.delete(key)
          }
          completed += 1
          if (completed % 10 === 0 || completed === jobs.length) console.log('Impaginate ' + completed + '/' + jobs.length + ' sezioni PDF')
        }
      } finally {
        await page.close()
      }
    }))
  }
  return { print, close: () => browser.close() }
}

function loadGlossary(): GlossaryItem[] {
  if (!existsSync(glossaryData)) return []
  const value = read<GlossaryItem[]>(glossaryData)
  if (!Array.isArray(value)) throw Error('Formato del glossario non riconosciuto')
  return [...value].sort((a, b) => a.term.localeCompare(b.term, 'it'))
}

function selectChapters(items: Chapter[], sample?: Sample) {
  if (!sample) return items
  const preferred = items.find(chapter => chapter.id === 'dipendenze-cammini-negativi' || chapter.id === 'circuiti-analogici')
  const illustrated = preferred || items.find(chapter => chapter.markdown.includes('/figures/')) || items[0]
  const second = items.find(chapter => chapter !== illustrated)
  return [illustrated, second].filter((chapter): chapter is Chapter => Boolean(chapter))
}

async function createPlans(staging: string, sample: Sample | undefined, selectedModes: Mode[]) {
  const chapters = read<Chapter[]>(chapterData)
  const families = new Map(read<FamilyInfo[]>(familyData).map(family => [family.id, family]))
  const refs = new Map<string, ChapterRef>(chapters.map(chapter => [chapter.id, {
    chapter, volume: areas.findIndex(area => area.id === chapter.area) + 1,
  }]))
  const glossary = loadGlossary()
  const banks = new Map<string, ChapterBank>()
  const renderJobs: PrintJob[] = []
  const plans: BookPlan[] = []
  const releaseArea = areas.filter(area => !sample || area.id === sample)
  for (const area of releaseArea) {
    const areaChapters = [...chapters.filter(chapter => chapter.area === area.id)].sort((a, b) => a.order - b.order)
    const selected = selectChapters(areaChapters, sample)
    if (selectedModes.includes('Eserciziario')) {
      for (const chapter of selected) {
        const path = pathFromRoot('public', 'pratica', chapter.id + '.json')
        const fullBank = read<ChapterBank>(path)
        for (const group of fullBank) {
          const family = families.get(group.id)
          if (!family || family.chapter !== chapter.id || group.problems.length !== family.size) {
            throw Error('Dati incoerenti nella famiglia ' + group.id + ' del capitolo ' + chapter.id)
          }
        }
        const expected = [...families.values()].filter(family => family.chapter === chapter.id)
        if (expected.length < 2 || new Set(fullBank.map(group => group.id)).size !== expected.length) {
          throw Error('Banca incompleta per il capitolo ' + chapter.id)
        }
        banks.set(chapter.id, sample ? fullBank.map(group => ({ ...group, problems: group.problems.slice(0, 3) })) : fullBank)
      }
    }
    for (const mode of selectedModes) {
      if (!selected.length) throw Error('Nessun capitolo nell’area ' + area.id)
      const number = areas.indexOf(area) + 1
      const count = (chapter: Chapter) => (banks.get(chapter.id) ?? []).reduce((sum, group) => sum + group.problems.length, 0)
      const volume: Volume = { area, number, mode, version, chapters: selected, exercises: selected.reduce((sum, chapter) => sum + count(chapter), 0) }
      const stem = fileName(volume).slice(0, -4)
      const title = 'Matematica applicata · ' + area.title + ' · ' + mode
      const plan: BookPlan = {
        volume, title, output: join(staging, fileName(volume)), footer: 'MATEMATICA APPLICATA   /   Vol. ' + number + '   /   ' + mode,
        cover: join(staging, stem + '-copertina.pdf'), index: join(staging, stem + '-indice.pdf'), parts: [],
      }
      for (const [i, chapter] of selected.entries()) {
        const path = join(staging, stem + '-' + chapter.id + '.pdf')
        const chapterNumber = i + 1
        const props = { volume, chapter, chapterNumber, refs }
        const content = mode === 'Teoria'
          ? <TheoryChapter {...props}/>
          : <PracticeChapter {...props} bank={banks.get(chapter.id)!} families={families}/>
        const expectedPlots = mode === 'Eserciziario'
          ? banks.get(chapter.id)!.flatMap(group => group.problems).filter(problem => problem.plot).length
          : undefined
        renderJobs.push({ path, volume, title: chapter.title, content, expectedPlots })
        plan.parts.push({ path, id: chapter.id, title: chapter.title, number: chapterNumber, exercises: mode === 'Eserciziario' ? count(chapter) : 0, pages: 0 })
      }
      const terms = glossary.filter(term => selected.some(chapter => chapter.id === term.chapter))
      if (mode === 'Teoria' && terms.length) {
        const id = 'glossario-' + area.id
        const path = join(staging, stem + '-glossario.pdf')
        plan.parts.push({ path, id, title: 'Glossario', number: 0, exercises: 0, pages: 0 })
        renderJobs.push({ path, volume, title: 'Glossario · ' + area.title, content: <Glossary volume={volume} entries={terms} refs={refs}/> })
      }
      plans.push(plan)
    }
  }
  if (!sample && selectedModes.includes('Eserciziario') && plans.reduce((n, plan) => n + (plan.volume.mode === 'Eserciziario' ? plan.volume.exercises : 0), 0) <= 5000) {
    throw Error('La collana completa deve superare 5.000 varianti. Rigenera il corpus con npm run content.')
  }
  return { plans, renderJobs }
}

async function build() {
  const { sample, selectedModes } = options()
  checkDependencies()
  const staging = await mkdtemp(join(tmpdir(), 'matematica-volumi-'))
  console.log('Impostazione temporanea ' + staging)
  let success = false
  try {
    const { plans, renderJobs } = await createPlans(staging, sample, selectedModes)
    const browser = await renderer()
    try {
      await browser.print(renderJobs)
      const countManifest = join(staging, 'pagine.json')
      await writeFile(countManifest, JSON.stringify(renderJobs.map(job => job.path)), 'utf8')
      const counts: Record<string, number> = JSON.parse(pythonRun('counts', countManifest, true))
      const covers: PrintJob[] = []
      for (const plan of plans) {
        let nextPage = 3
        const entries: ContentsEntry[] = []
        for (const part of plan.parts) {
          part.pages = counts[part.path]
          if (!part.pages) throw Error('Parte non impaginata ' + part.id)
          entries.push({ id: part.id, title: part.title, number: part.number, page: nextPage, exerciseCount: part.exercises || undefined })
          nextPage += part.pages
        }
        covers.push(
          { path: plan.cover, volume: plan.volume, title: plan.title, content: <Cover volume={plan.volume}/> },
          { path: plan.index, volume: plan.volume, title: plan.title + ' · Indice', content: <Contents volume={plan.volume} entries={entries}/> },
        )
      }
      await browser.print(covers)
    } finally {
      await browser.close()
    }
    const assembleManifest = join(staging, 'volumi.json')
    await writeFile(assembleManifest, JSON.stringify(plans.map(({ volume, ...plan }) => ({ ...plan, mode: volume.mode }))), 'utf8')
    pythonRun('assemble', assembleManifest)
    if (sample) {
      console.log('PDF del campione: ' + staging)
      return
    }
    await mkdir(outputDirectory, { recursive: true })
    for (const plan of plans) await copyFile(plan.output, join(outputDirectory, basename(plan.output)))
    const allPaths = areas.flatMap((area, i) => modes.map(mode => join(outputDirectory, fileName({ area, number: i + 1, mode }))))
    if (allPaths.every(existsSync)) {
      const zip = join(staging, 'Matematica-Applicata-' + version + '-Volumi-PDF.zip')
      const zipManifest = join(staging, 'zip.json')
      await writeFile(zipManifest, JSON.stringify({ zip, pdfs: allPaths }), 'utf8')
      pythonRun('zip', zipManifest)
      await copyFile(zip, dirname(outputDirectory) + sep + basename(zip))
      console.log('Archivio verificato con 22 PDF: ' + basename(zip))
    }
    console.log('Pubblicati in locale ' + plans.length + ' PDF in release/volumi/')
    success = true
  } finally {
    if (success && dirname(resolve(staging)) === resolve(tmpdir()) && /^matematica-volumi-[a-z0-9]+$/i.test(basename(staging))) {
      await rm(staging, { recursive: true, force: true })
    }
  }
}

build().catch(error => {
  console.error(error)
  process.exitCode = 1
})
