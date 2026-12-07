import { getRelativeLocaleUrl } from 'astro:i18n';
import { SECTION_PATHS, type Locale, type SectionKey } from '../config';

/**
 * Prefija una ruta interna con la base del sitio (`base` de astro.config.mjs).
 * Úsalo para todo lo que no sea una página con idioma: imágenes de /public, favicon, PDF…
 * Para páginas usa `getRelativeLocaleUrl(locale, ruta)` de 'astro:i18n' o `sectionUrl()`.
 *   withBase('/fonts/x.woff2') → '/casharpitas-web/fonts/x.woff2' (hoy) o '/fonts/x.woff2' (en casharpitas.com)
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  if (/^(https?:)?\/\//.test(path) || path.startsWith('data:')) return path;
  return `${base}/${path.replace(/^\//, '')}`;
}

/** Quita la base y el prefijo de idioma: '/casharpitas-web/es/escuela/' → 'escuela/'. */
export function pathWithoutLocale(pathname: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  let p = pathname.startsWith(base) ? pathname.slice(base.length) : pathname;
  p = p.replace(/^\/(es|en)(\/|$)/, '/');
  return p.replace(/^\//, '');
}

/** URL relativa con base y prefijo de idioma para una sección del mapa del sitio. */
export function sectionUrl(lang: Locale, section: SectionKey, hash?: string): string {
  const path = SECTION_PATHS[section][lang];
  const url = getRelativeLocaleUrl(lang, path);
  return hash ? `${url}#${hash.replace(/^#/, '')}` : url;
}

/** URL relativa de una ficha de curso. */
export function courseUrl(lang: Locale, slug: string): string {
  const courseSlug = lang === 'en' && slug === 'a-medida' ? 'custom' : slug;
  return getRelativeLocaleUrl(lang, `${SECTION_PATHS.escuela[lang]}/${courseSlug}`);
}

/** URL relativa de una ficha de edición Perro Bravo. */
export function editionUrl(lang: Locale, slug: string): string {
  return getRelativeLocaleUrl(lang, `${SECTION_PATHS.cafe[lang]}/${slug}`);
}

/** Alternates listos para BaseLayout a partir de una sección del mapa del sitio. */
export function sectionAlternates(section: SectionKey): Record<Locale, string> {
  return {
    es: SECTION_PATHS[section].es ? `${SECTION_PATHS[section].es}/` : '',
    en: SECTION_PATHS[section].en ? `${SECTION_PATHS[section].en}/` : '',
  };
}
