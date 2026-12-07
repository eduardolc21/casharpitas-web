# Plan de trabajo — quién empieza, quién va en paralelo y quién espera

## El equipo

| ID | Agente | Archivo de prompt | Carpetas que le pertenecen |
|---|---|---|---|
| A0 | Líder / director de proyecto | `equipo/00-lider.md` | `docs/brief.md`, `docs/tablero.md`, `docs/decisiones.md`, `assets/` |
| A1 | Estratega de marca, contenido y SEO | `equipo/01-estratega-contenido-seo.md` | `src/content/`, `src/i18n/`, `docs/contenido/`, `docs/seo/` |
| A2 | Arquitecto UX | `equipo/02-arquitecto-ux.md` | `docs/ux/` |
| A3 | Director de arte (tipografía y color) | `equipo/03-director-de-arte.md` | `src/styles/`, `public/fonts/`, `docs/diseno/` |
| A4 | Motion designer (efectos + 21st.dev) | `equipo/04-motion-designer.md` | `src/components/motion/`, `src/pages/lab/` |
| A5 | Desarrollador frontend (Astro) | `equipo/05-frontend.md` | `src/pages/`, `src/layouts/`, `src/components/ui/`, `astro.config.mjs`, `.github/` |
| A6 | QA / revisor | `equipo/06-qa-revisor.md` | `docs/qa/` (no toca código) |
| A7 | E-commerce (**etapa 2**) | `equipo/07-ecommerce-etapa2.md` | `src/pages/tienda/`, `docs/ecommerce/` |

Cada agente escribe **solo en sus carpetas**. Si necesita un cambio en una carpeta ajena, se lo pide a su dueño o al Líder. Así varios pueden trabajar a la vez sin pisarse.

## Secuencia

```
FASE 0  Arranque ─────────────── A0 solo                             (secuencial)
          │
FASE 1  Descubrimiento ───────── A1 ║ A2 ║ A3 ║ A5(infraestructura)  (4 en paralelo)
          │                      A2 espera el "mapa de mensajes" de A1 (lo entrega primero)
          ▼
   ◆ PUERTA 1 — Eduardo aprueba: mapa del sitio + wireframes, mensajes, 1 de 2 direcciones visuales
          │
FASE 2  Sistema de diseño ────── A3 cierra tokens ─┐                   (secuencial: A3 primero)
          │                      A1 escribe textos ES ║ (en paralelo)
          │                                         ▼
FASE 3  Construcción ─────────── A5 páginas ║ A4 efectos ║ A1 inglés + SEO ║ A6 revisa cada entrega
          │                      (4 en paralelo; A2 y A3 quedan de consulta)
          ▼
   ◆ PUERTA 2 — Eduardo y el cliente ven el link de vista previa
          │
FASE 4  Pulido ───────────────── A6 auditoría completa → A5 ║ A4 corrigen → A6 verifica → A0 publica
          │
ETAPA 2 Marketplace ──────────── A7 ║ A5 ║ A6
```

`║` = trabajan al mismo tiempo. `→` = uno espera al anterior.

## Detalle por fase

### Fase 0 — Arranque (solo A0)
1. Copia la carpeta de Casharpitas de Eduardo a `assets/originales/`, sin editar nada.
2. Escribe `docs/inventario-activos.md`: productos (las 5 ediciones), fotos, logos, etiquetas, fuentes y lo que falta.
3. Crea `docs/tablero.md` y lanza la fase 1.

### Fase 1 — Descubrimiento (en paralelo)
| Agente | Empieza | Entrega | Depende de |
|---|---|---|---|
| A1 | Inmediatamente | **Primero** el mapa de mensajes por público (B2C y B2B); luego palabras clave ES/EN | Inventario |
| A2 | Inmediatamente (benchmark), y usa el mapa de mensajes en cuanto llega | Mapa del sitio, recorridos por público, wireframes de baja fidelidad | Mapa de mensajes de A1 |
| A3 | Inmediatamente | Moodboard + **2 direcciones visuales** (tipografía, color, fotografía) | Inventario |
| A5 | Inmediatamente | Proyecto Astro, rutas ES/EN, GitHub Actions → GitHub Pages con página "en construcción" | Nada |

### Puerta 1 — aprobación de Eduardo
A0 junta todo en `docs/entregas/puerta-1.md` y espera la respuesta. Nada de la fase 2 empieza sin aprobación.

### Fase 2 — Sistema de diseño
- **A3 primero:** cierra los tokens de la dirección aprobada (tipografía, escala, color, espaciado, radios, sombras) en `src/styles/tokens.css`.
- **A1 en paralelo:** escribe todos los textos en español en `src/content/`.
- A4 y A5 esperan los tokens. Mientras, A4 puede ir probando efectos en `src/pages/lab/` con tokens provisionales.

### Fase 3 — Construcción (en paralelo, máximo 4 a la vez)
- **A5:** construye las páginas con los wireframes, los tokens y los textos.
- **A4:** construye los efectos como componentes aislados, cada uno con su página de prueba en `/lab/`, y se los entrega a A5 para integrarlos.
- **A1:** versión en inglés, metadatos SEO, datos estructurados.
- **A6:** revisa cada entrega en cuanto llega (no espera al final).

### Puerta 2 — vista previa
A0 manda a Eduardo el link `https://eduardolc21.github.io/casharpitas-web/` con una lista corta de qué revisar.

### Fase 4 — Pulido y publicación
A6 hace la auditoría completa → A5 y A4 corrigen en paralelo → A6 verifica → A0 entrega el link final y la lista de TODO pendientes.

## Cuántos agentes a la vez
Nunca más de **4 activos** al mismo tiempo, para cuidar la cuota de uso. Los que no tienen tarea quedan en pausa, y el Líder los despierta cuando haga falta.

## Git
- Cada agente trabaja en su rama `agente/<id>-<tema>` (o en su worktree de herdr).
- Solo A0 fusiona en `main`. Cada push a `main` publica en GitHub Pages.
- Commits pequeños con mensaje en español: `A4: exploded view del hero`.

## Formato de entrega (cada agente, al terminar una tarea)
Archivo `docs/entregas/AAAA-MM-DD-<id>-<tema>.md` con:
1. Qué hice (3–5 líneas)
2. Archivos creados o cambiados
3. Decisiones tomadas y por qué
4. Pendientes y `TODO:`
5. Qué necesito de quién

Luego avisa al Líder por herdr con una línea y la ruta del archivo.
