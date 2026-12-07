# Mapa del sitio — Casharpitas (etapa 1)

> A2 (Arquitecto UX), 2026-12-06. Basado en `docs/brief.md` (§4 y respuestas de Eduardo), `docs/contenido/mapa-de-mensajes.md` (A1), `docs/referencias-cliente.md` y `docs/ux/benchmark.md`.
> Las rutas son relativas a la raíz del sitio. En la vista previa de GitHub Pages llevan delante `/casharpitas-web/` (A5 lo resuelve con `base` en `astro.config.mjs`); en Hostinger, la raíz es `casharpitas.com/`.

## 1. Principios

1. **Tres puertas, tres secciones.** Cada público tiene una sección y una acción: Escuela → inscribirse; Laboratorio → hablar de su lote; Café → pedir una edición. Nosotros y Contacto sostienen a las tres.
2. **Pocas páginas, bien hechas.** Fichas propias solo donde hay una decisión que tomar (cada curso, cada edición). Los 6 servicios de Laboratorio van en una sola página con anclas: el B2B quiere ver todo junto y hablar.
3. **WhatsApp con mensaje prellenado como acción principal** de cursos, servicios y café (986 429 960, aprobado para todo el sitio). Formulario como segunda vía.
4. **Bilingüe espejo.** Cada página ES tiene su página EN. El selector lleva a la equivalente, nunca a la home.
5. **Rutas legibles en el idioma de la página**; los nombres propios (cursos, ediciones) no se traducen.
6. **Etapa 2 prevista sin construirla:** el espacio de rutas `/es/tienda/` y `/en/shop/` queda reservado para A7.

## 2. Árbol completo ES / EN

| # | Página | Ruta ES | Ruta EN | Plantilla | Wireframe |
|---|---|---|---|---|---|
| 1 | Inicio | `/es/` | `/en/` | Inicio | `wireframes/inicio.md` (+ `inicio.html`) |
| 2 | Escuela | `/es/escuela/` | `/en/school/` | Sección | `wireframes/escuela.md` |
| 2.x | Ficha de curso (×10) | `/es/escuela/<curso>/` | `/en/school/<course>/` | Ficha de curso | `wireframes/escuela-curso.md` |
| 3 | Laboratorio | `/es/laboratorio/` | `/en/lab/` | Sección | `wireframes/laboratorio.md` |
| 4 | Café (Perro Bravo) | `/es/cafe/` | `/en/coffee/` | Sección | `wireframes/cafe.md` |
| 4.x | Ficha de edición (×5) | `/es/cafe/<edicion>/` | `/en/coffee/<edition>/` | Ficha de edición | `wireframes/cafe-edicion.md` |
| 5 | Nosotros | `/es/nosotros/` | `/en/about/` | Sección | `wireframes/nosotros.md` |
| 6 | Contacto | `/es/contacto/` | `/en/contact/` | Contacto | `wireframes/contacto.md` |
| 7 | Gracias (tras enviar formulario) | `/es/contacto/gracias/` | `/en/contact/thanks/` | Simple | `wireframes/sistema.md` |
| 8 | Privacidad (datos del formulario) | `/es/privacidad/` | `/en/privacy/` | Legal | `wireframes/sistema.md` |
| 9 | 404 | `/404.html` (bilingüe) | — | Simple | `wireframes/sistema.md` |
| 0 | Raíz | `/` → redirige a `/es/` | — | Redirección | — |

**Total etapa 1:** 8 páginas (Inicio, 4 secciones, Contacto, Gracias, Privacidad) × 2 idiomas + 10 fichas de curso × 2 + 5 fichas de edición × 2 + 404 = **47 URLs**.

### 2.1 Fichas de curso (10) — oferta confirmada por Eduardo (6 dic) y mapa de mensajes v2 de A1

10 cursos no caben bien en una lista plana ni en un acordeón de 10 paneles. A2 los agrupa en **5 rutas de aprendizaje** (propuesta; A1 confirma los nombres de grupo). Las rutas ordenan la página Escuela y son los 5 paneles del *image accordion*.

