# Informe QA — Fase 3, Ronda 1 (2026-12-06)

> **Auditor:** A6 (QA / Revisor independiente)
> **Entorno de prueba:** Google Chrome 158.0.8127.107 headless vía CDP, sirviendo los `dist/` compilados bajo el prefijo `/casharpitas-web/` (sin caché, emulación móvil táctil, teclado y `prefers-reduced-motion: reduce`) + inspección estática de código y contenido.
> **Alcance auditado:**
> 1. **A5 (Entrega 1):** Inicio `/es/` y `/en/` + componentes comunes (`casharpitas-wt/a5/dist` y `src/`).
> 2. **A4 (Fase 3 motion):** Índice `/lab/` y los 9 laboratorios de efectos (`casharpitas-wt/a4/dist` y `src/`).
> 3. **A1 (EN/SEO y §3):** `src/content/*/en/`, `src/i18n/en/`, `src/i18n/es/` (§3), `src/i18n/seo.ts` y `docs/seo/plan-google.md` (ya en `main` / `a6`).

---

## 1. Resumen ejecutivo y dictamen

**Conteo abierto tras re-verificación A4 (`b8b56ff`):** `Críticos: 0 · Altos: 1 · Medios: 5 · Bajos: 2` *(conteo inicial Ronda 1: `Críticos: 1 · Altos: 1 · Medios: 7 · Bajos: 3`; cerrados `#1`, `#8`, `#9` y `#12` de A4)*.

**Dictamen global Ronda 1:** **APROBADO PARA FUSIÓN** (`Críticos: 0` en A1, A4 y A5 Entrega 1).

### Dictamen desglosado por entrega

| Entrega | Agente | Críticos | Altos | Medios | Bajos | Dictamen parcial |
|---|---|---:|---:|---:|---:|---|
| EN/SEO y §3 alts/a11y | A1 | 0 | 0 | 0 | 0 | **APROBADO** (ya en `main`) |
| Inicio ES/EN + componentes comunes (Entrega 1) | A5 | 0 | 1* | 5 | 2 | **APROBADO PARA FUSIÓN** (*el Alto de `generateId` es conocido y queda para Entrega 2) |
| 9 laboratorios `/lab/` y componentes motion | A4 | 0 | 0 | 0 | 0 | **APROBADO PARA FUSIÓN** (re-verificado en `b8b56ff`) |

**Resumen de hallazgos clave:**
- **Bloqueante en A4 (`MaskReveal.astro`):** En Chrome real (1440 px y 360 px, sin `reduced-motion`), las imágenes envueltas en `<MaskReveal>` **nunca se revelan** al hacer scroll: `forma="cortina"` queda **100 % invisible** (`clip-path: inset(0 0 100% 0)`, `intersectionRatio: 0`) y `forma="circulo"` queda atascada en un círculo diminuto del 8 % (`intersectionRatio: 0.0267 < 0.08`). La causa es que `clip-path` se aplica directamente sobre el elemento `[data-mr]` observado por `IntersectionObserver({ threshold: 0.08 })`, lo que recorta su `intersectionRect` por debajo del umbral. Se corrige en minutos moviendo `clip-path` a un contenedor interno.
- **A5 Entrega 1 sólida:** 0 errores de consola y 0 de red, 0 px de desborde horizontal en los 6 anchos (360→1920 px), CLS = `0.000`, peso de primera carga **0,67–0,79 MB** (muy por debajo de la meta ≤ 2,5 MB), un solo H1, las **3 puertas visibles sin scroll** incluso en 360×640, menú móvil accesible (foco, `Esc`, trampa de foco y restauración de scroll), WhatsApp a `51986429960` con mensaje prellenado, precios Perro Bravo exactos al brief (`S/ 25.00, 50.00, 40.00, 40.00, 35.00`), 0 enlaces `#` y 0 `TODO:` visibles. Quedan 5 ajustes medios (contraste `250 g` de Old Times, áreas táctiles < 44 px en móvil, placa comercial residual en `hero-secado.jpg`, anillo de foco oscuro sobre hero transparente y detalles EN/`withBase` en `ContactForm.astro`) más el pendiente alto ya conocido de `generateId` en `src/content.config.ts` para Entrega 2.
- **A1 EN/SEO y §3 impecable:** 56/56 `title` ≤ 60 (máx. 57) y 56/56 `description` ≤ 155 (máx. 154) únicos, 18/18 `OG_PAGES` dentro de límite, precios y variedades exactos al brief, cursos y servicios con `Consultar`/`Inquire`, `Q Arabica Grader` atribuido a CQI, cero datos inventados y JSON-LD válido que omite `streetAddress` mientras `ADDRESS.confirmed === false`.

