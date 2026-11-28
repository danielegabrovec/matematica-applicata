import type { Family } from './types'
import { digitalPractice } from './computing-digital'
import { discretePractice } from './computing-discrete'

export const computing: Family[] = [...discretePractice, ...digitalPractice]
