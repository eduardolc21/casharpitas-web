# Tablero

| Tarea | Agente | Estado | Bloqueo |
|---|---|---|---|
| `.gitignore` (originales fuera del repo) | A0 | Hecho | — |
| Copiar activos a `assets/originales/` | A0 | Hecho (137 archivos, 262 MB, copia verificada) | — |
| Inventario `docs/inventario-activos.md` | A0 | Hecho | — |
| Referencias del cliente `docs/referencias-cliente.md` | A0 | Hecho (28 capturas en `assets/referencias/`, 4 enlaces) | — |
| Tabla de productos del brief (5 ediciones) | A0 | Hecho (confirmado por Eduardo) | — |
| Mapa de mensajes | A1 `estratega` | Entregado v3.1 con datos DEMO, fusionado en main; A1 en pausa hasta la fase 2 | — |
| Esquemas con `demo`/`demoFields` (propuesta de A1) | A5 `frontend` | Entregado y fusionado en main (astro check 0 errores); A5 en pausa | — |
| Palabras clave ES/EN | A1 `estratega` | Entregado (fase 1 de A1 completa; A1 en pausa hasta la fase 2) | — |
| Benchmark + mapa del sitio + recorridos + wireframes | A2 `arquitecto` | Entregado y fusionado en main; A2 en pausa | — |
| Moodboard + 2 direcciones visuales | A3 `arte` | Entregado y fusionado en main (recomienda A con foto a sangre de B); A3 en pausa | Elección de Eduardo en la Puerta 1 |
| Infraestructura Astro + GitHub Pages ("en construcción") | A5 `frontend` | Entregado y fusionado en main (build local OK, revisado por A0) | Activar Pages + push: espera OK de Eduardo |
| Puerta 1 (`docs/entregas/puerta-1.md`) | A0 | Aprobada (A+B; decisiones en decisiones.md) | — |
| Publicar vista previa en GitHub Pages | A0 | Pages activado, push hecho | — |
| Tokens de diseño (`src/styles/tokens.css`) + fuentes woff2 | A3 `arte` | Tokens y fuentes fusionados en main (rutas de fuentes verificadas con la base) | — |
| `docs/diseno/sistema.md` + logos SVG | A3 `arte` | Entregado y fusionado en main (`docs/entregas/2026-12-06-A3-tokens.md`); A3 en pausa | — |
| Revisión de textos ES contra wireframes (`docs/ux/revision-textos.md`) | A2 `arquitecto` | Entregado y fusionado en main; A2 en pausa | — |
| Textos ES en `src/content/` + `src/i18n/` + ajustes A2 (`tagline`, `formUsted`, `coverAlt` TODO) | A1 `estratega` | Entregado y fusionado en main | — |
| Campos route/highlights/next (cursos) y whatsappMessage (cafés) en el esquema | A5 `frontend` | Fusionado en main | — |
| **Fase 3 (entrega 1):** activos optimizados, esquema `tagline`, sitemap sin `/lab/`, componentes comunes e **Inicio** (ES/EN) | A5 `frontend-agy` | Aprobado por QA Ronda 1 (0 críticos) y fusionado en main; 5 medios + `generateId` pasan a Entrega 2 | — |
| **Fase 3 (entrega 2):** resto de páginas ES/EN (Escuela + 10 fichas, Laboratorio, Café + 5 fichas, Nosotros, Contacto, Gracias, Privacidad, 404) + integración motion A4 + `generateId` + JSON-LD A1 + fixes QA #3–#7 | A5 `frontend-agy` | Aprobado por QA Ronda 2 (0 críticos) y fusionado en main (`docs/entregas/2026-12-06-a5-paginas-completo.md`); A5 en pausa | — |
| **Fase 3:** alinear `/lab/` con `tokens.css`, probar en navegador (60 fps), flip y microinteracciones | A4 `motion-agy` | Aprobado por QA (0 críticos tras `b8b56ff`) y fusionado en main; A4 en pausa | — |
| **Fase 3:** completar §3 de `revision-textos.md` (`fotoAlt`/`a11y`) + inglés (`/en/`) + SEO / JSON-LD / `plan-google.md` | A1 `estratega-agy` | Aprobado por QA Ronda 1 (0 hallazgos) y fusionado en main; A1 en pausa | — |
| **Fase 3:** revisión QA Ronda 1 + re-verificación A4 + Ronda 2 sitio completo 47 URLs (`docs/qa/informe-2026-12-06-fase3-ronda2.md`) | A6 `qa-agy` | Cerrada — **APROBADO PARA PUERTA 2** (0 críticos; 1 alto, 2 medios, 3 bajos pasan a Fase 4); A6 en pausa | — |
| **Puerta 2:** publicación en GitHub Pages y entrega de vista previa (`docs/entregas/puerta-2.md`) | A0 | Publicado en `main` → GitHub Pages; espera feedback de Eduardo para Fase 4 | Revisión de Eduardo |

## Datos que faltan del cliente
- TODO: validar con los instructores el temario «Qué aprendes» de los 10 cursos (redactado desde los programas públicos SCA/CQI)
- TODO: razón social y RUC (pie y Privacidad)
- TODO: años de los hitos para la línea de tiempo de Nosotros