| Ruta | Curso | Slug (igual en ES y EN) | Entidad | Niveles | Duración | Modalidad |
|---|---|---|---|---|---|---|
| **Empieza aquí** | Introduction to Coffee | `introduction-to-coffee` | SCA | Inicial | 1 día (DEMO) | Presencial (DEMO) |
| **Barra** | Barista Skills | `barista-skills` | SCA | Foundation · Intermediate · Professional | 3 días | Presencial |
| | Brewing | `brewing` | SCA | Foundation · Intermediate | 2 días | Presencial |
| **Cata** | Coffee Cupping | `coffee-cupping` | SCA | Foundation · Intermediate · Professional | 2–3 días | Presencial |
| | Sensory Professional | `sensory-professional` | SCA | Intermedio / Profesional (DEMO) | 3 días (DEMO) | Presencial (DEMO) |
| | CVA for Cuppers | `cva-for-cuppers` | SCA | Intermedio (DEMO) | 2 días (DEMO) | Presencial (DEMO) |
| | Q Arabica Grader | `q-arabica-grader` | **CQI** | Profesional, requiere experiencia en cata (DEMO) | 6 días (DEMO) | Presencial, Moyobamba (DEMO) |
| **Tueste y café verde** | Roasting | `roasting` | SCA | Foundation · Intermediate | 3 días | Presencial |
| | Green Coffee | `green-coffee` | SCA | Foundation · Intermediate | 3 días | Presencial |
| **A tu medida** | Cursos personalizados | ES `a-medida` / EN `custom` | Casharpitas | Según necesidad | Variable | Presencial |

- Los **niveles no generan fichas nuevas**: van como opciones dentro de la ficha del curso (y en el mensaje de WhatsApp: "Quiero inscribirme en Barista Skills, nivel ___").
- Por qué rutas: el alumno piensa en "quiero trabajar en barra" o "quiero catar", no en códigos de módulo. Cada ruta responde "¿por dónde empiezo?" y muestra qué sigue (benchmark: SCA y Bettr).
- Precio y fechas: "Consultar" en todos. Inscripción: cupos limitados; la vacante se separa con un adelanto (DEMO, sin montos).
- (DEMO) = dato simulado de `docs/datos-demo.md` §1, aprobado para la vista previa. En el contenido lleva `demo: true` (A1/A5) para reemplazarlo antes de publicar.
- La escuela de catación y barismo se llama **Café del Huerto** (PDF de marca, `datos-demo.md` §0). Propuesta: la página sigue siendo "Escuela" en el menú y en la URL (es lo que busca el usuario) y el H1 o el sello dicen "Escuela Café del Huerto". A1 decide el texto.

### 2.2 Fichas de edición (5)

| Edición | Slug (ES y EN) | Precio | Color de banda |
|---|---|---|---|
| Old Times | `old-times` | S/ 25.00 | `#B34B28` |
| Floral | `floral` | S/ 50.00 | `#A8CDE4` |
| Funky | `funky` | S/ 40.00 | `#23644D` |
| Mieles Negras | `mieles-negras` | S/ 40.00 | `#642D4D` |
| Robusta | `robusta` | S/ 35.00 | `#2E2621` |

Los slugs de edición no se traducen: "Mieles Negras" es nombre propio también en `/en/`.

### 2.3 Anclas de Laboratorio (sin página propia)

Criterio de A1 (mapa de mensajes v3): los **6 servicios** de la web actual son **"qué hacemos"** (bloque informativo, sin ancla propia) y las **4 fichas DEMO** son **"qué puedes pedir hoy"** (cada una con ancla, muestra, plazo y "Consultar"). Se suman café verde y visitas.

| Bloque | Ancla ES | Ancla EN |
|---|---|---|
| Qué hacemos (6 servicios) | `#que-hacemos` | `#what-we-do` |
| Ficha: Análisis de lote | `#analisis-de-lote` | `#lot-analysis` |
| Ficha: Perfilamiento de tueste | `#perfilamiento-de-tueste` | `#roast-profiling` |
| Ficha: Asesoría en postcosecha | `#postcosecha` | `#post-harvest` |
| Ficha: Capacitación de equipos | `#capacitacion` | `#training` |
| Envía tu muestra | `#muestras` | `#samples` |
| Café verde por consulta (tostadores e importadores, DEMO) | `#cafe-verde` | `#green-coffee` |
| Visitas al laboratorio y a Casharpitas Farm (DEMO) | `#visitas` | `#visits` |
| Formulario B2B | `#hablemos` | `#lets-talk` |

Alcance (DEMO): asesorías y capacitaciones en todo el Perú con coordinación previa; muestras desde cualquier lugar del país.

