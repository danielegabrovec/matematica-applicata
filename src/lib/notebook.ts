import { openDB, type DBSchema } from 'idb';
export type Attempt = { notes: string; answer: string };
interface Notebook extends DBSchema {
  work: { key: string; value: Attempt };
}
const openNotebook = () =>
  openDB<Notebook>('matematica-quaderno', 1, {
    upgrade(db) {
      db.createObjectStore('work');
    },
  });
let pending: ReturnType<typeof openNotebook> | undefined;
const database = () => (pending ??= openNotebook());
export const blank: Attempt = { notes: '', answer: '' };
export async function getAttempt(key: string) {
  return (await (await database()).get('work', key)) ?? blank;
}
export async function setAttempt(key: string, change: Partial<Attempt>) {
  const tx = (await database()).transaction('work', 'readwrite');
  const before = await tx.store.get(key);
  const next = { ...blank, ...before, ...change };
  if (next.notes.trim() || next.answer.trim()) await tx.store.put(next, key);
  else await tx.store.delete(key);
  await tx.done;
}
export async function deleteAttempt(key: string) {
  await (await database()).delete('work', key);
}
export async function importAttempts(entries: Record<string, Attempt>) {
  const tx = (await database()).transaction('work', 'readwrite');
  for (const [key, value] of Object.entries(entries)) {
    if (value.notes.trim() || value.answer.trim()) await tx.store.put(value, key);
  }
  await tx.done;
}
export async function notebookEntries(): Promise<Map<string, Attempt>> {
  const tx = (await database()).transaction('work');
  const [keys, values] = await Promise.all([tx.store.getAllKeys(), tx.store.getAll()]);
  await tx.done;
  return new Map(keys.map((k, i) => [k, values[i]]));
}