---

## 2. Tabla completa de hallazgos

| # | Área / Página | Problema | Gravedad | Cómo reproducirlo | Agente responsable | Estado |
|---|---|---|---|---|---|---|
| 1 | A4 · `/lab/microinteracciones/` (`MaskReveal.astro`) | **Imágenes permanentemente ocultas/recortadas:** `MaskReveal` aplica `clip-path` (`circle(8%)` / `inset(0 0 100% 0)`) sobre el mismo nodo `[data-mr]` que observa `observeOnce()` (`IntersectionObserver` con `threshold: 0.08`). En Chrome 158, el recorte reduce `intersectionRatio` a `0.0267` (círculo) y `0` (cortina), por lo que `isIntersecting` nunca pasa a `true` y `data-visible` nunca se activa. La foto en cortina queda 100 % invisible y la circular atascada en 8 %. | **crítico** | Abrir `/casharpitas-web/lab/microinteracciones/` en Chrome (1440×900 o 360×800, `prefers-reduced-motion: no-preference`) y bajar hasta «04 · MaskReveal». Ambas fotos siguen recortadas (`data-visible` ausente). Solución: aplicar `clip-path` a un hijo interno (`.mr__inner`) y observar el contenedor padre sin recorte. | A4 | Cerrado (verificado en `b8b56ff`) |
| 2 | A5 · `src/content.config.ts` (L54) | **Colisión de IDs en Astro 7 `glob-loader` al unir ES + EN:** `glob()` sin `generateId` usa `frontmatter.slug` como ID. Verificado en `main`/`a6` que hay **21 colisiones** entre ES y EN (`paginas`: `inicio`, `404`; `cursos`: 9 slugs; `cafes`: 5 ediciones; `equipo`: 5 fichas), provocando sobrescritura de entradas al compilar con el contenido EN de A1. | **alto** | Revisar `src/content.config.ts` L54 en `a5` y comparar `slug` de `src/content/{cafes,cursos,paginas}/es/` vs `en/` en `main`. Solución: añadir `generateId: ({ entry }) => entry.replace(/\.mdx?$/, '')`. | A5 | Confirmado · Pendiente Entrega 2 (no bloquea Entrega 1) |
| 3 | A5 · Inicio `/es/` y `/en/` (`HomePage.astro` L724) | **Contraste AA insuficiente (3,99:1):** en la tarjeta **Old Times** (`data-tema="old-times"`), el texto `250 g` (`10,4 px`) usa `opacity-90` sobre `bg-tema-acento` (`#B34B28`) con `text-tema-sobre-acento` (`#F9EBDD`), bajando el contraste de 4,54:1 a **3,99:1** (< 4,5:1 AA). | **medio** | Abrir `/casharpitas-web/es/`, bajar al bloque Café Perro Bravo e inspeccionar `<span>250 g</span>` en la banda terracota de Old Times. Solución: quitar `opacity-90` (o usar `#FFFFFF`, 5,31:1). | A5 | Abierto |
| 4 | A5 · Inicio y componentes comunes (`HomePage.astro`, `LanguageSwitcher.astro`, `Footer.astro`) | **Objetivos táctiles < 44 px en móvil (360 y 390 px):** (a) puntos del carrusel hero miden **32×32 px** (`w-8 h-8`, L289) y botón `Pausa` mide **36 px** de alto (`min-h-[36px]`, L309); (b) enlaces `ES`/`EN` de `LanguageSwitcher` miden **34×44 px** (`min-w-[34px]`); (c) enlaces de listas en `Footer` miden **15 px** de alto en móvil. | **medio** | Abrir `/casharpitas-web/es/` a 360×640 y medir `getBoundingClientRect()` de `[data-hero-dot]`, `[data-hero-pause]`, `[data-lang-switch]` y `#site-footer a`. | A5 | Abierto |
| 5 | A5 · Inicio (`src/assets/fotos/hero-secado.jpg`) | **Marca/letrero de terceros residual en foto de hero:** tras recortar las camisas «ESENCIA AMAZÓNICA» de `IMG 17.jpg`, aún queda visible una placa azul comercial (`…ITA / ACIONES / 939 301 933`) en la esquina inferior derecha junto a las camas de secado, asomando sobre el botón Pausa. Incumple `docs/diseno/sistema.md` §7. | **medio** | Inspeccionar `src/assets/fotos/hero-secado.jpg` o abrir `/casharpitas-web/es/` (diapositiva 1/3) a 360×640 y 1440×900 junto a la esquina inferior derecha. | A5 | Abierto |
| 6 | A5 · Cabecera (`Header.astro` L62–72) | **Anillo `:focus-visible` de bajo contraste sobre hero oscuro:** cuando `transparentHero={true}` y `data-scrolled="false"`, `<header>` no cambia `--paleta-foco` a `--paleta-foco-oscuro` (`#F1C697`), mostrando foco en verde oscuro `#23644D` sobre el velo oscuro del hero (~2,3:1), incumpliendo `docs/diseno/sistema.md` §3. | **medio** | Abrir `/casharpitas-web/es/` a 1440×900 (scroll en 0) y pulsar `Tab` hasta enfocar los enlaces de navegación del header. Solución: aplicar `--paleta-foco: var(--paleta-foco-oscuro)` cuando `[data-transparent-hero='true'][data-scrolled='false']`. | A5 | Abierto |
| 7 | A5 · `ContactForm.astro` (revisión por código) | **Cadenas en español fijo en modo `en` y ruta `action` sin `withBase()`:** L61 (`'Cursos personalizados'`), L141 (label del honeypot inline en lugar de `t.a11y.campoTrampa`), L224 (`placeholder="nombre@correo.com"`) y L603 (`'Enviar'`) quedan en español con `lang="en"`. Además, L96 (`FORM_ENDPOINT \|\| '/contacto.php'`) no aplica `withBase()`, rompiendo el envío sin JS bajo `/casharpitas-web/`. *(Nota positiva: accesibilidad, variante `usted`, validación y honeypot `sr-only`/`aria-hidden`/`tabindex="-1"` están bien implementados).* | **medio** | Leer `src/components/ui/ContactForm.astro` líneas 51–69, 96, 141, 224 y 603. | A5 | Abierto |
| 8 | A4 · `/lab/course-flip/` (`CourseFlipCard.astro` L301) | **Contraste AA insuficiente (4,40:1) en tema `verde`:** `.cfc__datos dt` (`Duración`, `Modalidad`, `Precio y fechas`, `12,8 px`) aplica `opacity: 0.78` sobre `#23644D` con texto `#F6EEE3`, reduciendo el contraste de 6,08:1 a **4,40:1** (< 4,5:1 AA). | **medio** | Abrir `/casharpitas-web/lab/course-flip/` en Chrome y medir el contraste computado de `.cfc[data-tema="verde"] .cfc__datos dt`. Solución: subir `opacity` a `>= 0.85` o `1` (o usar `--tema-acento` oro). | A4 | Cerrado (verificado en `b8b56ff`) |
| 9 | A4 · `LineDraw.astro` (L219–226) | **Cruce de tokens no garantizado para temas claros:** `.ld__etiqueta` (`11–13 px`) usa `color: var(--tema-acento)` sobre `background: var(--tema-fondo)`. Aunque en `/lab/line-draw/` se prueba solo con `oscuro` y `papel` (donde pasa AA ≥ 7,32:1), la prop `tema` admite `floral` (`#A8CDE4` sobre `#EBF2F6`, ~1,4:1) y `old-times` (`#B34B28` sobre `#F9EBDD`, <18 px prohibido en `sistema.md` §7). | **medio** | Inspeccionar `src/components/motion/LineDraw.astro` L219–226. Solución: usar `--tema-texto` por defecto y reservar `--tema-acento` únicamente a `[data-tema="oscuro"]` y `[data-tema="verde"]` (como ya hizo A4 en `CourseFlipCard` y `KineticText`). | A4 | Cerrado (verificado en `b8b56ff`) |
| 10 | A5 · Inicio `/en/` y `HomePage.astro` | **Sincronización pendiente con entrega EN/SEO de A1:** `a5/dist/en/` (compilado antes de fusionar A1) aún muestra en español `<title>`, `<meta description>`, 3 puertas, 5 rutas, 5 ediciones y mensajes WhatsApp por fallback; `HomePage.astro` (L122–150, 566, 650, 787, 847) tiene 8 `alt` provisionales en español fijo en vez de consumir `bloques.*.fotoAlt` de A1 §3; falta integrar JSON-LD (`src/i18n/seo.ts`) y `og:image`. | **bajo** | Abrir `/casharpitas-web/en/` en `a5/dist` y revisar `HomePage.astro` L122–150, 566, 650, 787 y 847. | A5 | Esperado en Entrega 1 · Cerrar en Entrega 2 |
| 11 | A5 · Enlaces interiores y `MobileActionBar.astro` | **Alcance Entrega 1:** los enlaces desde Inicio/Cabecera/Pie hacia páginas interiores (`/escuela/`, `/laboratorio/`, `/cafe/`, `/nosotros/`, `/contacto/`, fichas, `/privacidad/`) dan 404 en `a5/dist` (pendientes de Entrega 2). `MobileActionBar.astro` cumple por código (64 px + `safe-area`, aparece tras 320 px, se oculta en `#site-footer`) y correctamente no se monta en Inicio; queda pendiente su prueba en vivo en Entrega 2. | **bajo** | Verificar rutas interiores en `a5/dist` y `src/components/ui/MobileActionBar.astro`. | A5 | Esperado en Entrega 1 |
| 12 | A4 · Componentes motion y `/lab/` (`CourseFlipCard`, `ImageAccordion`, `LiquidEditions`, `Overshoot`, `_LabLayout`) | **Consistencia EN y detalles menores de a11y/táctil:** (a) el fallback EN de precio en `CourseFlipCard` (L103) e `ImageAccordion` (L99) dice `'Ask us'` en lugar de `'Inquire'` (término oficial de A1/brief); (b) los enlaces `target="_blank"` a WhatsApp usan `rel="noopener"` sin `noreferrer` ni texto `sr-only` de aviso de nueva pestaña; (c) en las páginas internas `/lab/` (`noindex`), el enlace `← Lab de efectos` y los anclas `#floral`/`#robusta` de notas miden < 44 px de alto en 360 px (los botones de los componentes sí miden ≥ 44–48 px). | **bajo** | Revisar `CourseFlipCard.astro` L103, L185; `ImageAccordion.astro` L99, L150; `LiquidEditions.astro` L171; `Overshoot.astro` L46; y medir `_LabLayout.astro` en 360×800. | A4 | Cerrado (verificado en `b8b56ff`) |