Simulado para la demo (`docs/datos-demo.md`, marcador DEMO): duraciones de los 4 programas del PDF, envíos, servicios B2B, quién tuesta, tono B2B, horario. Resuelto con fuentes: "Café del Huerto" = escuela de Casharpitas; CAPISAM se cita como en el PDF.
Resuelto el 6 dic: contactos (valen para todo), cursos (ambas listas), Robusta, Mieles Negras = Pache, imágenes IA aprobadas para la demo.
- TODO: confirmar la dirección (candidata: Prol. Manuel del Águila S/N, Barrio Calvario, Moyobamba, de la web actual)
- Bolsas: se usan las de `Catálogo/` (extraídas en `assets/extraidos/bolsas-catalogo/`). TODO: grano tostado y grano oro reales para el exploded view
- TODO: retratos del equipo y apellidos de Jens y Tito (A1 encontró "Keys Valdez, Catador / Gerente Comercial" en la web actual)
- TODO: permisos de uso de imagen (hay menores en Eventos)
- TODO: logo Perro Bravo en vector
- TODO: instalar ffmpeg para los videos (fase 3)
- TODO: Node local 22.22.1 < 22.23.4 que pide Astro 7 (se compila con `npx -p node@24`; el CI usa Node 24)
- TODO: testimonios reales con permiso (si no hay, esa sección no se muestra)

## Cierre de fases
**Fase 0 (2026-12-06):** cerrada: activos copiados y verificados, inventario, referencias, brief y decisiones al día.
Sigue la fase 1: A1, A2, A3 y A5 en paralelo (4 activos), cada uno en su worktree.
Activos: estratega, arquitecto, arte, frontend. A4 y A6 en pausa.
Espera respuesta de Eduardo: contactos, cursos, Robusta/Hefesto, imágenes IA, permisos (lista arriba).
Próxima parada: Puerta 1.

**Fase 1 (2026-12-06):** cerrada: mensajes y SEO (A1), UX y wireframes (A2), 2 direcciones visuales (A3) e infraestructura (A5), todo fusionado en main.
Sigue la Puerta 1: `docs/entregas/puerta-1.md`, con 10 decisiones para Eduardo.
Activos: ninguno (los 4 en pausa). A4 y A6 aún sin arrancar.
Espera respuesta de Eduardo: dirección visual, exploded view, rutas de cursos, CTA de Laboratorio, carrito, libro de reclamaciones, H1, efectos/stack y OK para publicar.
Nada de la fase 2 empieza sin esa respuesta.

**Puerta 1 (2026-12-06):** aprobada: dirección A+B, exploded view en el bloque Café, 5 rutas de cursos, WhatsApp en Laboratorio; vista previa publicada.
Sigue la fase 2: A3 cierra tokens; en paralelo, A1 escribe los textos ES y A4 prototipa efectos en /lab/.
Activos: arte, estratega, motion. A2 de consulta; A5 espera los tokens.
Espera de Eduardo (no bloquea): libro de reclamaciones, H1 alternativo, retratos, fotos de grano, ffmpeg.

**Fase 2 (2026-12-06):** cerrada al 100%: tokens, fuentes, `sistema.md` y logos SVG (A3), revisión de textos (A2), textos ES y ajustes (A1) y esquemas (A5) en main (build verificado).
Sigue la fase 3 con equipo Antigravity (`-agy`): A5 construye componentes comunes e Inicio primero; A4 alinea `/lab/` a `tokens.css`, prueba 60 fps y suma flip/microinteracciones; A1 completa §3 (`fotoAlt`/`a11y`), inglés (`/en/`) y SEO.
Activos: `frontend-agy`, `motion-agy`, `estratega-agy`. `qa-agy` entra en cuanto A5 entregue Inicio (máx. 4 en paralelo). A2 y A3 en pausa.
Espera de Eduardo (no bloquea): fotos de grano, retratos, ffmpeg.
Próxima parada: Puerta 2 (`https://eduardolc21.github.io/casharpitas-web/`).

**Fase 3 (2026-12-07):** cerrada al 100% y aprobada por QA Ronda 2 (0 críticos): las 47 URLs ES/EN, los 12 componentes motion de A4, el inglés/SEO/JSON-LD de A1 y todos los fixes de Ronda 1 están fusionados en `main` y publicados en GitHub Pages (`https://eduardolc21.github.io/casharpitas-web/`).
Sigue la **Puerta 2** (`docs/entregas/puerta-2.md`) y luego la **Fase 4** (pulido de `R2-1..R2-6` + cambios que pida Eduardo + auditoría Lighthouse).
Activos: ninguno (los 4 agentes `-agy` en pausa).
Espera respuesta de Eduardo: revisión de la vista previa (inicio, escuela, laboratorio, café, móvil, inglés) y lista de `TODO:` del cliente.
Próxima parada: aprobación de Puerta 2 y arranque de Fase 4.

**2026-12-07:** A4 agrega una salvaguarda en LiquidEditions (si el navegador no entrega frames, la ficha se muestra al terminar el vertido). Fusionado en main tras build OK. Pendiente para QA en Fase 4: ver el vertido y el kinetic con render real y medir 60 fps con CPU ×4.
