# A4 — Prototipos de los 4 efectos protagonistas en /lab/ (fase 2)

## 1. Qué hice
Prototipé en `src/pages/lab/` los 4 protagonistas aprobados, cada uno como componente aislado en `src/components/motion/`, con tokens provisionales (dirección A), `prefers-reduced-motion`, estado sin JS y versión táctil/móvil. Compila. Probé en Chrome solo el exploded view (1440 y 360 px); los otros 3 están compilados pero **sin probar en el navegador**.
Páginas: `/lab/` · `/lab/exploded-view/` · `/lab/image-accordion/` · `/lab/liquid-transition/` · `/lab/kinetic-typography/`.

## 2. Archivos
- `src/components/motion/lib/motion.ts`: módulo compartido (un listener de scroll, un rAF, reduced-motion).
- `ExplodedView.astro`: bolsa → etiqueta → tostado → oro → cereza y vuelta. Sticky de 240 vh (1,4 pantallas). En móvil, 3 cuadros con fundido y botones táctiles. Sin JS o con reduced-motion, diagrama estático.
- `ImageAccordion.astro`: 5 rutas y 10 cursos. Desde 900 px, acordeón horizontal (hover, clic, foco, ←/→). Debajo de 900 px o sin JS, lista abierta con chips de índice. Inscripción por WhatsApp prellenada.
- `LiquidEditions.astro`: vertido SVG desde la pestaña, tablist accesible, swipe, `#edicion` y evento `edicion:cambio`. Con reduced-motion, fundido de 300 ms; sin JS, fichas apiladas. El hueco del carrito queda reservado y oculto.
- `KineticText.astro`: las palabras se encienden con el scroll, sin pin.
- `img/`: WebP optimizados (bolsas, etiquetas recortadas, bolsa vacía, cereza IMG 16 y 5 fotos de rutas).
- `src/pages/lab/`: índice, 4 páginas, layout noindex, tokens provisionales y datos de prueba.

## 3. Decisiones
- Sin GSAP/Lenis por ahora: JS vanilla, 0 KB de dependencias, sin tocar `package.json`. Si hacen falta, se cargan solo en `lib/motion.ts`.
- Las variables usan `var(--token, respaldo)` con los nombres de la dirección A.

## 4. Pendientes y TODO
- TODO: grano tostado y grano oro son ilustraciones SVG provisionales porque faltan fotos.
- Falta probar en el navegador el accordion, la liquid transition y el kinetic. Falta medir 60 fps con CPU ×4.
- Falta el flip, el light sweep y el pop-in fuera de Café (fase 3). Los textos de rutas y manifiesto son provisionales (A1).

## 5. Qué necesito de quién
- **A3:** `tokens.css`, que incluya los tokens de movimiento propuestos y los temas `[data-ed]`.
- **A5:** excluir `/lab/` del sitemap.
- **Líder:** fotos de grano tostado y grano oro, o el visto bueno a las ilustraciones para la demo.

## Anexo (7 dic) — prueba en navegador
- **Image accordion** (1920 px): arranca con «Empieza aquí» abierto. El clic abre la ruta y deja los paneles cerrados `inert`. ←/→ mueve el foco y abre la ruta siguiente. Hay 10 tarjetas y los enlaces de WhatsApp están bien formados. OK.
- **Liquid transition:** la pestaña, `aria-selected`, el hash, la ficha y el fondo cambian bien. Al probar, el navegador de pruebas no entregaba frames (rAF detenido), así que agregué una **salvaguarda**: la ficha nueva se muestra igual al acabar el tiempo del vertido, aunque no haya frames. Verificado.
- **Pendiente:** ver el vertido y el kinetic con el renderer activo y medir 60 fps con CPU ×4. Queda para A6 (QA), en un navegador que dibuje.
