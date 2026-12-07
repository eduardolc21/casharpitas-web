/**
 * Constantes del sitio. Un solo lugar para datos que se repiten.
 * Nada de cifras ni datos inventados: lo que falta va como TODO.
 */

export const SITE_NAME = 'Casharpitas';

export const LOCALES = ['es', 'en'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'es';

/** Código para <html lang> y og:locale. */
export const HTML_LANG: Record<Locale, string> = { es: 'es-PE', en: 'en' };
export const OG_LOCALE: Record<Locale, string> = { es: 'es_PE', en: 'en_US' };

/**
 * Contacto (confirmado por Eduardo el 2026-12-06: vale para todo el sitio:
 * Café, Escuela, Laboratorio, Contacto e inscripciones).
 */
/** WhatsApp en formato internacional, solo dígitos (Perú +51). Mostrado: 986 429 960. */
export const WHATSAPP_NUMBER = '51986429960';
export const WHATSAPP_DISPLAY = '986 429 960';
export const CONTACT_EMAIL = 'infoperrobravo@gmail.com';
export const INSTAGRAM_HANDLE = 'perrobravofarm';
export const INSTAGRAM_URL = `https://www.instagram.com/${INSTAGRAM_HANDLE}/`;

/** Enlace wa.me con mensaje prellenado (por curso, servicio o edición). */
export function whatsappUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/**
 * Dirección. TODO: confirmar. Es la que figura en la web actual; Eduardo no la conoce.
 * El mapa muestra Moyobamba sin prometer la ubicación exacta.
 */
export const ADDRESS = {
  street: 'Prol. Manuel del Águila S/N, Barrio Calvario', // TODO: confirmar
  city: 'Moyobamba',
  region: 'San Martín',
  country: 'PE',
  confirmed: false,
} as const;

/**
 * Horario de atención. DEMO: dato simulado (docs/datos-demo.md §6), reemplazar antes de casharpitas.com.
 * Formato pensado para el pie, Contacto y el JSON-LD (OpeningHoursSpecification).
 * Los textos visibles ("Lunes a sábado, 8:00–18:00") los pone A1 en src/i18n/.
 */
export const HOURS = {
  days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  opens: '08:00',
  closes: '18:00',
  demo: true, // DEMO
} as const;
