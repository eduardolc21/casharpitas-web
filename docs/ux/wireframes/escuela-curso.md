# Wireframe — Ficha de curso (`/es/escuela/<curso>/` · `/en/school/<course>/`)

**Plantilla única para los 10 cursos.** Ejemplo: SCA Barista Skills.
**Objetivo:** dar al alumno todo lo que necesita para decidir y llevarlo a inscribirse en 1 clic.
**Protagonistas:** ninguno (página de decisión). Microinteracciones: Typewriter (ficha técnica), Overshoot (botones).

```
ESCRITORIO                                                     MÓVIL
┌───────────────────────────────────────────────────┐          ┌───────────────────────┐
│ Escuela › Barra › Barista Skills                  │          │ ‹ Escuela · Barra     │
│ ┌──────────────────────────┐ ┌──────────────────┐ │          │ [foto 16:9]           │
│ │ [SCA]                    │ │ DATOS CLAVE      │ │          │ [SCA]                 │
│ │ H1 Barista Skills        │ │ Niveles F · I · P│ │          │ H1 Barista Skills     │
│ │ Una línea: qué logras    │ │ Duración 3 días  │ │          │ una línea             │
│ │                          │ │ Presencial,      │ │          │ ┌───────────────────┐ │
│ │ [foto grande vertical]   │ │ Moyobamba        │ │          │ │ 3 días · Presenc. │ │
│ │                          │ │ Certifica: SCA   │ │          │ │ F · I · P · SCA   │ │
│ │                          │ │ Precio y fechas: │ │          │ │ Precio: consultar │ │
│ │                          │ │ consultar        │ │          │ └───────────────────┘ │
│ │                          │ │[Inscríbete WA]   │ │          │ Para quién es…        │
│ │                          │ │ Prefiero form →  │ │          │ …                     │
│ └──────────────────────────┘ └──────────────────┘ │          ├───────────────────────┤
│ Para quién es │ Qué aprendes │ Requisitos          │          │[Inscríbete por WA] ▮▮│ ← barra fija
└───────────────────────────────────────────────────┘          └───────────────────────┘
```

## 1. Cabecera de ficha + datos clave
- **Objetivo:** responder qué, cuánto dura, dónde, qué certifica y cómo me inscribo, sin hacer scroll.
- **Contenido:** migas de pan (Escuela › ruta › curso) · sello de entidad (SCA / CQI) · H1 = nombre oficial del curso (Q Arabica Grader, nunca "SCA Q Grader") · una línea de resultado (A1) · foto del curso (`CURSOS/`, vertical en escritorio).
  **Caja de datos clave** (lateral fija en escritorio al hacer scroll dentro de la ficha; idea Bettr): niveles · duración · modalidad y lugar · entidad que certifica · "Precio y fechas: consultar" · "Cupos limitados por grupo" (DEMO).
- **Efecto:** Typewriter (m) en la caja de datos clave, una sola vez y corto (≤ 1 s); con reduced-motion aparece completa.
- **CTA:** **Inscríbete por WhatsApp** (mensaje con el curso; si hay niveles, el mensaje deja "nivel: ___") · "Prefiero un formulario" → `/es/contacto/?tipo=curso&curso=<slug>`.
- **Móvil:** foto arriba (16:9), luego sello, H1, caja de datos como tarjeta, y **barra de acción fija** abajo con "Inscríbete por WhatsApp" (aparece al pasar la caja de datos; se oculta al llegar al pie).

## 2. Para quién es · Qué aprendes · Requisitos
- **Objetivo:** que el alumno se reconozca y sepa si puede tomarlo.
- **Contenido:** tres bloques cortos (A1): para quién es (2–3 perfiles) · qué aprendes (4–6 viñetas) · requisitos (p. ej. Q Arabica Grader: experiencia en cata, DEMO; Introduction: ninguno). Si el curso tiene niveles: una fila por nivel (Foundation / Intermediate / Professional) con 1 línea de diferencia entre ellos.
- **Efecto:** ninguno.
- **CTA:** ninguno (el CTA está en la caja y en la barra).
- **Móvil:** los tres bloques seguidos, sin pestañas (las pestañas esconden contenido en móvil).

## 3. Cómo es el curso
- **Objetivo:** mostrar la práctica (objeción "¿solo teoría?").
- **Contenido:** 3–4 fotos del curso o de su ruta (galería simple) + "dónde": Moyobamba, escuela Café del Huerto (dirección `TODO: confirmar`).
- **Efecto:** Mask transition (m) al revelar las fotos.
- **CTA:** ninguno.
- **Móvil:** carrusel con *scroll snap*, sin autoplay.

## 4. Qué sigue después
- **Objetivo:** ruta de aprendizaje y venta cruzada (idea Bettr "What to take next").
- **Contenido:** 2–3 tarjetas de curso de la misma ruta o el siguiente nivel (p. ej. Barista Skills → Brewing; Coffee Cupping → CVA for Cuppers → Q Arabica Grader).
- **Efecto:** Flip (m) igual que en Escuela (solo escritorio).
- **CTA:** "Ver curso" en cada tarjeta.
- **Móvil:** tarjetas apiladas.

## 5. Preguntas frecuentes del curso
- **Contenido:** 3–4 preguntas (comunes de Escuela + específicas si las hay). `<details>` nativo.
- **CTA:** "¿Otra duda? Escríbenos por WhatsApp".

## 6. Banda CTA
"Separa tu cupo en {curso}." · **Inscríbete por WhatsApp** · Prefiero un formulario.

## Datos que necesita cada ficha (A1/A5)
`nombre, slug, ruta, entidad, niveles[], duracion, modalidad, lugar, linea_resultado, para_quien[], aprendes[], requisitos, siguiente[], faq[], foto, galeria[], whatsapp_mensaje{es,en}, demo (bool)`. Precio y fechas: fijos en "Consultar".
