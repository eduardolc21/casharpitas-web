// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

/*
 * Vista previa: https://eduardolc21.github.io/casharpitas-web/
 *
 * CÓMO QUITAR LA BASE al mudarse a casharpitas.com (Hostinger):
 *   1. Cambia SITE por 'https://casharpitas.com' y BASE por '/'.
 *   2. `npm run build` y sube `dist/` a public_html.
 *   No hace falta tocar nada más: todos los enlaces se arman con
 *   `getRelativeLocaleUrl()` (astro:i18n) o `withBase()` (src/lib/url.ts),
 *   que leen estos dos valores.
 */
const SITE = 'https://eduardolc21.github.io';
const BASE = '/casharpitas-web';
const baseNormalized = BASE.replace(/\/$/, '');
const rootPage = `${SITE}${baseNormalized}/`;
const motionLabPrefix = `${SITE}${baseNormalized}/lab/`;

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'always',
  build: { format: 'directory' },

  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: {
      prefixDefaultLocale: true,
      // La raíz la resuelve src/pages/index.astro (redirección estática según idioma del navegador).
      redirectToDefaultLocale: false,
    },
  },

  integrations: [
    react(),
    sitemap({
      i18n: {
        defaultLocale: 'es',
        locales: { es: 'es-PE', en: 'en' },
      },
      // Excluir raíz (redirección), /lab/ (laboratorio interno de motion A4) y páginas noindex (gracias/thanks); /en/lab/ sí va al sitemap.
      filter: (page) =>
        page !== rootPage &&
        !page.startsWith(motionLabPrefix) &&
        !page.endsWith('/contacto/gracias/') &&
        !page.endsWith('/contact/thanks/'),
    }),
  ],

  vite: {
    plugins: [tailwindcss()],
  },
});