---

## 3. Métricas medidas en navegador (Chrome 158 headless)

### 3.1. A5 — Inicio (`/es/` y `/en/`, 6 anchos + `prefers-reduced-motion: reduce`)

| Ruta | Ancho × Alto | Modo | Errores consola / red | Peso 1.ª carga (meta ≤ 2,5 MB) | Peso tras scroll completo | Desborde X | H1 | 3 puertas sin scroll | CLS (meta < 0,1) | Contraste AA |
|---|---|---|---:|---:|---:|---:|---:|---|---:|---|
| `/es/` | 360 × 640 | Móvil táctil | 0 / 0 | **684,5 KB** (0,67 MB) | 1 057,7 KB | 0 px | 1 | Sí (418, 486, 554 px) | 0,0000 | 1 fallo (`250 g` Old Times: 3,99) |
| `/es/` | 390 × 844 | Móvil táctil | 0 / 0 | **634,1 KB** (0,62 MB) | 1 007,3 KB | 0 px | 1 | Sí (622, 690, 758 px) | 0,0000 | 1 fallo (`250 g` Old Times: 3,99) |
| `/es/` | 768 × 1024 | Tablet táctil | 0 / 0 | **809,2 KB** (0,79 MB) | 1 329,5 KB | 0 px | 1 | Sí (922 px) | 0,0000 | 1 fallo (`250 g` Old Times: 3,99) |
| `/es/` | 1024 × 768 | Escritorio | 0 / 0 | **634,1 KB** (0,62 MB) | 888,2 KB | 0 px | 1 | Sí (630 px) | 0,0000 | 1 fallo (`250 g` Old Times: 3,99) |
| `/es/` | 1440 × 900 | Escritorio | 0 / 0 | **809,2 KB** (0,79 MB) | 1 173,2 KB | 0 px | 1 | Sí (762 px) | 0,0000 | 1 fallo (`250 g` Old Times: 3,99) |
| `/es/` | 1920 × 1080 | Escritorio | 0 / 0 | **809,2 KB** (0,79 MB) | 1 173,2 KB | 0 px | 1 | Sí (942 px) | 0,0000 | 1 fallo (`250 g` Old Times: 3,99) |
| `/es/` | 1440 × 900 | `reduced-motion` | 0 / 0 | **809,2 KB** | 1 173,2 KB | 0 px | 1 | Sí | 0,0000 | Carrusel pausado (`aria-pressed="true"`), manifiesto opacidad 1 |
| `/es/` | 360 × 640 | `reduced-motion` | 0 / 0 | **634,1 KB** | 1 007,3 KB | 0 px | 1 | Sí | 0,0000 | Carrusel pausado, manifiesto opacidad 1 |
| `/en/` | 360 → 1920 | Normal + `reduce` (8 pruebas) | 0 / 0 | **634–809 KB** | 888–1 329 KB | 0 px | 1 | Sí (todos los anchos) | 0,0000 | Mismos resultados (contenido en fallback ES hasta fusionar A1) |

