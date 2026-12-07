/**
 * Prefija una ruta interna con la base del sitio (`base` de astro.config.mjs).
 * Úsalo para todo lo que no sea una página con idioma: imágenes de /public, favicon, PDF…
 * Para páginas usa `getRelativeLocaleUrl(locale, ruta)` de 'astro:i18n'.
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
