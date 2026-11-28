import type { FamilyInfo, ChapterBank } from './types';

export type Pick = { family: FamilyInfo; number: number };
export function practicePath(id: string, n: number) {
  return '#/pratica/' + id + '/' + n;
}
export function practiceCode(id: string, n: number) {
  return id + '-' + String(n).padStart(2, '0');
}
export function practiceKey(id: string, n: number) {
  return 'pratica/' + id + '/' + n;
}
export function sortForSheet(list: FamilyInfo[], seed: number, count: number): Pick[] {
  let state = seed >>> 0;
  function random() {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  function shuffle<T>(source: T[]) {
    const items = source.slice();
    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [items[i], items[j]] = [items[j], items[i]];
    }
    return items;
  }
  const rooms = shuffle([...list].sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0))).map(
    (family) => ({ family, numbers: shuffle(Array.from({ length: family.size }, (_, i) => 1 + i)) }),
  );
  const result: Pick[] = [];
  for (let round = 0; result.length < count; round++) {
    let added = false;
    for (const { family, numbers } of rooms) {
      if (numbers[round] !== undefined) {
        result.push({ family, number: numbers[round] });
        added = true;
      }
      if (result.length >= count) break;
    }
    if (!added) break;
  }
  return result;
}
const loaded = new Map<string, Promise<ChapterBank>>();
export function loadBank(chapter: string): Promise<ChapterBank> {
  if (!/^[a-z0-9-]+$/.test(chapter)) return Promise.reject(Error('Capitolo non valido.'));
  const existing = loaded.get(chapter);
  if (existing) return existing;
  const pending = fetch('./pratica/' + chapter + '.json')
    .then(async (res) => {
      if (!res.ok) throw Error('Impossibile aprire il quaderno di questo capitolo.');
      return (await res.json()) as ChapterBank;
    })
    .catch((err) => {
      loaded.delete(chapter);
      throw err;
    });
  loaded.set(chapter, pending);
  return pending;
}
