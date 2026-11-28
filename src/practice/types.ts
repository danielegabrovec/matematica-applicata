import type { AnswerCheck } from '../lib/answers';

export type Level = 'Base' | 'Intermedio' | 'Avanzato';
export type PracticePlot = {
  equalScale?: boolean;
  title: string;
  xLabel: string;
  yLabel: string;
  series: { label: string; points: [number, number][] }[];
};
export type Problem = {
  statement: string;
  hint: string;
  solution: string;
  verification: string;
  answer?: AnswerCheck;
  plot?: PracticePlot;
};
export type Family = {
  id: string;
  chapter: string;
  title: string;
  level: Level;
  theory: string;
  build: (i: number) => Problem;
};
export type FamilyInfo = Omit<Family, 'build' | 'theory'> & {
  size: number;
  numeric: number;
  illustrated: number;
  area: string;
};
export type ChapterBank = { id: string; theory: string; problems: Problem[] }[];
