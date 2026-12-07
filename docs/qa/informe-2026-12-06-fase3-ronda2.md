# Informe QA — Fase 3, Ronda 2 (Puerta 2 · sitio completo 47 URLs ES/EN)

> **Auditor:** A6 (QA / Revisor independiente) · **Fecha:** 2026-12-07
> **Objetivo auditado:** `/run/media/eduardo/DONGWON/Ubuntu_shared/Trabajos/Webs/casharpitas-wt/a5/dist` (rama `agente/a5-paginas`, commit `0b5caa2`, 47 URLs públicas ES/EN + raíz + 10 `/lab/`).
> **Entorno:** Google Chrome 158.0.8127.107 headless vía CDP sirviendo `dist/` bajo `/casharpitas-web/` sin caché (94 cargas de todas las 47 URLs en 1440×900 y 360×800 + matriz de 16 escenarios de Inicio ES/EN en 360, 390, 768, 1024, 1440, 1920 px y `prefers-reduced-motion: reduce` + pruebas interactivas por plantilla) + auditoría estática completa de HTML, enlaces, anclas, JSON-LD y `sitemap-0.xml`.

---

## 1. Resumen ejecutivo y dictamen

**Conteo por gravedad (nuevos hallazgos Ronda 2):** `Críticos: 0 · Altos: 1 · Medios: 2 · Bajos: 3`

**Dictamen:** **APROBADO PARA PUERTA 2** (`Críticos: 0`; los 7 hallazgos abiertos de Ronda 1 quedaron **100 % cerrados** y el sitio completo de 47 URLs ES/EN está listo para fusionar en `main` y mostrar la vista previa a Eduardo y al cliente. Los 6 puntos detectados abajo —1 alto, 2 medios, 3 bajos— pasan al pulido de Fase 4).

### Qué se verificó en las 47 URLs públicas (ES + EN + 404)
- **0 errores de consola** y **0 errores de red** en las 94 cargas (47 URLs × 1440 y 360 px) + 16 escenarios de Inicio.
- **0 px de desborde horizontal** en las 47 URLs (1440 y 360 px) y en los 6 anchos de Inicio (360, 390, 768, 1024, 1440, 1920 px).
- **1 solo `<h1>`** por página (47/47), **0 `id` duplicados**, **0 imágenes rotas**, **0 `img` sin `alt`**, solo las **3 familias tipográficas** aprobadas (`Archivo`, `Instrument Serif`, `Martian Mono`).
- **0 enlaces internos rotos**, **0 anclas rotas** (incluidas las 9/9 anclas §2.3 de `/es/laboratorio/` y `/en/lab/`), **0 enlaces `#`**, **0 `TODO:`/`DEMO:`/`Lorem`/`Hefesto`** visibles.
- **Selector ES↔EN y `hreflang` 100 % recíprocos** (`a-medida` ↔ `custom`, `laboratorio` ↔ `lab`, `cafe` ↔ `coffee`, `nosotros` ↔ `about`, `contacto` ↔ `contact`, `gracias` ↔ `thanks`, `privacidad` ↔ `privacy`).
- **`sitemap-0.xml` limpio (44 URLs indexables):** incluye `/en/lab/`, excluye `/lab/*`, excluye raíz `/` y excluye `/es/contacto/gracias/` y `/en/contact/thanks/` (ambas con `noindex`, igual que `/404.html`).
- **JSON-LD válido** en todas las plantillas (`Organization`, `LocalBusiness`, `Course`, `Product` en `PEN`, `BreadcrumbList`), sin `streetAddress` (`ADDRESS.confirmed === false`), sin `aggregateRating`/`review` inventados y sin `offers.price` en cursos.
- **Integración motion A4 operativa** en todas las plantillas (`KineticText`, `ExplodedView`, `MaskReveal`, `ImageAccordion`, `CourseFlipCard`, `BeforeAfter`, `LineDraw`, `ParallaxDepth`, `LiquidEditions` + evento `edicion:cambio` sincronizando `#cafe-banda-edicion`, `LightSweep`, `PopIn`), `MobileActionBar` apareciendo tras 320 px y ocultándose al llegar a `#site-footer`, scroll siempre libre y sin popups.

