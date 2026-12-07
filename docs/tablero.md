# Tablero

| Tarea | Agente | Estado | Bloqueo |
|---|---|---|---|
| `.gitignore` (originales fuera del repo) | A0 | Hecho | — |
| Copiar activos a `assets/originales/` | A0 | Hecho (137 archivos, 262 MB, copia verificada) | — |
| Inventario `docs/inventario-activos.md` | A0 | Hecho | — |
| Referencias del cliente `docs/referencias-cliente.md` | A0 | Hecho (28 capturas en `assets/referencias/`, 4 enlaces) | — |
| Tabla de productos del brief (5 ediciones) | A0 | Hecho (confirmado por Eduardo) | — |
| Mapa de mensajes | A1 `estratega` | Entregado v2 con respuestas de Eduardo (rama agente/a1-mensajes, d82d22a) | — |
| Palabras clave ES/EN | A1 `estratega` | Entregado (fase 1 de A1 completa; A1 en pausa hasta la fase 2) | — |
| Benchmark + mapa del sitio + recorridos + wireframes | A2 `arquitecto` | En curso (mapa de mensajes ya disponible) | — |
| Moodboard + 2 direcciones visuales | A3 `arte` | En curso (fase 1) | — |
| Infraestructura Astro + GitHub Pages ("en construcción") | A5 `frontend` | Entregado y fusionado en main (build local OK, revisado por A0) | Activar Pages + push: espera OK de Eduardo |
| Puerta 1 (`docs/entregas/puerta-1.md`) | A0 | Pendiente | Entregas de A1, A2, A3, A5 |

## Datos que faltan del cliente
Resuelto el 6 dic: contactos (valen para todo), cursos (ambas listas), Robusta, Mieles Negras = Pache, imágenes IA aprobadas para la demo.
- TODO: confirmar la dirección (candidata: Prol. Manuel del Águila S/N, Barrio Calvario, Moyobamba, de la web actual)
- TODO: duración de Q Grader, Sensory Professional, CVA for Cuppers e Introduction to Coffee
- Bolsas: se usan las de `Catálogo/` (extraídas en `assets/extraidos/bolsas-catalogo/`). TODO: grano tostado y grano oro reales para el exploded view
- TODO: retratos del equipo y apellidos de Jens y Tito (A1 encontró "Keys Valdez, Catador / Gerente Comercial" en la web actual)
- TODO: permisos de uso de imagen (hay menores en Eventos)
- TODO: qué es "Café del Huerto"; aliados que se puedan nombrar (CAPISAM)
- TODO: logo Perro Bravo en vector
- TODO: instalar ffmpeg para los videos (fase 3)
- TODO: Node local 22.22.1 < 22.23.4 que pide Astro 7 (se compila con `npx -p node@24`; el CI usa Node 24)
- TODO: testimonios reales con permiso (si no hay, esa sección no se muestra)
- TODO (de A1): tarifas, alcance, protocolo de muestras, volumen y visitas B2B; envíos (costo, tiempo, molienda, fecha de tueste); quién tuesta Perro Bravo; ¿B2B de "usted" o tuteo?; entidad de Q Grader en la web (CQI)

## Cierre de fases
**Fase 0 (2026-12-06):** cerrada: activos copiados y verificados, inventario, referencias, brief y decisiones al día.
Sigue la fase 1: A1, A2, A3 y A5 en paralelo (4 activos), cada uno en su worktree.
Activos: estratega, arquitecto, arte, frontend. A4 y A6 en pausa.
Espera respuesta de Eduardo: contactos, cursos, Robusta/Hefesto, imágenes IA, permisos (lista arriba).
Próxima parada: Puerta 1.
