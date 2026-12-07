import type { Dict } from '../types';
import { ui } from './ui';
import { bloques } from './bloques';

/**
 * Full English dictionary — PHASE 3 (A1).
 * Strictly typed as `Dict` so TypeScript guarantees 100% key coverage against `../es`.
 */
export const en: Dict = { ui, bloques };
