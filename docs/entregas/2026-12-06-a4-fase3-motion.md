# A4 — Entrega Fase 3: alineación a tokens reales, pruebas en navegador y catálogo completo de motion

## 1. Qué hice
1. **Alineé los 4 protagonistas existentes** (`ExplodedView`, `KineticText`, `ImageAccordion`, `LiquidEditions`), `lib/motion.ts` y `/lab/` a `src/styles/tokens.css` real de A3. Eliminé `src/pages/lab/_tokens-provisionales.css`, pasé todos los temas a `[data-tema="..."]`, migré duraciones/curvas a `--duracion-*`, `--curva-*`, `--escalonado`, cargué fuentes locales desde `public/fonts/` y dejé props tipadas + documentadas listas para integración ES/EN con `base: '/casharpitas-web'`.
2. **Probé en navegador real (Google Chrome headless vía CDP)** los 4 protagonistas y los 5 laboratorios nuevos en **1440 px**, **360 px (con emulación táctil y CPU ×4)** y **`prefers-reduced-motion: reduce`** (36 escenarios en total): **0 errores de consola/red**, **0 desbordes horizontales**, **60 fps**, fuentes locales HTTP 200 y scroll siempre libre.
3. **Construí los efectos restantes de Fase 3** en `src/components/motion/`, todos con su página de prueba en `src/pages/lab/` y enlace desde `/lab/`: `CourseFlipCard`, `BeforeAfter`, `LineDraw`, `ParallaxDepth` y las microinteracciones reutilizables (`LightSweep`, `PopIn`, `Overshoot`, `MaskReveal`).
4. Verifiqué `npx -p node@24 npm run check` (44 archivos, 0 errores, 0 advertencias) y `npx -p node@24 npm run build` (14 páginas generadas en limpio).

---

## 2. Archivos creados o cambiados

### Módulo compartido y activos optimizados
- `src/components/motion/lib/motion.ts` — añadido `readDurationMs(token, fallback)` (lee duraciones de `tokens.css`) y `observeOnce(el, fn)` (IntersectionObserver compartido). Sin dependencias externas (0 KB).
- `src/components/motion/img/lab-verde.webp` (82 KB), `lab-cata.webp` (129 KB), `finca-equipo.webp` (273 KB) — fotos reales del cliente optimizadas desde `assets/originales/Fotos/`.

### Protagonistas alineados (4) + nuevos (3)
- `src/components/motion/ExplodedView.astro` → `/lab/exploded-view/`
- `src/components/motion/KineticText.astro` → `/lab/kinetic-typography/`
- `src/components/motion/ImageAccordion.astro` → `/lab/image-accordion/`
- `src/components/motion/LiquidEditions.astro` → `/lab/liquid-transition/`
- `src/components/motion/BeforeAfter.astro` → `/lab/before-after/`
- `src/components/motion/LineDraw.astro` → `/lab/line-draw/`
- `src/components/motion/ParallaxDepth.astro` → `/lab/parallax-depth/`

### Tarjeta flip y microinteracciones reutilizables (5)
- `src/components/motion/CourseFlipCard.astro` → `/lab/course-flip/`
- `src/components/motion/LightSweep.astro` → `/lab/microinteracciones/`
- `src/components/motion/PopIn.astro` → `/lab/microinteracciones/`
- `src/components/motion/Overshoot.astro` → `/lab/microinteracciones/`
- `src/components/motion/MaskReveal.astro` → `/lab/microinteracciones/`

### Laboratorio (`/lab/`)
- Eliminado: `src/pages/lab/_tokens-provisionales.css`
- Nuevo: `src/pages/lab/_lab.css` (importa `tailwindcss` + `../../styles/tokens.css`), `_LabLayout.astro` (preload de `archivo-latin.woff2` con `withBase()`), `index.astro`, `_datos-escuela.ts`, `course-flip.astro`, `before-after.astro`, `line-draw.astro`, `parallax-depth.astro`, `microinteracciones.astro`, y actualización de las 4 páginas existentes.

