import { openDB, type DBSchema } from 'idb';
import { version } from '../../package.json';
import { labs, type LabId } from './catalog';

export interface LabProps {
  preset?: string; project: unknown;
  onProjectChange: (project: unknown) => void;
  onValidate: (validator: (value: unknown) => boolean) => void;
}
export type ProjectEnvelope = {
  schemaVersion: 1; engineVersion: string; type: 'matematica-applicata'; kind: LabId;
  conventions: { coordinateSystem: 'right-handed'; length: 'm'; angle: 'rad' }; model: unknown;
};
export const engineVersion = version;
export function projectEnvelope(kind: LabId, model: unknown): ProjectEnvelope {
  return { schemaVersion: 1, engineVersion, type: 'matematica-applicata', kind,
    conventions: { coordinateSystem: 'right-handed', length: 'm', angle: 'rad' }, model };
}
export function parseProject(value: string, kind: LabId, validate: (value: unknown) => boolean): unknown {
  if (value.length > 5_000_000) throw new Error('Il file supera la dimensione massima di 5 MB.');
  let input;
  try { input = JSON.parse(value); } catch { throw new Error('Il file JSON contiene un errore di sintassi.'); }
  if (!input || input.type !== 'matematica-applicata' || input.schemaVersion !== 1 || typeof input.engineVersion !== 'string') {
    throw new Error('Formato o versione del progetto non supportati.');
  }
  if (!labs.some((lab) => lab.id === input.kind) || input.kind !== kind) throw new Error('Apri il laboratorio a cui appartiene questo progetto.');
  if (!input.conventions || input.conventions.coordinateSystem !== 'right-handed' || input.conventions.length !== 'm' || input.conventions.angle !== 'rad') {
    throw new Error('Le convenzioni del progetto non sono compatibili.');
  }
  if (!validate(input.model)) throw new Error('Il progetto contiene valori non validi.');
  return input.model;
}
export type StudyState = {
  completed: string[];
  bookmarks: string[];
  lastChapter: string | null;
  reviewed?: string[];
  textSize?: 'normale' | 'grande' | 'ampio';
  theme?: 'chiaro' | 'seppia';
};
export interface SavedProject { id: string; name: string; kind: LabId; preset?: string; model: unknown; updated: number; }
interface LocalData extends DBSchema {
  preferences: { key: 'study'; value: StudyState };
  projects: { key: string; value: SavedProject };
}
const database = () => openDB<LocalData>('matematica-applicata', 1, {
  upgrade(db) { db.createObjectStore('preferences'); db.createObjectStore('projects', { keyPath: 'id' }); },
});
let db: ReturnType<typeof database> | undefined;
const getDb = () => db ??= database();
export const emptyStudy: StudyState = { completed: [], bookmarks: [], lastChapter: null };
export async function readStudy() { return (await (await getDb()).get('preferences', 'study')) ?? emptyStudy; }
export async function storeStudy(value: StudyState) { await (await getDb()).put('preferences', value, 'study'); }
export async function readProject(id: string) { return (await getDb()).get('projects', id); }
export async function storeProject(value: SavedProject) { await (await getDb()).put('projects', value); }
export async function deleteProject(id: string) { await (await getDb()).delete('projects', id); }
export async function listProjects() { return (await (await getDb()).getAll('projects')).sort((a, b) => b.updated - a.updated); }

export type StudyBackup = {
  schemaVersion: 1;
  type: 'matematica-applicata-studio';
  engineVersion: string;
  exportedAt: string;
  study: StudyState;
  notebook: Record<string, { notes: string; answer: string }>;
};
export function createStudyBackup(study: StudyState, notebook: Map<string, { notes: string; answer: string }>): StudyBackup {
  return {
    schemaVersion: 1,
    type: 'matematica-applicata-studio',
    engineVersion,
    exportedAt: new Date().toISOString(),
    study,
    notebook: Object.fromEntries(notebook),
  };
}
export function parseStudyBackup(raw: string): { study: StudyState; notebook: Record<string, { notes: string; answer: string }> } {
  if (raw.length > 5_000_000) throw new Error('Il file di backup supera i 5 MB.');
  let data: unknown;
  try { data = JSON.parse(raw); } catch { throw new Error('Il file JSON contiene un errore di sintassi.'); }
  if (!data || typeof data !== 'object') throw new Error('Backup non valido.');
  const obj = data as Partial<StudyBackup>;
  if (obj.type !== 'matematica-applicata-studio' || obj.schemaVersion !== 1 || !obj.study || typeof obj.study !== 'object') {
    throw new Error('Formato o versione del backup di studio non supportati.');
  }
  const s = obj.study as Partial<StudyState>;
  const strList = (v: unknown) => Array.isArray(v) && v.every((x) => typeof x === 'string' && x.length <= 160);
  if (!strList(s.completed) || !strList(s.bookmarks) || (s.reviewed !== undefined && !strList(s.reviewed))) {
    throw new Error('Dati di avanzamento non validi nel backup.');
  }
  if (s.lastChapter !== null && (typeof s.lastChapter !== 'string' || s.lastChapter.length > 160)) {
    throw new Error('Ultimo capitolo non valido nel backup.');
  }
  const textSize = s.textSize && ['normale', 'grande', 'ampio'].includes(s.textSize) ? s.textSize : undefined;
  const theme = s.theme && ['chiaro', 'seppia'].includes(s.theme) ? s.theme : undefined;
  const study: StudyState = {
    completed: [...new Set(s.completed)],
    bookmarks: [...new Set(s.bookmarks)],
    lastChapter: s.lastChapter,
    ...(s.reviewed ? { reviewed: [...new Set(s.reviewed)] } : {}),
    ...(textSize ? { textSize } : {}),
    ...(theme ? { theme } : {}),
  };
  const notebook: Record<string, { notes: string; answer: string }> = {};
  if (obj.notebook && typeof obj.notebook === 'object' && !Array.isArray(obj.notebook)) {
    for (const [key, val] of Object.entries(obj.notebook)) {
      if (key.length > 180 || !val || typeof val !== 'object') continue;
      const notes = typeof val.notes === 'string' ? val.notes.slice(0, 20000) : '';
      const answer = typeof val.answer === 'string' ? val.answer.slice(0, 96) : '';
      if (notes.trim() || answer.trim()) notebook[key] = { notes, answer };
    }
  }
  return { study, notebook };
}

export function downloadFile(name: string, contents: string | Blob, type = 'text/plain;charset=utf-8') {
  const url = URL.createObjectURL(contents instanceof Blob ? contents : new Blob([contents], { type }));
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1_000);
}
export function downloadSvg(element: SVGSVGElement, name: string) {
  const copy = element.cloneNode(true) as SVGSVGElement;
  copy.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  copy.setAttribute('width', String(element.clientWidth || 800));
  copy.setAttribute('height', String(element.clientHeight || 500));
  downloadFile(name, new XMLSerializer().serializeToString(copy), 'image/svg+xml;charset=utf-8');
}
export const decimal = (value: number, digits = 6) => Number.isFinite(value)
  ? value.toLocaleString('it-IT', { maximumSignificantDigits: digits, useGrouping: false }) : '—';