Por qué anclas y no fichas: el B2B no compra un servicio suelto; describe su caso y pide una propuesta. Una página con todo + un formulario al final es un clic menos y menos páginas que mantener en dos idiomas. Si en la etapa 2 un servicio necesita SEO propio, se le crea ficha sin romper las anclas.

### 2.4 Rutas reservadas para la etapa 2 (no se construyen ahora)

| Ruta | Uso futuro | Dueño |
|---|---|---|
| `/es/tienda/carrito/` · `/en/shop/cart/` | Carrito | A7 |
| `/es/tienda/pago/` · `/en/shop/checkout/` | Pago (pasarela peruana) | A7 |
| `/es/tienda/pedido/<id>/` · `/en/shop/order/<id>/` | Confirmación | A7 |

El catálogo **no se muda**: las ediciones siguen en `/es/cafe/<edicion>/` y en la etapa 2 solo cambia el botón ("Pedir por WhatsApp" → "Agregar al carrito"). Así no se rompen enlaces ni SEO.

### 2.5 Tabla de equivalencias para el selector de idioma

A5 la genera desde los datos (no a mano): cada página declara su `alternate`. Reglas:
- Secciones: `escuela↔school`, `laboratorio↔lab`, `cafe↔coffee`, `nosotros↔about`, `contacto↔contact`, `privacidad↔privacy`, `gracias↔thanks`, `tienda↔shop`.
- Fichas: mismo slug en los dos idiomas (salvo `a-medida↔custom`).
- Anclas de Laboratorio: se conservan con la tabla 2.3.
- Si una página no tuviera traducción (no debería pasar), el selector lleva a la sección padre en el otro idioma, nunca a la home, y lo avisa con una línea.
- Cada página lleva `<link rel="alternate" hreflang="es|en|x-default">` (A1/A5).

## 3. Menú principal (cabecera)

**Escritorio (≥ 1024 px):**

```
[Logo Casharpitas]   Escuela   Laboratorio   Café   Nosotros   Contacto      ES | EN   [ WhatsApp ]
```

- Orden = orden de las puertas en Inicio (aprender, organización, café) + institucional.
- "Café" lleva debajo, en pequeño, "Perro Bravo" (A3 decide si como texto o logo), para unir la marca de café con Casharpitas.
- Sin menús desplegables en la etapa 1: cada sección cabe en una página y los desplegables esconden opciones en móvil. Las fichas se alcanzan desde su sección.
- Página activa marcada (subrayado + `aria-current="page"`).
- Selector **ES | EN** como dos enlaces visibles (no un desplegable), con `lang` y `hreflang`.
- Botón **WhatsApp** con mensaje prellenado **según la página** (ver `recorridos.md` §5).
- Cabecera fija al hacer scroll hacia arriba, se oculta al bajar (no tapa contenido). Altura máx. 72 px escritorio, 56 px móvil.
- Sin enlace "Inicio": el logo lleva a `/es/` o `/en/`.

**Tablet (768–1023 px):** logo + Escuela · Laboratorio · Café + botón "Menú" (con Nosotros y Contacto dentro) + ES|EN + ícono WhatsApp.

## 4. Menú móvil (< 768 px)

**Cabecera:** `[Logo]  ·······  ES|EN  [☰ Menú]` (56 px). El selector de idioma queda **fuera** del menú, siempre visible.

**Menú abierto** (panel a pantalla completa, sin animación necesaria para entenderlo; se cierra con ✕, Esc o al tocar un enlace):

```
Quiero aprender      → Escuela
Soy organización     → Laboratorio
Quiero café          → Café · Perro Bravo
─────────────
Nosotros
Contacto
─────────────
[ Escríbenos por WhatsApp ]   (botón ancho)
infoperrobravo@gmail.com · @perrobravofarm
```

- Los tres primeros repiten el lenguaje de las puertas (el usuario reconoce lo que vio en Inicio). Debajo de cada uno, el nombre de la sección en pequeño.
- Objetivos táctiles ≥ 48 px. El foco queda atrapado dentro del panel mientras está abierto; al cerrar vuelve al botón.

**Barra de acción fija (solo móvil, solo en fichas y en Laboratorio):** franja inferior de 64 px con el CTA de la página ("Inscríbete por WhatsApp", "Pedir Floral por WhatsApp", "Hablemos de tu lote"). Aparece después del primer bloque de la ficha y no tapa el pie (se oculta al llegar a él). No es un popup: no se abre sola ni bloquea nada.