---

## 2. Verificación de cierre de Ronda 1 (A5: `#2`–`#7` y `#10`)

| # Ronda 1 | Hallazgo original | Verificación en `0b5caa2` / `a5/dist` | Estado |
|---|---|---|---|
| **#2 (Alto)** | `glob-loader` sin `generateId` (21 colisiones ES/EN) | `generateId: ({ entry }) => entry.replace(/\.mdx?$/, '')` presente en `src/content.config.ts` L59. 0 avisos y las 47 URLs ES+EN muestran su idioma correcto sin sobrescritura. | **Cerrado** |
| **#3 (Medio)** | Contraste `3,99:1` en `250 g` de Old Times (`opacity-90`) | `opacity-90` eliminada (`opacity: 1`). Contraste ≥ 4,54:1 AA y **0 fallos reales de contraste** en `/es/` y `/en/`. | **Cerrado** |
| **#4 (Medio)** | Áreas táctiles < 44 px en móvil (carrusel, `LanguageSwitcher`, `Footer`) | Puntos del carrusel hero, botón `Pausa`, botones `ES`/`EN` (`min-w-[44px] min-h-[44px]`) y altura de enlaces en `Footer` (`44 px`) corregidos y verificados en 360 px. | **Cerrado** |
| **#5 (Medio)** | Placa azul comercial residual en `hero-secado.jpg` | Nuevo recorte limpio verificado visualmente en `src/assets/fotos/hero-secado.jpg` y capturas 360/1440 px: sin camisas «ESENCIA AMAZÓNICA» ni placa azul residual. | **Cerrado** |
| **#6 (Medio)** | `:focus-visible` verde oscuro sobre header transparente oscuro | `--paleta-foco: var(--paleta-foco-oscuro)` aplicado en `Header.astro` L295. Verificado con `Tab` en Chrome: anillo oro `rgb(241, 198, 151)` (`#F1C697`) de `3px`. | **Cerrado** |
| **#7 (Medio)** | Cadenas ES fijas en `ContactForm` EN + `action` sin `withBase()` | Verificado en `/en/contact/` y `/en/lab/`: 100 % EN (`Custom courses (Casharpitas)`, `name@example.com`, `Leave this field blank`, 0 fugas ES); `/es/laboratorio/#hablemos` en variante `usted` (`Déjenos su WhatsApp`, `Cuéntenos`); `action="/casharpitas-web/contacto.php"` con `withBase()`; precarga `?tipo=`/`?curso=`/`?edicion=` y validación accesible operativas. | **Cerrado** |
| **#10 (Bajo)** | Sincronización EN/SEO, `fotoAlt` §3 y `og:image` | Todos los `fotoAlt`/`carruselAlt`/`galeriaAlt`/`mapaAlt`/`logoAlt` de A1 §3 conectados en ES/EN; `og:image` (`casharpitas-og.jpg`) válida en las 47 URLs; JSON-LD integrado en todas las plantillas. | **Cerrado** |

---

## 3. Tabla de nuevos hallazgos (Ronda 2 → Fase 4)

