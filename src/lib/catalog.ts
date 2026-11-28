export const areas = [
  { id: 'basi', title: 'Matematica di base', short: 'Matematica di base', description: 'Numeri, algebra e funzioni per costruire le fondamenta.', icon: 'calculator', color: 'blue' },
  { id: 'geometria', title: 'Geometria e trigonometria', short: 'Geometria e trigonometria', description: 'Figure, coordinate e il linguaggio delle forme.', icon: 'triangle', color: 'teal' },
  { id: 'analisi-1', title: 'Analisi matematica I', short: 'Analisi I', description: 'Comprendi limiti, derivate e integrali attraverso le curve.', icon: 'activity', color: 'violet' },
  { id: 'algebra-lineare', title: 'Algebra lineare e geometria 3D', short: 'Algebra lineare', description: 'Esplora vettori, matrici e trasformazioni nello spazio.', icon: 'box', color: 'teal' },
  { id: 'discreta', title: 'Matematica discreta e algoritmi', short: 'Matematica discreta', description: 'Impara a ragionare con logica, strutture e grafi.', icon: 'network', color: 'blue' },
  { id: 'analisi-2', title: 'Analisi II ed equazioni differenziali', short: 'Analisi II', description: 'Dal gradiente alle equazioni che descrivono il cambiamento.', icon: 'waves', color: 'violet' },
  { id: 'probabilita', title: 'Probabilità e statistica', short: 'Probabilità e statistica', description: 'Modelli per l’incertezza e strumenti per interpretare i dati.', icon: 'chart', color: 'teal' },
  { id: 'numerico', title: 'Calcolo numerico, ottimizzazione e segnali', short: 'Calcolo numerico', description: 'Calcola approssimazioni e misura quanto sono affidabili.', icon: 'sigma', color: 'blue' },
  { id: 'digitale', title: 'Logica digitale e architettura', short: 'Logica digitale', description: 'Dalle porte logiche alle istruzioni di un calcolatore.', icon: 'cpu', color: 'violet' },
  { id: 'ai', title: 'Matematica per l’AI', short: 'Matematica per l’AI', description: 'Ottimizzazione, regressione e apprendimento dai dati.', icon: 'brain', color: 'blue' },
  { id: 'robotica', title: 'Matematica per la robotica', short: 'Robotica', description: 'Movimento, cinematica e controllo di un robot.', icon: 'bot', color: 'teal' },
] as const;

export const labs = [
  { id: 'graph', title: 'Grafici 2D e 3D', description: 'Traccia funzioni, superfici e curve di livello.', icon: 'activity', color: 'blue' },
  { id: 'geometry', title: 'Geometria dinamica', description: 'Costruisci figure nel piano e nello spazio.', icon: 'triangle', color: 'teal' },
  { id: 'calculator', title: 'Calcolo e dati', description: 'Calcola, risolvi sistemi e analizza dati.', icon: 'calculator', color: 'violet' },
  { id: 'ode', title: 'Equazioni differenziali', description: 'Confronta Eulero, Heun e Runge–Kutta al variare del passo.', icon: 'waves', color: 'violet' },
  { id: 'circuit', title: 'Circuiti digitali', description: 'Collega porte logiche e misura i segnali.', icon: 'cpu', color: 'blue' },
  { id: 'algorithms', title: 'Algoritmi su grafi', description: 'Confronta visite e cammini minimi passo per passo.', icon: 'network', color: 'teal' },
  { id: 'cpu', title: 'Processore passo per passo', description: 'Segui un programma tra istruzioni, registri e memoria.', icon: 'cpu', color: 'violet' },
  { id: 'robot', title: 'Robotica 3D', description: 'Configura un braccio e studiane il moto.', icon: 'bot', color: 'teal' },
] as const;
export type AreaId = typeof areas[number]['id'];
export type LabId = typeof labs[number]['id'];
export interface Chapter {
  id: string; area: AreaId; title: string; summary: string; order: number;
  prerequisites: string[]; aliases: string[]; objectives: string[];
  sources: Array<{ title: string; url: string }>; lab?: LabId; preset?: string; markdown: string;
}
export const chapterPath = (id: string, anchor?: string) => '#/capitolo/' + id + (anchor ? '/' + anchor : '');
export const areaPath = (id: string) => '#/indice/' + id;
export const labPath = (id: string, preset?: string) => '#/laboratorio/' + id + (preset ? '/' + preset : '');
export function slug(value: string) {
  return value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}
export interface Exercise { title: string; id: string; statement: string; hint?: string; solution: string; verification?: string; }
export interface ChapterSection { title: string; id: string; markdown: string; exercises?: Exercise[]; }
export function chapterSections(markdown: string): ChapterSection[] {
  const matches = [...markdown.matchAll(/^## (.+)$/gm)];
  const sections: ChapterSection[] = [];
  const intro = markdown.slice(0, matches[0]?.index ?? markdown.length).trim();
  if (intro) sections.push({ title: 'Introduzione', id: 'introduzione', markdown: intro });
  const existingIds = new Map<string, number>(intro ? [['introduzione', 1]] : []);
  matches.forEach((match, index) => {
    const title = match[1].trim();
    const base = slug(title);
    const frequency = (existingIds.get(base) ?? 0) + 1;
    existingIds.set(base, frequency);
    const id = frequency === 1 ? base : base + '-' + frequency;
    const body = markdown.slice(match.index + match[0].length, matches[index + 1]?.index ?? markdown.length).trim();
    if (!/^esercizi\b/i.test(title)) {
      sections.push({ title, id, markdown: body });
      return;
    }
    const heads = [...body.matchAll(/^### (Esercizio\s+.+)$/gmi)];
    const exercises = heads.map((head, i) => {
      const exercise = body.slice(head.index + head[0].length, heads[i + 1]?.index ?? body.length);
      const parts = [...exercise.matchAll(/^#### (Suggerimento|Soluzione|Verifica)\s*$/gmi)];
      const blocks = Object.fromEntries(parts.map((part, j) => [
        part[1].toLowerCase(), exercise.slice(part.index + part[0].length, parts[j + 1]?.index ?? exercise.length).trim(),
      ]));
      return { title: head[1].trim(), id: slug(head[1]), statement: exercise.slice(0, parts[0]?.index ?? exercise.length).trim(),
        hint: blocks.suggerimento, solution: blocks.soluzione ?? '', verification: blocks.verifica };
    });
    sections.push({ title, id, markdown: body.slice(0, heads[0]?.index ?? body.length).trim(), exercises });
  });
  return sections;
}