## 5. Pie de página

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ BANDA CTA (cambia por página; ver wireframes)                               │
│ p. ej. en Inicio: "¿Tienes un lote? Catamos tu café…" [Hablemos de tu lote] │
├─────────────────────────────────────────────────────────────────────────────┤
│ [Logo claro]                 ESCUELA            LABORATORIO      CAFÉ       │
│ Escuela y laboratorio        Cursos SCA         Servicios        Perro Bravo│
│ de café de San Martín.       Q Grader (CQI)     Análisis de lote           Old Times  │
│ Poco floro, más acción,      Cursos a medida    Hablemos de      Floral     │
│ más café.                    Ver todos          tu lote          Funky      │
│                                                                  Mieles N.  │
│                                                                  Robusta    │
├─────────────────────────────────────────────────────────────────────────────┤
│ CONTACTO                         CASHARPITAS          IDIOMA                │
│ WhatsApp 986 429 960 (enlace)    Nosotros             ES | EN               │
│ infoperrobravo@gmail.com         Contacto                                   │
│ Prol. Manuel del Águila S/N,     Privacidad                                 │
│ Barrio Calvario, Moyobamba,                                                 │
│ San Martín (TODO: confirmar)                                                │
│ Instagram @perrobravofarm                                                   │
├─────────────────────────────────────────────────────────────────────────────┤
│ © {año automático} Casharpitas · TODO: razón social y RUC                   │
│ Perro Bravo es la marca de café de Casharpitas.                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

- **Banda CTA antes del pie** en todas las páginas (idea de G&G y de `inicio-image12` del cliente), con mensaje según la página: Inicio y Laboratorio → B2B; Escuela y fichas de curso → inscripción; Café → pedido; Nosotros → "Visítanos / escríbenos".
- Móvil: columnas apiladas en acordeón **no**: se muestran abiertas en una sola columna (son pocas y así no se esconde nada). Contacto va primero en móvil.
- Redes: solo Instagram @perrobravofarm (confirmado). `TODO:` Facebook, TikTok, YouTube si existen.
- "Libro de reclamaciones" (obligatorio en Perú para quien vende a consumidores): `TODO:` Eduardo confirma si se incluye en la etapa 1 (lo necesitará la etapa 2 con pagos). Espacio reservado en la fila legal.

## 6. Plantillas (para A5)

| Plantilla | Usada en | Partes fijas |
|---|---|---|
| Base | todas | cabecera, banda CTA, pie, saltar al contenido, selector de idioma |
| Inicio | `/es/`, `/en/` | hero con puertas |
| Sección | Escuela, Laboratorio, Café, Nosotros | hero de sección con H1 + CTA principal arriba |
| Ficha de curso | 10 cursos | migas de pan, bloque de datos clave, barra de acción móvil |
| Ficha de edición | 5 ediciones | migas de pan, bolsa + ficha técnica, barra de acción móvil, ranura "Agregar al carrito" (etapa 2) |
| Contacto | Contacto | formulario con tipo de consulta precargable por URL |
| Simple | Gracias, 404, Privacidad | — |

## 7. Datos que A5 necesita estructurados (para no rehacer en la etapa 2)

- **Curso:** `slug, nombre, ruta, emisor (SCA|CQI|Casharpitas), niveles[], duración, modalidad, para_quien, aprendes[], requisitos, siguiente[], precio: "consultar", fechas: "consultar", whatsapp_mensaje{es,en}, imagen`.
- **Edición:** `slug, nombre, variedad, proceso, notas[], cuerpo, posgusto, precio (número, PEN), peso_g: 250, molienda[] (TODO), color_banda, color_ficha, imagen_bolsa, whatsapp_mensaje{es,en}, sku (etapa 2), stock (etapa 2), disponible (bool)`.
- **Servicio:** `ancla{es,en}, nombre, para_quien, que_incluye[], muestra, plazo_resultados, entregable, precio: "consultar", demo (bool), imagen`.
- **Envíos (Café):** `presentaciones[], tueste, local{zona, costo}, nacional{medio, plazo, costo}, pago[], demo: true`.
- **FAQ:** `pagina, pregunta, respuesta, demo (bool)` (una lista por página: Escuela, Laboratorio, Café).

A1 es dueño de los textos (`src/content/`); A2 solo fija qué campos necesita cada plantilla.
