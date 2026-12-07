# Datos estructurados (JSON-LD) y Open Graph — Casharpitas

> A1 (Estratega de contenido y SEO), 2026-12-06.
> Código fuente: [`src/i18n/seo.ts`](../../src/i18n/seo.ts). Pensado para que **A5** lo importe directamente en `BaseLayout.astro` y en las plantillas de página.

## 1. Dónde va cada esquema

| Página | Esquemas JSON-LD | Helper en `src/i18n/seo.ts` |
|---|---|---|
| Inicio (`/es/`, `/en/`) | `Organization` + `LocalBusiness` | `organizationJsonLd()`, `localBusinessJsonLd()` |
| Escuela (`/es/escuela/`, `/en/school/`) | `Organization` (o en `BaseLayout`) | `organizationJsonLd()` |
| Ficha de curso (×10 por idioma) | `Course` + `BreadcrumbList` | `courseJsonLd()`, `breadcrumbJsonLd()` |
| Laboratorio (`/es/laboratorio/`, `/en/lab/`) | `LocalBusiness` | `localBusinessJsonLd()` |
| Café (`/es/cafe/`, `/en/coffee/`) | `Organization` | `organizationJsonLd()` |
| Ficha de edición (×5 por idioma) | `Product` (precio en `PEN`) + `BreadcrumbList` | `productJsonLd()`, `breadcrumbJsonLd()` |
| Nosotros (`/es/nosotros/`, `/en/about/`) | `Organization` | `organizationJsonLd()` |
| Contacto (`/es/contacto/`, `/en/contact/`) | `LocalBusiness` | `localBusinessJsonLd()` |
| Gracias y 404 | Ninguno (`noindex` en Gracias) | — |

## 2. Cómo lo usa A5 en Astro

En cualquier página Astro, usando el slot `head` de `BaseLayout.astro`:

```astro
---
import BaseLayout from '../../layouts/BaseLayout.astro';
import {
  organizationJsonLd,
  localBusinessJsonLd,
  serializeJsonLd,
  getPageOg,
  formatDocumentTitle,
} from '../../i18n/seo';

const siteUrl = new URL(import.meta.env.BASE_URL, Astro.site).toString();
const og = getPageOg('inicio', lang);
const schemas = [
  organizationJsonLd({ siteUrl, lang, logoUrl }),
  localBusinessJsonLd({ siteUrl, lang, imageUrl }),
];
---

<BaseLayout lang={lang} title={formatDocumentTitle(page.data.title)} description={page.data.description}>
  <script slot="head" type="application/ld+json" set:html={serializeJsonLd(schemas)} />
</BaseLayout>
```

### Ficha de curso (`Course` + `BreadcrumbList`)

```astro
---
import { courseJsonLd, breadcrumbJsonLd, getCourseOg, serializeJsonLd } from '../../../i18n/seo';

const pageUrl = Astro.url.toString();
const og = getCourseOg(curso.data, lang);
const schemas = [
  courseJsonLd(curso.data, { siteUrl, pageUrl, lang, imageUrl }),
  breadcrumbJsonLd([
    { name: lang === 'es' ? 'Inicio' : 'Home', url: homeUrl },
    { name: lang === 'es' ? 'Escuela' : 'School', url: schoolUrl },
    { name: curso.data.program, url: pageUrl },
  ]),
];
---
<script slot="head" type="application/ld+json" set:html={serializeJsonLd(schemas)} />
```

### Ficha de edición (`Product` + `BreadcrumbList`)

```astro
---
import { productJsonLd, breadcrumbJsonLd, getProductOg, serializeJsonLd } from '../../../i18n/seo';

const pageUrl = Astro.url.toString();
const og = getProductOg(cafe.data, lang);
const schemas = [
  productJsonLd(cafe.data, { siteUrl, pageUrl, lang, imageUrl }),
  breadcrumbJsonLd([
    { name: lang === 'es' ? 'Inicio' : 'Home', url: homeUrl },
    { name: lang === 'es' ? 'Café' : 'Coffee', url: coffeeUrl },
    { name: `Perro Bravo ${cafe.data.edition}`, url: pageUrl },
  ]),
];
---
<script slot="head" type="application/ld+json" set:html={serializeJsonLd(schemas)} />
```