| # | Página | Problema | Gravedad | Cómo reproducirlo | Agente responsable | Estado |
|---|---|---|---|---|---|---|
| R2-1 | `/es/laboratorio/`, `/en/lab/` (`BeforeAfter.astro`) | **CLS elevado en escritorio (`0,2435` ES / `0,2462` EN > meta `< 0,1`):** `BeforeAfter.astro` renderiza `.ba__marco` como 2 imágenes apiladas (`display: grid`) en el HTML inicial y, al ejecutarse su script módulo tras el primer pintado, añade `.ba--js` colapsando la caja a una sola relación `4/3`, desplazando todo el bloque hero ~500 px hacia arriba (`sources: DIV.ba__marco`, `DIV.lg:col-span-6`). | **alto** | Abrir `/casharpitas-web/es/laboratorio/` o `/en/lab/` en Chrome 1440×900 (sin caché) con `PerformanceObserver({ type: 'layout-shift' })`. Solución sugerida: usar `@media (scripting: enabled)` junto con `not (prefers-reduced-motion: reduce)` en CSS para reservar la altura de marco único `4/3` desde el primer pintado, manteniendo las 2 imágenes apiladas bajo `scripting: none` y `reduced-motion`. | A4 | Abierto (Fase 4) |
| R2-2 | `/es/laboratorio/`, `/en/lab/` (`LabPage.astro` L159) | **Contraste AA insuficiente (`4,35:1` < 4,5:1):** en el bloque «Qué hacemos» (6 tarjetas), los números `02` (`data-tema="old-times"`) y `04` (`data-tema="funky"`) en `12 px` aplican `opacity-85`, rebajando el contraste de `5,82:1` / `6,00:1` a **`4,35:1`**. | **medio** | Abrir `/casharpitas-web/es/laboratorio/` o `/en/lab/` en Chrome e inspeccionar `<span class="tipo-mono text-xs font-bold opacity-85">02</span>` y `04`. Solución: quitar `opacity-85` en `LabPage.astro` L159. | A5 | Abierto (Fase 4) |
| R2-3 | `/es/cafe/`, `/en/coffee/` (`CoffeePage.astro` L115–118) | **Encuadre del primer pantallazo en escritorio (1440×900):** el `<h1>` (`text-h1`, `108 px`) dentro de `max-w-3xl` parte «Cinco ediciones. Un origen: San Martín.» en 6 líneas (~620 px de alto), empujando todo el selector `LiquidEditions` y la bolsa fuera del primer viewport y dejando media pantalla vacía a la derecha. | **medio** | Abrir `/casharpitas-web/es/cafe/` a 1440×900 y observar el primer pantallazo. Solución: ampliar el ancho del titular (`max-w-none`) o ajustar tamaño/padding superior (`py-lg`) para que el H1 ocupe 2 líneas y las pestañas/bolsa asomen sin scroll. | A5 | Abierto (Fase 4) |
| R2-4 | `/es/contacto/`, `/en/contact/`, `/es/laboratorio/`, `/en/lab/` (`ContactForm.astro` L394) y `Footer.astro` | **Ajuste menor de área táctil en 360 px:** el enlace secundario «Escríbenos por WhatsApp →» / «Message us on WhatsApp →» bajo el botón Enviar mide **20 px de alto** (falta `inline-flex items-center justify-center min-h-[44px]`). Además, 3 enlaces de 1 palabra en `Footer` (`Floral`, `Funky`, `About`) miden 44 px de alto pero 35–38 px de ancho (`min-w-[44px]` opcional). | **bajo** | Abrir `/casharpitas-web/es/contacto/` en 360×800 y medir el enlace `a.text-sm.font-semibold` al pie del formulario. | A5 | Abierto (Fase 4) |
| R2-5 | 13 páginas interiores (`es/cafe/*`, `en/coffee/*`, `es/escuela/a-medida/`, `en/school/custom/`, `es/escuela/brewing/`, `en/lab/`) | **`<title>` renderizado entre 66 y 75 caracteres (> 60):** los `title` del frontmatter (A1) miden ≤ 57 caracteres, pero al no contener «Casharpitas», `formatDocumentTitle()` les agrega ` · Casharpitas` (+14 caracteres), p. ej. `Coffee Cupping Lab in Peru: Lot Analysis & Field Advisory · Casharpitas` (71 caracteres). | **bajo** | Revisar `<title>` en `dist/en/lab/index.html`, `dist/en/school/custom/index.html` y `dist/es/cafe/*/index.html`. | A1 / A5 | Abierto (Fase 4) |
| R2-6 | `/es/escuela/`, `/en/school/` | **Peso de 1.ª carga en escritorio 1440 px cercano al tope (`2,28 MB` = `2 334,8 KB`):** cumple ≤ 2,5 MB (y en móvil 360 px pesa solo `972,8 KB`), pero al tener los 5 paneles horizontales de `ImageAccordion` en el primer viewport de 1440 px descarga `2 006,8 KB` de imágenes juntas. Conviene optimizar los pesos de las 5 fotos de ruta en Fase 4. | **bajo** | Cargar `/casharpitas-web/es/escuela/` sin caché a 1440×900 y medir transferencia de red. | A5 / A4 | Abierto (Fase 4) |

