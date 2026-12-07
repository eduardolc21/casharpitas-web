/**
 * Diccionarios de interfaz y de bloques (A1). Uso en una página:
 *   import { getDict, fmt } from '../i18n';
 *   const t = getDict(lang);
 *   t.ui.botones.pedirEdicion  →  fmt(t.ui.botones.pedirEdicion, { edicion: 'Floral' })
 *
 * El español define la forma (./types.ts). El inglés puede estar incompleto: lo que falta sale en español.
 */
import type { Locale } from '../config';
import { es } from './es';
import { en } from './en';
import type { DeepPartial, Dict } from './types';

export type { Dict } from './types';

function isObject(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v);
}

function merge<T>(base: T, over: DeepPartial<T> | undefined): T {
  if (!isObject(base) || !isObject(over)) return (over ?? base) as T;
  const out: Record<string, unknown> = { ...base };
  for (const [k, v] of Object.entries(over)) {
    if (v === undefined) continue;
    out[k] = merge((base as Record<string, unknown>)[k], v as never);
  }
  return out as T;
}

const dicts: Record<Locale, Dict> = {
  es,
  en: merge<Dict>(es, en),
};

export function getDict(lang: Locale): Dict {
  return dicts[lang];
}

/** Rellena {marcadores}: fmt('Pedir {edicion}', { edicion: 'Floral' }) → 'Pedir Floral'. */
export function fmt(text: string, values: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (m, k) => (k in values ? String(values[k]) : m));
}