## 3. Reglas editoriales y de integridad aplicadas

1. **Sin datos inventados:**
   - **Cursos:** precio y fechas son `"Consultar"` / `"Inquire"`, por eso `courseJsonLd` **no emite `offers.price` ni `startDate`/`endDate`** (Schema.org exige valores numéricos e ISO-8601; poner cadenas arbitrarias genera error en la prueba de resultados enriquecidos de Google).
   - **Productos:** el precio sale de `priceCents` (`/ 100`, con 2 decimales) y moneda fija `PEN`. No se incluyen `aggregateRating` ni `review` (no hay testimonios/reseñas verificadas).
   - **Dirección (`TODO: confirmar`):** `ADDRESS.street` **solo se emite** cuando `ADDRESS.confirmed === true` en `src/config.ts`. Mientras tanto, el `PostalAddress` publica únicamente `Moyobamba`, `San Martín`, `PE` (hechos confirmados). Tampoco se incluyen coordenadas `geo` sin dirección verificada.
   - **Horario (`DEMO:`):** `localBusinessJsonLd` toma `HOURS` de `src/config.ts` (lunes a sábado, 08:00–18:00, `docs/datos-demo.md` §6). Si antes de lanzar en `casharpitas.com` el cliente no confirma el horario, basta con pasar `includeDemoHours: false`.
   - **Certificaciones:** `educationalCredentialAwarded` distingue claramente `SCA` (Specialty Coffee Association) de `CQI` (Coffee Quality Institute, para `Q Arabica Grader`) y se omite en `propio` (cursos personalizados).
2. **Títulos y `BaseLayout.astro`:**
   - Todos los `title` de `src/content/` (56 entradas entre ES y EN) miden ≤ 60 caracteres y todas las `description` miden ≤ 155 caracteres, sin duplicados.
   - Aviso para A5: varias páginas (`inicio`, `escuela`, `nosotros`, `contacto`, `gracias`, `privacidad`, `404`) ya incluyen `Casharpitas` en `title`. Usar `formatDocumentTitle(title)` evita que `BaseLayout.astro` genere títulos duplicados como `Contacto · Casharpitas · Casharpitas`.
3. **Open Graph (`og:*`):**
   - `getPageOg(key, lang)`, `getCourseOg(course, lang)` y `getProductOg(cafe, lang)` devuelven `title`, `description`, `type`, `locale` (`es_PE` / `en_US`), `alternateLocale`, `siteName` e `imageAlt`.
   - `TODO:` cuando A5 tenga las imágenes OG optimizadas (1200×630 px en WebP/JPEG, sin marcas de terceros), añadir `<meta property="og:image">`, `<meta property="og:image:alt" content={og.imageAlt}>` y cambiar `twitter:card` a `summary_large_image`.

## 4. Cómo validar antes de publicar

1. Ejecutar `npx -p node@24 npm run build` y revisar el HTML generado en `dist/es/`, `dist/en/`, una ficha de curso y una ficha de edición.
2. Pegar el HTML (o la URL pública en GitHub Pages / `casharpitas.com`) en:
   - **Google Rich Results Test:** https://search.google.com/test/rich-results (valida `Course`, `Product`, `BreadcrumbList`, `LocalBusiness`).
   - **Schema Markup Validator:** https://validator.schema.org/ (valida sintaxis completa y relaciones `@id`).
3. Confirmar **0 errores críticos**. Los avisos opcionales en `Product` sobre `aggregateRating`, `review`, `shippingDetails` o `hasMerchantReturnPolicy` son esperados en etapa 1 (sin reseñas ni e-commerce todavía); no inventar datos para silenciarlos.