---

## 4. Métricas medidas en navegador (Chrome 158 headless, sin caché)

### 4.1. Inicio (`/es/` y `/en/` — 6 anchos + `prefers-reduced-motion: reduce`)

| Ruta | Viewport | Modo | Consola / Red | Peso 1.ª carga (≤ 2,5 MB) | Peso total tras scroll | Desborde X | H1 | 3 puertas sin scroll | CLS (< 0,1) | Contraste AA |
|---|---|---|---:|---:|---:|---:|---:|---|---:|---|
| `/es/` | 360 × 640 | Móvil táctil | 0 / 0 | **705,2 KB** (0,69 MB) | 1 067,5 KB | 0 px | 1 | Sí | 0,0000 | OK (0 fallos reales*) |
| `/es/` | 390 × 844 | Móvil táctil | 0 / 0 | **654,8 KB** (0,64 MB) | 1 017,1 KB | 0 px | 1 | Sí | 0,0000 | OK |
| `/es/` | 768 × 1024 | Tablet táctil | 0 / 0 | **814,0 KB** (0,79 MB) | 1 299,8 KB | 0 px | 1 | Sí | 0,0000 | OK |
| `/es/` | 1024 × 768 | Escritorio | 0 / 0 | **654,8 KB** (0,64 MB) | 933,2 KB | 0 px | 1 | Sí | 0,0000 | OK |
| `/es/` | 1440 × 900 | Escritorio | 0 / 0 | **814,0 KB** (0,79 MB) | 1 182,9 KB | 0 px | 1 | Sí | 0,0000 | OK |
| `/es/` | 1920 × 1080 | Escritorio | 0 / 0 | **814,0 KB** (0,79 MB) | 1 182,9 KB | 0 px | 1 | Sí | 0,0000 | OK |
| `/es/` | 1440 × 900 | `reduced-motion` | 0 / 0 | **814,0 KB** | 1 219,5 KB | 0 px | 1 | Sí | 0,0002 | OK (0 fallos) |
| `/es/` | 360 × 640 | `reduced-motion` | 0 / 0 | **654,8 KB** | 1 053,7 KB | 0 px | 1 | Sí | 0,0000 | OK (0 fallos) |
| `/en/` | 360 → 1920 + `reduce` | 8 escenarios | 0 / 0 | **654,7–814,0 KB** | 933–1 300 KB | 0 px | 1 | Sí (8/8) | ≤ 0,0001 | OK (100 % EN) |

*\*Nota técnica: en `ExplodedView` colapsado (`scrollY = 0`), las leyendas `figcaption` tienen `opacity: 0` intencional hasta que se abre la escena con scroll (no es fallo real de contraste; en `reduced-motion` pasan con 0 fallos).*
- **Motion verificado en Inicio:** `KineticText` (`.kt--on`), `ExplodedView` (`.ev--anim`) y ambos `MaskReveal` (Laboratorio y Nosotros) se revelan al 100 % (`data-visible="true"`) al entrar en viewport.

### 4.2. Resumen por plantilla (las 47 URLs públicas medidas en 1440×900 y 360×800)