---

## 3. Resultados de pruebas en navegador (Chrome 158 headless vía CDP)

Cada ruta se probó servida bajo `/casharpitas-web/lab/<slug>/` en 4 escenarios:
- `1440-normal` (1440×900, ratón, CPU ×1)
- `360-normal` (360×800, táctil, **CPU ×4**)
- `1440-reduced` (1440×900, `prefers-reduced-motion: reduce`)
- `360-reduced` (360×800, táctil, `prefers-reduced-motion: reduce`)

| Página `/lab/` | Errores consola / red | Desborde X | Scroll libre | FPS (incl. 360px CPU ×4) | Comportamiento verificado |
|---|---|---|---|---|---|
| `exploded-view` | 0 / 0 | 0 px | Sí | 60 fps | Desktop `.ev--anim` desplaza capas; 360px `.ev--seq` con botones táctiles de 45 px; `reduce` deja diagrama estático. |
| `image-accordion` | 0 / 0 | 0 px | Sí | 60 fps | Desktop `.acc--h` (1 abierto, clic cambia panel + `inert`); 360px lista vertical con 5 rutas abiertas; `reduce` sin transiciones. |
| `liquid-transition` | 0 / 0 | 0 px | Sí | 60 fps | Clic en Floral dispara vertido SVG `--tema-acento` → `--tema-fondo`, actualiza `data-tema` y evento `edicion:cambio` en banda; `reduce` hace fundido sin vertido. |
| `kinetic-typography` | 0 / 0 | 0 px | Sí | 60 fps | Scroll actualiza `--p` e ilumina palabras; `reduce` elimina `.kt--on` y muestra opacidad 1 desde el inicio. |
| `course-flip` | 0 / 0 | 0 px | Sí | 60 fps | Clic/teclado alterna `data-volteada` y actualiza `inert` / `aria-hidden` del reverso; `reduce` cambia cara sin rotación 3D. |
| `before-after` | 0 / 0 | 0 px | Sí | 60 fps | Range y teclado actualizan `--ba-pos` (`52%` → `75%`); en móvil el scroll vertical sigue libre; `reduce` muestra dos imágenes apiladas. |
| `line-draw` | 0 / 0 | 0 px | Sí | 60 fps | Scroll dibuja `--ld-p` y enciende nodos (4/4 en pasos y 5/5 en mapa); `reduce` mantiene línea completa (`--ld-p: 1`). |
| `parallax-depth` | 0 / 0 | 0 px | Sí | 60 fps | Parallax GPU suave + inclinación 3D solo en puntero fino; `reduce` apaga todos los transforms. |
| `microinteracciones` | 0 / 0 | 0 px | Sí | 60 fps | `LightSweep`, `PopIn`, `Overshoot` y `MaskReveal` se revelan al entrar en viewport y quedan estáticos en `reduce`. |

**Ajustes detectados durante la inspección visual de capturas y corregidos:**
- En `CourseFlipCard` y `KineticText`, el acento itálico usaba `--tema-acento` sobre temas claros (`floral`), lo que daba bajo contraste; se restringió `--tema-acento` (oro) a `[data-tema="oscuro"]` y `[data-tema="verde"]`, usando `--tema-texto` en temas claros (AA garantizado).
- En `PopIn`, los chips se estiraban verticalmente dentro de tarjetas grid; se añadió `align-items: center; align-content: start` para mantener proporción compacta.
- En `LiquidEditions`, se corrigió `aria-selected` (booleano en vez de `String()`) y `aria-controls` para coincidir con el `id` del panel.

---

## 4. Guía rápida de props y ejemplos de uso para A5 (ES / EN)

Todos los componentes son autocontenidos respecto a `src/styles/tokens.css` (no dependen de `_lab.css`), respetan `base: '/casharpitas-web'` vía `withBase()` y aceptan `lang="es" | "en"` más sobreescritura opcional de textos desde `src/i18n/`.

