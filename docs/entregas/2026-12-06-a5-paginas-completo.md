# Entrega A5 — Entrega 2 de Fase 3: sitio completo ES/EN (47 URLs), integración motion A4, SEO A1 y fixes QA Ronda 1

Rama: `agente/a5-paginas`. Base sincronizada con `main` (`ded0ea7`, incluyendo A1 EN/SEO, A3 tokens, A4 motion y A5 Entrega 1).

## 1. Qué hice
- **Cierre total de hallazgos QA Ronda 1 (`docs/qa/informe-2026-12-06-fase3-ronda1.md`):**
  - **#2 (Alto):** añadido `generateId: ({ entry }) => entry.replace(/\.mdx?$/, '')` a `md()` en `src/content.config.ts` → **0 colisiones** y **0 avisos `[glob-loader]`**.
  - **#3 (Medio):** eliminada `opacity-90` en `250 g` de las bandas de edición (contraste ≥ 4,54:1 AA en Old Times).
  - **#4 (Medio):** áreas táctiles ≥ 44×44 px en puntos y botón Pausa del carrusel hero, enlaces `ES`/`EN` en `LanguageSwitcher.astro` (`min-w-[44px] min-h-[44px]`) y enlaces de `Footer.astro` en móvil.
  - **#5 (Medio):** nuevo recorte limpio de `src/assets/fotos/hero-secado.jpg` desde `Fotos/Selección/IMG 17.jpg` (`0, 0.05, 0.745, 0.555`), eliminando tanto las camisas «ESENCIA AMAZÓNICA» como la placa azul comercial residual.
  - **#6 (Medio):** `--paleta-foco: var(--paleta-foco-oscuro)` en `Header.astro` cuando `[data-transparent-hero='true'][data-scrolled='false']` para anillo `:focus-visible` en oro sobre el hero oscuro.
  - **#7 (Medio):** eliminadas cadenas fijas en español en `ContactForm.astro` (`Custom courses`, `t.a11y.campoTrampa`, placeholder de correo por idioma, fallback de submit) y aplicado `withBase('/contacto.php')` en `action`.
  - **#10 (Bajo):** conectados los `fotoAlt`/`carruselAlt`/`galeriaAlt`/`mapaAlt`/`logoAlt` de A1 §3 en todas las páginas e integrado `src/i18n/seo.ts` (`Organization`, `LocalBusiness`, `Course`, `Product`, `BreadcrumbList`, Open Graph con `casharpitas-og.jpg` 1200×630 y `formatDocumentTitle`) en `BaseLayout.astro` y plantillas.
- **Integración de los componentes motion de A4 (sin modificar `src/components/motion/`):**
  - **Inicio:** `KineticText` (Manifiesto), `ExplodedView` (Café Perro Bravo) y `MaskReveal` (Laboratorio y Nosotros).
  - **Escuela y 10 fichas de curso:** `ImageAccordion` (5 rutas), `CourseFlipCard` (programas destacados y bloque «Qué sigue después») y `MaskReveal`.
  - **Laboratorio:** `BeforeAfter` (hero), `LineDraw` (`variante="pasos"`, método en 4 pasos) y `ParallaxDepth` (resultados).
  - **Café y 5 fichas de edición:** `LiquidEditions` (selector de 5 ediciones con vertido SVG y evento `edicion:cambio` sincronizando la banda superior), `LightSweep` (bolsa/etiqueta), `PopIn` (chips de notas) y `MaskReveal`.
  - **Nosotros:** `ParallaxDepth` (hero finca), `LineDraw` (`variante="mapa"`, 10 logros sin años inventados + mapa de San Martín) y `MaskReveal`.
- **Construcción completa de las 47 URLs públicas ES/EN** con plantillas parametrizadas por `lang` y equivalencias `alternate`/`hreflang` exactas (incluyendo `a-medida` ↔ `custom`):
  - Inicio (`/es/`, `/en/`)
  - Escuela (`/es/escuela/`, `/en/school/`) + 10 fichas ES + 10 fichas EN
  - Laboratorio (`/es/laboratorio/`, `/en/lab/`, con todas las anclas de `mapa-del-sitio.md` §2.3 y `ContactForm` variante `usted`)
  - Café Perro Bravo (`/es/cafe/`, `/en/coffee/`) + 5 fichas ES + 5 fichas EN (tema por edición, ranura `data-slot="cart"` oculta para etapa 2)
  - Nosotros (`/es/nosotros/`, `/en/about/`), Contacto (`/es/contacto/`, `/en/contact/`), Gracias (`noindex`), Privacidad (índice con `ui.a11y.enEstaPagina`) y 404 bilingüe definitivo (`/404.html`).
- **Verificación automática completa:** `npx -p node@24 npm run check` (87 archivos: 0 errores, 0 warnings, 0 hints), `npx -p node@24 npm run build` (58 páginas totales = 47 públicas + raíz + 10 `/lab/`, 0 warnings `[glob-loader]`) y auditoría automatizada sobre las 47 URLs en `dist/`: 0 enlaces internos rotos, 0 `hreflang` rotos, 0 enlaces `#`, 0 `id` duplicados, 0 `TODO:`/`DEMO:` visibles, 1 solo H1 por página, JSON-LD válido y `sitemap-0.xml` con 44 URLs indexables (incluye `/en/lab/`, excluye `/lab/*`, raíz y `gracias`/`thanks`).