| Plantilla (URLs ES + EN) | URLs | Consola / Red | Peso 1.ª carga (1440 / 360) | Desborde X | CLS máx. (1440 / 360) | Contraste AA | Funcionalidades verificadas |
|---|---:|---:|---:|---:|---:|---|---|
| **Inicio** (`/es/`, `/en/`) | 2 | 0 / 0 | 814 / 655 KB | 0 px | 0,0000 / 0,0000 | OK | 3 puertas sin scroll, `KineticText`, `ExplodedView`, `MaskReveal`, foco oro en header. |
| **Escuela** (`/es/escuela/`, `/en/school/`) | 2 | 0 / 0 | 2 335 / 973 KB | 0 px | 0,0000 / 0,0000 | OK | `ImageAccordion` (5 rutas, clic/`aria-expanded`/`inert`), `CourseFlipCard` (4 tarjetas volteables), tabla completa, precios `Consultar`/`Inquire`. |
| **Fichas de curso** (10 ES + 10 EN) | 20 | 0 / 0 | 450–850 KB | 0 px | 0,0000 / 0,0000 | OK | FAQ 4 preguntas (`details`), `CourseFlipCard` en «Qué sigue», `MobileActionBar` (oculta arriba, visible al bajar, oculta en `#site-footer`), `a-medida` ↔ `custom`, `Q Arabica Grader` = CQI. |
| **Laboratorio** (`/es/laboratorio/`, `/en/lab/`) | 2 | 0 / 0 | 1 389 / 1 389 KB | 0 px | **0,2462** / 0,0000 (**R2-1**) | **R2-2** (`02`/`04`: 4,35) | `BeforeAfter` (`50%`→`72%`), `LineDraw`, `ParallaxDepth`, 9/9 anclas §2.3, `ContactForm` `usted` (ES) / B2B (EN), `MobileActionBar`. |
| **Café Perro Bravo** (`/es/cafe/`, `/en/coffee/`) | 2 | 0 / 0 | 720 / 610 KB | 0 px | 0,0000 / 0,0000 | OK | `LiquidEditions` cambia `data-tema` y sincroniza `#cafe-banda-edicion` (`old-times` → `floral` → `robusta`), 5 precios exactos (`S/ 25, 50, 40, 40, 35`), ranura carrito oculta, `MaskReveal`. *(Encuadre H1: R2-3).* |
| **Fichas de edición** (5 ES + 5 EN) | 10 | 0 / 0 | 510–620 KB | 0 px | 0,0000 / 0,0000 | OK | `LightSweep`, `PopIn`, tema propio por edición, precios/variedades exactos (Mieles Negras = Pache Honey `S/ 40.00`), `MobileActionBar`, carrito oculto, JSON-LD `Product` `PEN`. |
| **Nosotros** (`/es/nosotros/`, `/en/about/`) | 2 | 0 / 0 | 1 215 / 1 215 KB | 0 px | 0,0000 / 0,0000 | OK | `ParallaxDepth`, `LineDraw` (`mapa`, `--ld-p: 1`), `MaskReveal`, `#el-nombre` / `#the-name`, 5 tarjetas equipo sin apellidos inventados. |
| **Contacto** (`/es/contacto/`, `/en/contact/`) | 2 | 0 / 0 | 380 / 370 KB | 0 px | 0,0000 / 0,0000 | OK | Precarga `?tipo=curso&curso=barista-skills` y `?tipo=cafe&edicion=floral`, validación accesible (`aria-invalid`, `role="alert"`), 100 % EN en `/en/contact/`, `action="/casharpitas-web/contacto.php"`. |
| **Gracias** (`/es/contacto/gracias/`, `/en/contact/thanks/`) | 2 | 0 / 0 | 260 / 260 KB | 0 px | 0,0000 / 0,0000 | OK | `noindex`, excluidas de `sitemap-0.xml`, enlaces de retorno válidos. |
| **Privacidad** (`/es/privacidad/`, `/en/privacy/`) | 2 | 0 / 0 | 265 / 265 KB | 0 px | 0,0000 / 0,0000 | OK | Índice accesible (`ui.a11y.enEstaPagina`), enlaces internos válidos. |
| **404 bilingüe** (`/404.html`) | 1 | 0 / 0 | 260 / 260 KB | 0 px | 0,0000 / 0,0000 | OK | `noindex`, 3 puertas + enlaces rápidos `/es/`, `/en/`, Contacto ES/EN. |