**Desglose de peso en 1.ª carga de Inicio (`/es/` 1440×900, sin caché):** Imágenes AVIF/WebP `511,8 KB` · Fuentes locales WOFF2 `147,7 KB` · Documento HTML `95,5 KB` · CSS `54,3 KB` · JS runtime React `0 KB`.
**Verificaciones funcionales A5 aprobadas:**
- **Tipografía:** solo las 3 familias del sistema (`Archivo`, `Instrument Serif`, `Martian Mono`), servidas localmente HTTP 200.
- **Menú móvil (360×640):** abre con `aria-expanded="true"`, enfoca `#menu-close`, bloquea scroll de fondo solo mientras está abierto, cierra con `Escape`, devuelve el foco a `#menu-toggle` y libera `overflow` del `<html>`.
- **Carrusel hero:** pausa/reanuda correctamente (`aria-pressed`), indicadores cambian diapositiva activa y en `prefers-reduced-motion: reduce` arranca pausado (`▶ Reanudar`).
- **WhatsApp y precios:** todos los botones apuntan a `https://wa.me/51986429960?text=...` con mensaje prellenado, `target="_blank" rel="noopener noreferrer"` y aviso `sr-only`. Precios Perro Bravo exactos: `S/ 25.00`, `S/ 50.00`, `S/ 40.00`, `S/ 40.00`, `S/ 35.00`.
- **Sin errores de Grain & Grains ni del WordPress anterior:** 0 popups, 0 intros repetidas, 0 contadores en `+0` (cifras reales `150`, `8`, `Primera` en el HTML), 0 enlaces `#`, 0 `TODO:` o `DEMO:` visibles, scroll libre en todo momento.

