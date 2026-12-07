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
| `docs/diseno/sistema.md` + logos SVG | A3 `arte` | En curso | — |
| Textos ES en `src/content/` + `src/i18n/` | A1 `estratega` | Entregado y fusionado en main; A1 en pausa hasta la fase 3 (EN + SEO) | — |
| Campos route/highlights/next (cursos) y whatsappMessage (cafés) en el esquema | A5 `frontend` | Fusionado en main | — |
| **Fase 3:** páginas ES (Inicio, Escuela, Laboratorio, Café, Nosotros, Contacto + fichas) | A5 `frontend` | En curso | Componentes de A4 para los efectos |
| Prototipos de efectos en `src/pages/lab/` con tokens provisionales | A4 `motion` | En curso (fase 2, adelanto) | Tokens de A3 para cerrar |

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

**Fase 2 (2026-12-06):** cerrada en lo que bloquea: tokens y fuentes (A3), textos ES (A1) y esquemas (A5) en main.
Sigue la fase 3: A5 construye las páginas; A4 sigue con los efectos; A3 termina sistema.md y logos.
Activos: frontend, motion, arte, arquitecto (revisión corta). A1 (EN + SEO) y A6 (QA) entran cuando se liberen cupos.
Espera de Eduardo (no bloquea): fotos de grano, retratos, ffmpeg.
