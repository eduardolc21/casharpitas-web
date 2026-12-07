import type { DeepPartial, Dict } from '../types';

/**
 * English dictionary — FASE 3 (A1). Same shape as ../es (type-checked).
 * Missing keys fall back to Spanish (see ../index.ts), so pages never break while this is being filled.
 * Rule: adapt, don't translate word by word. Keep proper names (Perro Bravo, Moyobamba, SCA, CQI, Café del Huerto).
 */
export const en: DeepPartial<Dict> = {
  ui: {
    sitio: {
      lema: 'Less talk, more action, more coffee.',
      descripcionCorta: 'Coffee school and lab from San Martín, Peru.',
    },
    idioma: { etiqueta: 'Language', es: 'Español', en: 'English' },
    nav: {
      escuela: 'School',
      laboratorio: 'Lab',
      cafe: 'Coffee',
      nosotros: 'About',
      contacto: 'Contact',
      menu: 'Menu',
    },
    a11y: { saltarAlContenido: 'Skip to content' },
  },
  bloques: {
    inicio: {
      hero: {
        h1: 'Coffee from San Martín, from farm to cup.',
      },
    },
  },
};