---

### 3.2. A4 — Índice `/lab/` y los 9 laboratorios (1440 px, 360 px táctil y `prefers-reduced-motion: reduce`)

| Página `/lab/` | Errores consola / red | Peso 1.ª carga (1440 / 360) | Desborde X (1440 / 360) | Scroll libre | CLS máx. | Contraste AA | Interacción y `reduced-motion` |
|---|---:|---:|---:|---|---:|---|---|
| `/lab/` (índice) | 0 / 0 | 153,3 / 153,3 KB | 0 / 0 px | Sí | 0,0000 | OK | Enlaza a los 9 laboratorios; `noindex, nofollow`. |
| `exploded-view` | 0 / 0 | 233,3 / 233,3 KB | 0 / 0 px | Sí | 0,0000 | OK | 1440: `.ev--anim` desplaza capas con scroll (`translate3d`); 360: `.ev--seq` con 3 botones de 45 px; `reduce`: diagrama estático. *(Nota interna `TODO:` solo en `.lab-notas`, fuera del componente).* |
| `kinetic-typography` | 0 / 0 | 178,7 / 178,7 KB | 0 / 0 px | Sí | 0,0010 | OK | Scroll ilumina palabras con `--p`; `reduce` quita `.kt--on` y deja las 28 palabras a opacidad `1`. |
| `image-accordion` | 0 / 0 | 482,1 / 271,5 KB | 0 / 0 px | Sí | 0,0000 | OK (mín. 6,54) | 1440: 5 paneles, clic cambia `aria-expanded` y deja 4 paneles `inert`; 360: lista vertical abierta; `reduce`: sin transiciones. |
| `liquid-transition` | 0 / 0 | 216,5 / 216,5 KB | 0 / 0 px | Sí | 0,0009 | OK en las 5 ediciones (mín. 4,54 Old Times, 6,90 Floral, 6,00 Funky, 6,94 Mieles/Robusta) | Clic en pestañas cambia `data-tema` (`old-times` → `floral` → `robusta`) y emite `edicion:cambio`; `reduce`: fundido sin vertido. |
| `course-flip` | 0 / 0 | 187,9 / 187,9 KB | 0 / 0 px | Sí | 0,0023 | **Fallo #8** (`verde` `<dt>`: 4,40) | Clic alterna `data-volteada`, `inert` y `aria-hidden`; `Escape` regresa al frente; `reduce`: cambio plano sin giro 3D. |
| `before-after` | 0 / 0 | 371,4 / 371,4 KB | 0 / 0 px | Sí | 0,0000 | OK | Slider `range` accesible actualiza `--ba-pos` (`52%` → `75%`), scroll vertical libre en móvil; `reduce`: oculta slider y apila ambas imágenes. |
| `line-draw` | 0 / 0 | 187,7 / 187,7 KB | 0 / 0 px | Sí | 0,0001 | OK en lab (mín. 7,32; **ver #9** para temas claros) | Scroll dibuja `--ld-p` hasta `1` y activa 4/4 y 5/5 nodos; `reduce`: `--ld-p: 1` completo desde inicio. |
| `parallax-depth` | 0 / 0 | 558,2 / 558,2 KB | 0 / 0 px | Sí | 0,0000 | OK | Parallax GPU suave + inclinación 3D solo en puntero fino; `reduce` anula transforms. |
| `microinteracciones` | 0 / 0 | 540,8 / 231,9 KB | 0 / 0 px | Sí | 0,0006 | OK (mín. 5,82) | `LightSweep` (1/1), `PopIn` (3/3) y `Overshoot` OK; **`MaskReveal` ROTO (0/2 revelados en Chrome — ver Crítico #1)**. |

**Tokens y reglas de `docs/efectos.md` en A4:** utiliza únicamente las 3 familias aprobadas y `src/styles/tokens.css` (0 dependencias externas, 0 efectos descartados, scroll nunca bloqueado).

---

### 3.3. A1 — Verificación EN/SEO y §3 (`main` / worktree `a6`)

| Verificación | Resultado | Evidencia |
|---|---|---|
| Nada inventado (testimonios, cifras de impacto, aliados, apellidos, dirección) | **PASA** | Sin testimonios ni reseñas; cifras estrictas del PDF (`150` CAPISAM sin logo ni llamarla «aliado», `8` jóvenes, primera clasificación Taza de Excelencia); apellidos solo confirmados (`Leslie Guerra`, `Elizabeth Mesía`; sin apellidos en `Jens`, `Keys`, `Tito`); `ADDRESS.confirmed === false` respetado (no emite `streetAddress` en JSON-LD). |
| Precios Perro Bravo exactos al brief | **PASA** | `old-times`: `2500`, `floral`: `5000`, `funky`: `4000`, `mieles-negras`: `4000` (Pache, Honey), `robusta`: `3500`, todos `PEN`, tanto en `es/` como en `en/`. |
| Cursos y servicios con Consultar / Inquire + Q Grader = CQI | **PASA** | 10/10 cursos ES (`Consultar`) y EN (`Inquire`), 4/4 servicios ES/EN (`Consultar`/`Inquire`); `q-arabica-grader.md` marcado `certifier: CQI` y credencial CQI en `courseJsonLd`. |
| Unicidad y longitud de `title` (≤ 60) y `description` (≤ 155) | **PASA** | 56/56 `title` únicos (máx. **57** caracteres); 56/56 `description` únicas (máx. **154** caracteres); 18/18 `OG_PAGES` dentro de límite. |
| JSON-LD válido (`src/i18n/seo.ts`) | **PASA** | Validados los 5 constructores (`Organization`, `LocalBusiness`, `Course`, `Product`, `BreadcrumbList`) + `serializeJsonLd` con escape de `<`; omite `offers.price`/fechas en cursos, `aggregateRating`/`review` en productos y `streetAddress` mientras `ADDRESS.confirmed === false`. |
| Guía `docs/seo/plan-google.md` y §3 alts/a11y | **PASA** | Cubre Search Console, GA4 (4 eventos: `whatsapp_click`, `generate_lead`, `view_course`, `view_item`) y Google Business Profile en Moyobamba sin inventar datos; `ui.a11y` y `bloques.*.fotoAlt`/`carruselAlt`/`galeriaAlt`/`mapaAlt` completos en ES y EN. |
| Aviso `glob-loader` `generateId` | **CONFIRMADO** | Registrado como hallazgo **#2 (Alto)** para A5 en Entrega 2; no bloquea la entrega de A1 ni la Entrega 1 de A5. |

---

## 4. Re-verificación puntual de A4 (commit `b8b56ff`, 2026-12-07)

Verificados en Google Chrome 158 headless sobre `casharpitas-wt/a4/dist/` y código fuente de `agente/a4-lab` (`b8b56ff`):
- **`#1` (crítico) `MaskReveal.astro` (`/lab/microinteracciones/`):** **PASA.** El recorte `clip-path` pasó a `.mr__inner` manteniendo `[data-mr]` sin recorte (`outerClip: none`). En **1440×900** y **360×800** (0 errores consola/red, 0 px desborde X), ambas imágenes activan `data-visible="true"` al hacer scroll (`circle(110% at 50% 50%)` e `inset(0px)`), revelándose al 100 %. En `prefers-reduced-motion: reduce`, ambas muestran `clip-path: none` desde el inicio.
- **`#8` (medio) `CourseFlipCard.astro` (`/lab/course-flip/`):** **PASA.** `0` errores consola/red y **0 fallos AA** en frente (48 nodos) y reverso (31 nodos); `.cfc__datos dt` y `.cfc__ceja` en `tema="verde"` pasan a `opacity: 0.94` (**5,59:1** ≥ 4,5:1).
- **`#9` (medio) `LineDraw.astro` (`/lab/line-draw/` + código):** **PASA.** `.ld__etiqueta` usa `--tema-texto` por defecto y `--tema-acento` solo en `[data-tema="oscuro"]`. Probado en navegador en los 8 temas: `oscuro` **10,12**, `verde` **6,08**, `papel` **15,01**, `old-times` **5,82**, `floral` **10,23**, `funky` **6,00**, `mieles-negras` **8,55**, `robusta` **12,24** (8/8 ≥ 4,5:1 AA).
- **`#12` (bajo):** **PASA.** Confirmado `'Inquire'` en `CourseFlipCard.astro` e `ImageAccordion.astro`, y `rel="noopener noreferrer"` más aviso accesible `sr-only` de nueva pestaña en `CourseFlipCard`, `ImageAccordion`, `LiquidEditions` y `Overshoot`.

**Dictamen actualizado A4 y Ronda 1:** **APROBADO PARA FUSIÓN** (`Críticos: 0 · Altos: 1 · Medios: 5 · Bajos: 2` abiertos en total; **A4: 0/0/0/0**).

> **Pendientes para Entrega 2 de A5 (no bloqueantes de Entrega 1):** añadir `generateId` en `src/content.config.ts` (#2), corregir los 5 hallazgos medios (#3 contraste `250 g` Old Times, #4 áreas táctiles ≥ 44 px en móvil, #5 placa residual en `hero-secado.jpg`, #6 anillo `:focus-visible` oro en header transparente y #7 cadenas EN/`withBase()` en `ContactForm.astro`) y conectar `fotoAlt` + `src/i18n/seo.ts`.

