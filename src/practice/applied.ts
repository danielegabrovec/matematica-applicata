import type { Family } from './types';
import { appliedAI } from './appliedAI';
import { appliedNumeric } from './appliedNumeric';
import { appliedProbability } from './appliedProbability';
import { appliedRobotics } from './appliedRobotics';

export const applied: Family[] = [
  ...appliedNumeric,
  ...appliedProbability,
  ...appliedAI,
  ...appliedRobotics,
];
