import MiniSearch from 'minisearch';
import type { AreaId } from './catalog';
export const searchTypes = ['Capitolo', 'Definizione', 'Teoria', 'Formula', 'Figura', 'Esercizio', 'Soluzione', 'Laboratorio'] as const;
export type SearchType = typeof searchTypes[number];
export interface SearchDocument {
  id: string; href: string; title: string; body: string; aliases: string; preview: string;
  area?: AreaId; context: string; type: SearchType;
}
export type SearchItem = Omit<SearchDocument, 'body' | 'aliases'> & { score: number };
const notation: ReadonlyArray<readonly [RegExp, string]> = [
  [/∇|\\nabla\b/g, ' gradiente '], [/λ|\\lambda\b/g, ' lambda '], [/∀|\\forall\b/g, ' universale '],
  [/∃|\\exists\b/g, ' esistenza '], [/∫|\\int\b/g, ' integrale '], [/∞|\\infty\b/g, ' infinito '],
  [/∂|\\partial\b/g, ' parziale '], [/Σ|∑|\\sum\b/g, ' sommatoria '], [/⇒|\\implies\b/g, ' implicazione '],
  [/⊕|\\oplus\b/g, ' xor '], [/π|\\pi\b/g, ' pi '], [/√|\\sqrt\b/g, ' radice '],
];
export function tokenize(source: string) {
  let value = source.normalize('NFKC');
  for (const [symbol, alias] of notation) value = value.replace(symbol, alias);
  return value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().match(/[\p{Letter}\p{Number}]+(?:[-.][\p{Letter}\p{Number}]+)*/gu) ?? [];
}
export const searchOptions = {
  fields: ['title', 'aliases', 'body'], storeFields: ['href', 'title', 'preview', 'context', 'type', 'area'],
  tokenize,
  searchOptions: {
    boost: { title: 5, aliases: 3, body: 1 }, prefix: (term: string) => term.length >= 3,
    fuzzy: (term: string) => term.length >= 5 && /^\p{Letter}+$/u.test(term) ? 0.17 : false,
    combineWith: 'AND' as const,
  },
};
export const newSearch = () => new MiniSearch<SearchDocument>(searchOptions);
