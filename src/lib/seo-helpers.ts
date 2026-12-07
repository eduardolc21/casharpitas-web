/**
 * Utilidades de URLs absolutas para JSON-LD y Open Graph (A5).
 * Centraliza `siteUrl`, `absAssetUrl` y `logoUrl` usando `Astro.site` y `BASE_URL`.
 */
import logoOscuro from '../assets/logo/casharpitas.svg';
import defaultOgImg from '../assets/fotos/casharpitas-og.jpg';

const FALLBACK_SITE = 'https://eduardolc21.github.io';

export function getSiteUrl(site?: URL): string {
  const origin = site ?? new URL(FALLBACK_SITE);
  return new URL(import.meta.env.BASE_URL, origin).toString().replace(/\/+$/, '');
}

export function absUrl(pathOrUrl: string, site?: URL): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const origin = site ?? new URL(FALLBACK_SITE);
  return new URL(pathOrUrl, origin).toString();
}

export function getLogoAbsUrl(site?: URL): string {
  return absUrl(logoOscuro.src, site);
}

export function getDefaultOgImageAbsUrl(site?: URL): string {
  return absUrl(defaultOgImg.src, site);
}