## 2. Archivos creados o cambiados
- **Configuración, esquemas y helpers:** `src/content.config.ts`, `astro.config.mjs`, `src/lib/seo-helpers.ts`, `src/layouts/BaseLayout.astro`, `src/layouts/global.css`
- **Componentes UI actualizados (fixes QA):** `src/components/ui/LanguageSwitcher.astro`, `src/components/ui/Header.astro`, `src/components/ui/Footer.astro`, `src/components/ui/ContactForm.astro`, `src/components/ui/HomePage.astro`
- **Componentes UI nuevos:** `src/components/ui/Breadcrumbs.astro`, `src/components/ui/FaqSection.astro`, `src/components/ui/CoffeeShippingBlock.astro`, `src/components/ui/SchoolPage.astro`, `src/components/ui/CourseDetailPage.astro`, `src/components/ui/LabPage.astro`, `src/components/ui/CoffeePage.astro`, `src/components/ui/CoffeeEditionPage.astro`, `src/components/ui/AboutPage.astro`, `src/components/ui/ContactPage.astro`, `src/components/ui/ThanksPage.astro`, `src/components/ui/PrivacyPage.astro`
- **Páginas ES (23 URLs):** `src/pages/es/index.astro`, `src/pages/es/escuela/index.astro`, `src/pages/es/escuela/[slug].astro`, `src/pages/es/laboratorio/index.astro`, `src/pages/es/cafe/index.astro`, `src/pages/es/cafe/[slug].astro`, `src/pages/es/nosotros/index.astro`, `src/pages/es/contacto/index.astro`, `src/pages/es/contacto/gracias/index.astro`, `src/pages/es/privacidad/index.astro`
- **Páginas EN (23 URLs):** `src/pages/en/index.astro`, `src/pages/en/school/index.astro`, `src/pages/en/school/[slug].astro`, `src/pages/en/lab/index.astro`, `src/pages/en/coffee/index.astro`, `src/pages/en/coffee/[slug].astro`, `src/pages/en/about/index.astro`, `src/pages/en/contact/index.astro`, `src/pages/en/contact/thanks/index.astro`, `src/pages/en/privacy/index.astro`
- **Sistema:** `src/pages/404.astro`
- **Activos optimizados (`src/assets/fotos/`):**
  - Actualizada: `hero-secado.jpg` (`Fotos/Selección/IMG 17.jpg`, recorte limpio sin camisas ni placa azul comercial)
  - Nuevas (máx. 2000 px, sin EXIF, sin `Fakes/` ni `Hefesto`): `escuela-grupo.jpg` (`ESCUELA DE CATACIÓN Y BARISMO/IMG 13.jpg`), `finca-cosecha.jpg` (`FINCAS/IMG 18.jpg`), `finca-equipo-campo.jpg` (`FINCAS/IMG 20.jpg`), `curso-v60.jpg` (`CURSOS/IMG 14.jpeg`) y `casharpitas-og.jpg` (1200×630 desde `Fotos/Selección/IMG 23.jpg`).

## 3. Decisiones tomadas y por qué
- **Sitemap limpio (`astro.config.mjs`):** además de excluir `/lab/` (A4) y la raíz, se excluyeron `/es/contacto/gracias/` y `/en/contact/thanks/` porque llevan `noindex`, evitando avisos en Google Search Console. `/en/lab/` (Laboratorio en inglés) queda incluido correctamente.
- **Mapa discreto de Moyobamba en Contacto:** se implementó una tarjeta vectorial ligera sin `<iframe>` ni cookies ni pin de dirección exacta (respetando `ADDRESS.confirmed === false` y el presupuesto de rendimiento), con enlace externo a Google Maps.
- **Carrusel de equipo en Nosotros sin logos institucionales ni menores en primer plano:** se usaron 6 fotos reales limpias (`hero-cata`, `ruta-tueste-cafe-verde`, `finca-equipo-campo`, `ruta-a-tu-medida`, `finca-grupo`, `escuela-grupo`) evitando `EVENTOS/IMG 03.jpg` (que exhibe banners de terceros).
- **Sin IDs duplicados en Nosotros:** como `src/content/paginas/{es,en}/nosotros.md` ya incluyen `<a id="el-nombre">` / `<a id="the-name">`, el bloque lateral no repite el mismo `id`.

## 4. Pendientes y `TODO:`
- `TODO:` Configurar `PUBLIC_FORM_ENDPOINT` (Web3Forms / Formspree) cuando el cliente confirme cuenta de recepción para la vista previa, y crear `contacto.php` en Hostinger al migrar a `casharpitas.com`.
- `TODO:` Confirmar dirección exacta (`ADDRESS.confirmed`), razón social, RUC, apellidos pendientes (`Jens`, `Keys`, `Tito`), retratos individuales del equipo y testimonios reales con permiso.
- `TODO:` Fotos reales de grano tostado / grano oro (para `ExplodedView` y `BeforeAfter`) y vector original del logo `Perro Bravo`.
- **Etapa 2 (A7):** ranuras `data-slot="cart"` (cabecera y fichas de edición) y `data-slot="libro-reclamaciones"` (pie) listas y ocultas.

## 5. Qué necesito de quién
- **A6 (QA):** auditoría completa de Fase 4 / Ronda 2 sobre las 47 URLs (ES/EN, responsive 360→1920 px, `prefers-reduced-motion`, contraste AA, áreas táctiles, JSON-LD, formularios `tú`/`usted` y efectos motion integrados).
- **A0 (Líder):** fusión de `agente/a5-paginas` en `main` tras el visto bueno de QA para publicar la vista previa completa en GitHub Pages (Puerta 2).
