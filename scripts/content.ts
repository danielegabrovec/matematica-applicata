import glossary from '../content/glossario.json';
import {buildPractice} from './practice';
import cards from '../content/formulario.json';
import controls from '../content/controlli.json';
import { readAnswer } from '../src/lib/answers';
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import katex from 'katex';
import { parse } from 'yaml';
import { z } from 'zod';
import { areas, labs, chapterPath, chapterSections, labPath, type Chapter } from '../src/lib/catalog';
import { newSearch, type SearchDocument } from '../src/lib/search';

const id = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const text = z.string().trim().min(1);
const meta = z.object({
  id, title: text, summary: text, order: z.number().nonnegative(),
  area: z.enum(areas.map((area) => area.id)), prerequisites: z.array(id),
  aliases: z.array(text), objectives: z.array(text).nonempty(),
  sources: z.array(z.object({ title: text, url: z.url({ protocol: /^https?$/ }) })).nonempty(),
  lab: z.enum(labs.map((lab) => lab.id)).optional(), preset: id.optional(),
});
const root = join(process.cwd(), 'content');
const draft = process.argv.includes('--draft');
const chapters: Chapter[] = [];
const issues: string[] = [];
const formulasOf = (body: string) => [...body.matchAll(/(?<!\\)\$\$([\s\S]+?)\$\$|(?<!\\)\$([^$\r\n]+?)\$/g)].map((match) => match[1] ?? match[2]);
for (const area of areas) {
  let entries: string[];
  try { entries = readdirSync(join(root, area.id)); }
  catch { entries = []; }
  for (const entry of entries.filter((name) => name.endsWith('.md'))) {
    try {
      const file = readFileSync(join(root, area.id, entry), 'utf8').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
      const front = file.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
      if (!front) throw new Error('Metadati YAML mancanti');
      const metadata = meta.parse(parse(front[1]));
      if (metadata.area !== area.id) throw new Error('La materia non corrisponde alla cartella');
      const markdown = front[2].trim();
      for (const [, alt, image] of markdown.matchAll(/!\[([^\]]*)\]\(([^)]+)\)/g)) {
        if (!alt.trim() || !/^\/figures\/[a-z0-9-]+\.svg$/.test(image) || !existsSync(join('public', image.slice(1))))
          throw new Error('Figura priva di descrizione, mancante o percorso non valido: ' + image);
      }
      const sections = chapterSections(markdown);
      const exercises = sections.flatMap((section) => section.exercises ?? []);
      if (sections.length < 3 || !exercises.length || exercises.some((exercise) => !exercise.solution || !exercise.statement))
        throw new Error('Servono teoria e ogni esercizio deve avere testo e soluzione');
      if (!draft && exercises.some(exercise => !exercise.hint || !exercise.verification)) throw new Error('Ogni esercizio richiede suggerimento e verifica');
      if (new Set(exercises.map((exercise) => exercise.id)).size !== exercises.length) throw new Error('ID degli esercizi duplicati');
      if (metadata.preset && !metadata.lab) throw new Error('Il preset richiede un laboratorio');
      for (const formula of formulasOf(markdown)) katex.renderToString(formula.trim(), { throwOnError: true, strict: 'error' });
      chapters.push({ ...metadata, markdown });
    } catch (error) {
      issues.push(area.id + '/' + entry + ' — ' + (error instanceof Error ? error.message : String(error)));
    }
  }
  if (!draft && !chapters.some((chapter) => chapter.area === area.id)) issues.push('Area priva di capitoli — ' + area.id);
}
const byId = new Map(chapters.map((chapter) => [chapter.id, chapter]));
if (byId.size !== chapters.length) issues.push('ID capitolo duplicato');
function cyclic(id: string, visited: Set<string>): boolean {
  if (visited.has(id)) return true;
  return byId.get(id)?.prerequisites.some((next) => cyclic(next, new Set([...visited, id]))) ?? false;
}
for (const chapter of chapters) {
  for (const prerequisite of chapter.prerequisites) if (!byId.has(prerequisite) && !draft) issues.push(chapter.id + ' — prerequisito mancante ' + prerequisite);
  for (const [, destination, anchor] of chapter.markdown.matchAll(/\]\(#\/capitolo\/([a-z0-9-]+)(?:\/([a-z0-9-]+))?\)/g)) {
    const target = byId.get(destination);
    if (draft && !target) continue;
    const sections = target && chapterSections(target.markdown);
    if (!sections || (anchor && !sections.some((section) => section.id === anchor || section.exercises?.some((exercise) => exercise.id === anchor))))
      issues.push(chapter.id + ' — riferimento non valido ' + destination + (anchor ? '/' + anchor : ''));
  }
  if (cyclic(chapter.id, new Set())) issues.push(chapter.id + ' — ciclo nei prerequisiti');
}
const referenceSchema = z.object({id, title:text, chapter:id, section:id, tex:text, meaning:text, conditions:text, example:text, aliases:text});
const exerciseKeys = new Set(chapters.flatMap(ch => chapterSections(ch.markdown).flatMap(sec => (sec.exercises ?? []).map(ex => ch.id+'/'+ex.id))));
if (new Set(cards.map(card => card.id)).size !== cards.length) issues.push('ID duplicato nel formulario');
for (const card of cards) {
  try {
    referenceSchema.parse(card);
    const ch = byId.get(card.chapter);
    if ((!draft || ch) && !chapterSections(ch?.markdown ?? '').some(section => section.id === card.section)) throw Error('Sezione mancante');
    katex.renderToString(card.tex, {throwOnError:true, strict:'error'});
  } catch(error) { issues.push('Formulario '+card.id+' — '+String(error)); }
}
for (const [key, check] of Object.entries(controls)) {
  const ok = z.object({prompt:text, value:text, retry:text, tolerance:z.number().positive().optional()}).safeParse(check);
  if (!ok.success || !readAnswer(check.value) || (!draft && !exerciseKeys.has(key))) issues.push('Controllo numerico non valido — '+key);
}
if (issues.length) {
  for (const issue of issues) console.error(issue);
  process.exit(1);
}
chapters.sort((a, b) => areas.findIndex((area) => area.id === a.area) - areas.findIndex((area) => area.id === b.area)
  || a.order - b.order || a.title.localeCompare(b.title, 'it'));
const documents: SearchDocument[] = labs.map((lab) => ({
  id: lab.id, href: labPath(lab.id), title: lab.title, body: lab.description,
  aliases: lab.title, preview: lab.description, type: 'Laboratorio', context: 'Laboratori',
}));
const clean = (source: string) => source.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[#*$`|]/g, '').replace(/\s+/g, ' ').trim();
for (const chapter of chapters) {
  const base = { area: chapter.area, context: areas.find((area) => area.id === chapter.area)?.short ?? '' };
  const aliases = chapter.aliases.join(' ');
  documents.push({ ...base, id: chapter.id, href: chapterPath(chapter.id), type: 'Capitolo', title: chapter.title,
    aliases, body: chapter.objectives.join(' ') + ' ' + chapter.summary, preview: chapter.summary });
  for (const section of chapterSections(chapter.markdown)) {
    const key = chapter.id + '/' + section.id;
    const href = chapterPath(chapter.id, section.id);
    if (section.markdown) {
      documents.push({ ...base, id: key, href, type: /definizion/i.test(section.title) ? 'Definizione' : 'Teoria',
        title: section.title, aliases, body: clean(section.markdown), preview: clean(section.markdown).slice(0, 154) });
      for (const [i, image] of [...section.markdown.matchAll(/!\[([^\]]+)\]\([^)]+\)/g)].entries()) {
        documents.push({ ...base, id: key + '/figura-' + i, href, type: 'Figura', title: section.title,
          aliases, body: image[1], preview: image[1] });
      }
      const formulas = formulasOf(section.markdown);
      if (formulas.length) documents.push({ ...base, id: key + '/formule', href, type: 'Formula', title: section.title,
        aliases, body: formulas.join(' '), preview: 'Formule in ' + chapter.title });
    }
    for (const exercise of section.exercises ?? []) {
      const target = chapterPath(chapter.id, exercise.id);
      const alt = [...(exercise.solution+' '+(exercise.verification ?? '')).matchAll(/!\[([^\]]+)\]\([^)]+\)/g)].map(match=>match[1]);
      if (alt.length) documents.push({ ...base, id: key + '/' + exercise.id + '/figure', href: target+'?soluzione=1',
        type:'Figura',title:exercise.title,aliases:'diagramma grafico figura '+aliases,body:alt.join(' '),preview:'Figura nello svolgimento · '+chapter.title });
      documents.push({ ...base, id: key + '/' + exercise.id, href: target, type: 'Esercizio', title: exercise.title,
        aliases: '', body: clean(exercise.statement), preview: clean(exercise.statement).slice(0, 154) },
      { ...base, id: key + '/' + exercise.id + '/soluzione', href: target + '?soluzione=1', type: 'Soluzione',
        aliases: '', title: exercise.title, body: clean(exercise.solution), preview: 'Svolgimento disponibile nel capitolo' });
    }
  }
}
for (const card of cards) {
  const chapter = byId.get(card.chapter);
  if (!chapter) continue;
  const common = {href:chapterPath(chapter.id, card.section), title:card.title, aliases:card.aliases+' '+card.tex,
    area:chapter.area, context:'Formulario · '+chapter.title};
  documents.push({...common,id:'formula/'+card.id,type:'Formula',body:card.tex+' '+card.conditions,preview:card.conditions},
    {...common,id:'definizione/'+card.id,type:'Definizione',body:card.meaning,preview:card.meaning});
}
const headings = new Set<string>();
for(const item of glossary){
  const chapter=byId.get(item.chapter);
  if(!chapter||!item.term.trim()||!item.example.trim()||!item.definition.trim()||headings.has(item.term))throw Error('Voce di glossario non valida: '+item.term);
  headings.add(item.term);
  documents.push({id:'glossario/'+item.term,href:'#/glossario?q='+encodeURIComponent(item.term),area:chapter.area,
    type:'Definizione',context:'Glossario',aliases:chapter.aliases.join(' '),title:item.term,body:item.definition,preview:item.definition});
}
const validatedFormula = new Set<string>();
buildPractice(chapters, documents, body => {
  for (const raw of formulasOf(body)){
    const tex=raw.trim();
    if(validatedFormula.has(tex))continue;
    katex.renderToString(tex,{throwOnError:true,strict:'error'});validatedFormula.add(tex);
  }
}, draft);
const index = newSearch();
index.addAll(documents);
mkdirSync('src/generated', { recursive: true });
mkdirSync('public', { recursive: true });
writeFileSync('src/generated/chapters.json', JSON.stringify(chapters));
writeFileSync('public/search-index.json', JSON.stringify(index));
console.log(chapters.length + ' capitoli e ' + documents.length + ' riferimenti di ricerca verificati.');