### `ExplodedView.astro` (Inicio · bloque Café)
- **Props:** `edicion?: 'old-times' | 'floral' | 'funky' | 'mieles-negras' | 'robusta'`, `nombre?`, `variedad?`, `notas?`, `titulo?`, `lang?: 'es' | 'en'`, `textos?: Partial<ExplodedTextos>`, `imagenes?: Partial<ExplodedImagenes>`.
```astro
<ExplodedView
  edicion="old-times"
  nombre={cafe.data.edition}
  variedad={cafe.data.variety}
  notas={cafe.data.notes.join(' · ')}
  lang={locale}
/>
```

### `KineticText.astro` (Inicio · manifiesto)
- **Props:** `frases: string[]` (`*palabra*` → itálica de acento), `firma?`, `as?: 'div' | 'blockquote'`, `tenue?: number`, `tema?: Tema`.
```astro
<section data-tema="oscuro">
  <KineticText
    frases={[
      'We grew up hearing “if you don’t study, you’ll end up farming coffee”.',
      'We studied coffee and went back to the farm.',
      'Coffee was never the problem. *The way we looked at it was.*',
    ]}
    firma="Casharpitas · Moyobamba"
  />
</section>
```

### `ImageAccordion.astro` (Escuela · 5 rutas)
- **Props:** `rutas: Ruta[]`, `abierta?: string`, `lang?: 'es' | 'en'`, `whatsapp?: string`, `hrefCurso?: (slug: string) => string`, `textos?: Partial<AccordionTextos>`.
- `Curso` acepta `slug`, `nombre`, `entidad`, `duracion`, `niveles?`, `modalidad?`, `precio?`, `whatsappMessage?`, `href?`, `demo?`. `Ruta` acepta `tema?`.
```astro
<ImageAccordion
  rutas={rutasLocalized}
  lang={locale}
  hrefCurso={(slug) => getRelativeLocaleUrl(locale, `${locale === 'es' ? 'escuela' : 'school'}/${slug}`)}
/>
```

### `LiquidEditions.astro` (Café · 5 ediciones)
- **Props:** `ediciones: Edicion[]`, `inicial?: EdicionTema`, `lang?: 'es' | 'en'`, `whatsapp?: string`, `etapa2?: boolean`, `actualizarHash?: boolean`, `textos?: Partial<LiquidTextos>`.
- `Edicion` acepta `id`, `nombre`, `variedad`, `notas[]`, `precio`, `extra?`, `origen?`, `imagen?`, `imagenAlt?`, `whatsappMessage?`, `hrefFicha?`.
- **Evento:** emite `edicion:cambio` (`detail: { id, tema }`). En la página solo hace falta asignar `banda.dataset.tema = e.detail.id`.
```astro
<LiquidEditions ediciones={ediciones} inicial="old-times" lang={locale} />
```

### `CourseFlipCard.astro` (Escuela · tarjeta de curso)
- **Props:** `nombre` (admite `*acento*`), `entidad`, `duracion`, `highlights: string[]`, `niveles?`, `modalidad?`, `precio?`, `hrefConsultar?`, `hrefFicha?`, `whatsapp?`, `whatsappMessage?`, `tema?: TemaTarjeta` (defecto `'oscuro'`), `lang?: 'es' | 'en'`, `textos?`.
```astro
<CourseFlipCard
  nombre="Barista *Skills*"
  entidad={curso.data.certifier}
  niveles={curso.data.levels}
  duracion={curso.data.duration ?? 'Consultar'}
  highlights={curso.data.highlights}
  whatsappMessage={curso.data.whatsappMessage}
  hrefFicha={getRelativeLocaleUrl(locale, `escuela/${curso.data.slug}`)}
  tema="oscuro"
  lang={locale}
/>
```

### `BeforeAfter.astro` (Laboratorio · hero)
- **Props:** `antes: { img, alt, etiqueta, pie? }`, `despues: { img, alt, etiqueta, pie? }`, `inicial?: number`, `proporcion?: string`, `ariaLabel?`, `lang?: 'es' | 'en'`.
```astro
<BeforeAfter
  antes={{ img: fotoVerde, alt: '...', etiqueta: '01 · Café verde' }}
  despues={{ img: fotoCata, alt: '...', etiqueta: '02 · Mesa de cata' }}
  inicial={50}
  lang={locale}
/>
```

### `LineDraw.astro` (Laboratorio · método / Nosotros · hitos y mapa)
- **Props:** `pasos: { titulo, descripcion?, etiqueta? }[]`, `variante?: 'pasos' | 'timeline' | 'mapa'`, `cierre?`, `etiquetaMapa?`, `tema?`, `ariaLabel?`.
```astro
<LineDraw variante="pasos" tema="oscuro" pasos={metodo} cierre="Menos pérdidas. Más criterio. Más valor." />
<LineDraw variante="mapa" tema="papel" pasos={hitos} etiquetaMapa="Moyobamba · San Martín" />
```

### Microinteracciones y `ParallaxDepth.astro`
- **`ParallaxDepth`:** `<ParallaxDepth img={foto} alt="..." pie="San Martín" intensidad="sutil" inclinacion3d={true} aSangre={false} />`
- **`LightSweep`:** `<LightSweep intensidad="media" alEntrar={true}><img ... /></LightSweep>`
- **`PopIn`:** `<PopIn tema="floral" items={cafe.data.notes} />` (o con `<slot />` personalizado)
- **`Overshoot`:** `<Overshoot href={waUrl} variante="whatsapp" externo>Pedir por WhatsApp</Overshoot>` (o `variante="envolver"` alrededor de un CTA propio)
- **`MaskReveal`:** `<MaskReveal forma="circulo" radio="lg"><img ... /></MaskReveal>` (`forma="circulo" | "cortina"`)

---

## 5. Decisiones tomadas y por qué
- **0 dependencias externas (sin GSAP/Lenis ni islas React):** todos los efectos corren en JS vanilla ligero + CSS tokens compartidos desde `lib/motion.ts` (un solo listener `scroll`, un `rAF`, un `IntersectionObserver` compartido), manteniendo 60 fps incluso con CPU ×4 y protegiendo el presupuesto ≤ 2,5 MB en Inicio.
- **Sin componentes de 21st.dev:** no hizo falta copiar librerías externas; cada pieza se diseñó a medida sobre `src/styles/tokens.css` y los wireframes de A2.
- **Liquid transition en doble ola (`--tema-acento` → `--tema-fondo`):** cumple `docs/diseno/sistema.md` §5 (el color fuerte de etiqueta se vierte primero como café) y termina en `--tema-fondo` para preservar contraste AA con `--tema-texto`.
- **Contraste AA estricto en temas claros y oscuros:** `CourseFlipCard` y `KineticText` distinguen temas oscuros (`oscuro`/`verde`, acento oro) de claros (`floral`, `old-times`, `papel`, etc., acento en `--tema-texto`).

---

## 6. Pendientes y `TODO:`
- `TODO:` **Grano tostado y grano oro** en `ExplodedView.astro` siguen usando ilustraciones SVG provisionales (aprobadas por el Líder para la demo; cambiar por recortes WebP fotográficos antes de `casharpitas.com`).
- `TODO:` **Par fotográfico café verde ↔ café tostado** para `BeforeAfter`: actualmente la demo usa dos fotos reales del laboratorio (`lab-verde.webp` análisis físico de verde y `lab-cata.webp` mesa de cata); A5 puede pasar cualquier par real por props en cuanto lleguen tomas de grano tostado.

---

## 7. Qué necesito de quién
- **A5:** excluir `/lab/` del sitemap en `astro.config.mjs` (ya confirmado por el Líder), activar `@import '../styles/tokens.css';` en `src/layouts/global.css` cuando integre páginas, y consumir los componentes de `src/components/motion/` en `/es/` y `/en/`.
- **A6:** auditar los 9 laboratorios en `/lab/` y las páginas integradas por A5 en Fase 4.
