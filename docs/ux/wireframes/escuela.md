# Wireframe — Escuela (`/es/escuela/` · `/en/school/`)

**Objetivo de la página:** que el alumno encuentre su curso (o su punto de partida) y se inscriba por WhatsApp.
**Protagonista:** Image accordion (rutas de aprendizaje). Un solo protagonista: la página es de decisión, no de espectáculo.
**Acción:** "Inscríbete por WhatsApp" (principal) · formulario (secundario).

## Cambio respecto a `docs/efectos.md`
El image accordion estaba pensado para **6 cursos**. Con la oferta confirmada son **10** (5 SCA + personalizados + Q Arabica Grader, Sensory Professional, CVA for Cuppers, Introduction to Coffee). Un acordeón de 10 paneles da franjas de ~100 px en 1024 px: ilegibles y sin foto reconocible.
**Solución:** el acordeón tiene **5 paneles = 5 rutas de aprendizaje**; cada panel abierto lista sus cursos (1 a 4) como tarjetas pequeñas con datos clave. Así el efecto sigue explicando algo ("elige tu camino en el café") y escala si se agregan cursos.

| Panel | Foto (de `CURSOS/` y `ESCUELA DE CATACIÓN Y BARISMO/`) | Cursos dentro |
|---|---|---|
| Empieza aquí | clase teórica con proyector | Introduction to Coffee |
| Barra | retrato vertical de barismo (CURSOS IMG 12–15) / latte art | Barista Skills · Brewing |
| Cata | mesa de cata con jóvenes (IMG 13 con mandiles) | Coffee Cupping · Sensory Professional · CVA for Cuppers · Q Arabica Grader |
| Tueste y café verde | análisis de café verde (ESCUELA IMG 06) | Roasting · Green Coffee |
| A tu medida | grupo final de curso | Cursos personalizados · Capacitación para tu equipo |

## Escritorio — esquema

```
┌──────────────────────────────────────────────────────────────────────────┐
│ cabecera                                                                 │
├──────────────────────────────────────────────────────────────────────────┤
│ Escuela Café del Huerto · Moyobamba                       (sobretítulo)  │
│ H1  Certifícate en café sin salir de San Martín.                         │
│ Cursos SCA y CQI, presenciales, en Moyobamba. Precio y fechas: consultar.│
│ [ Inscríbete por WhatsApp ]   Prefiero un formulario →                   │
│ ✓ Instructores autorizados SCA  ✓ Primeras certificaciones SCA en        │
│   Moyobamba  ✓ 8 jóvenes formados hoy trabajan en el sector café         │
├──────────────────────────────────────────────────────────────────────────┤
│ Elige tu ruta                                                            │
│ ┌──┬──┬────────────────────────────────────────────┬──┬──┐              │
│ │E │B │  CATA (abierto)                             │T │A │              │
│ │m │a │  ┌──────────┐┌──────────┐┌──────────┐┌─────┐│u │  │              │
│ │p │r │  │Coffee    ││Sensory   ││CVA for   ││Q Ara││e │m │              │
│ │i │r │  │Cupping   ││Profess.  ││Cuppers   ││bica ││s │e │              │
│ │e │a │  │SCA·2–3 d ││SCA·3 d   ││SCA·2 d   ││CQI·6││t │d │              │
│ │z │  │  │F·I·P     ││Int/Prof  ││Int       ││Prof ││o │i │              │
│ │a │  │  │[Inscr.]  ││[Inscr.]  ││[Inscr.]  ││[Ins]││  │d │              │
│ │  │  │  └──────────┘└──────────┘└──────────┘└─────┘│  │a │              │
│ └──┴──┴────────────────────────────────────────────┴──┴──┘              │
├──────────────────────────────────────────────────────────────────────────┤
│ ¿Por dónde empiezo?  (3 casos → curso)          [Te orientamos por WA]  │
├──────────────────────────────────────────────────────────────────────────┤
│ Cómo es un curso con nosotros (4 puntos: barra, mesa de cata, finca…)   │
├──────────────────────────────────────────────────────────────────────────┤
│ Todos los cursos (tabla comparativa 10 filas)                           │
├──────────────────────────────────────────────────────────────────────────┤
│ Preguntas frecuentes                                                     │
├──────────────────────────────────────────────────────────────────────────┤
│ Banda CTA: "Separa tu cupo" [WhatsApp]                                   │
└──────────────────────────────────────────────────────────────────────────┘
```

---

## 1. Hero de sección
- **Objetivo:** confirmar en 3 segundos "aquí se estudia café, certificado, en Moyobamba" y dar la acción.
- **Contenido:** sobretítulo "Escuela Café del Huerto · Moyobamba" (nombre de la escuela según el PDF de marca; A1 decide si va en sobretítulo o en H1). H1 de A1: "Certifícate en café sin salir de San Martín." Bajada con entidades (SCA, CQI), modalidad y "Precio y fechas: consultar". Tres pruebas en chips: instructores autorizados SCA · primeras certificaciones oficiales SCA en Moyobamba · 8 jóvenes formados que hoy trabajan en el sector. Foto de fondo o lateral: IMG 06 (cafetería-aula con mural) o IMG 19 (alumnas en barra).
- **Efecto:** ninguno (Mask transition m al entrar desde otra página).
- **CTA:** "Inscríbete por WhatsApp" (mensaje Escuela general) · "Prefiero un formulario" → `/es/contacto/?tipo=curso`.
- **Móvil:** H1 + bajada + botón a todo el ancho en el primer viewport; las pruebas en lista de 3 líneas debajo; foto arriba en franja de 160 px.

## 2. Elige tu ruta — image accordion (protagonista)
- **Objetivo:** ver los 10 cursos ordenados por lo que el alumno quiere hacer, y entrar a uno.
- **Contenido:** 5 paneles (tabla de arriba). Cerrado: foto vertical + nombre de la ruta en vertical u horizontal (A3) + número de cursos. Abierto: título de la ruta, una línea ("Para quien quiere trabajar en barra"), y las tarjetas de sus cursos.
  **Tarjeta de curso** (mismo formato para los 10; idea SCA/Bettr y maqueta del cliente `inicio-image6`):
  - Nombre del curso · sello de entidad (SCA / CQI / Casharpitas)
  - Niveles (chips: Foundation · Intermediate · Professional)
  - Duración · Modalidad (presencial)
  - "Precio y fechas: consultar"
  - Botones: **Inscríbete** (WhatsApp con el curso) · **Ver curso** (ficha)
- **Efecto:** **Image accordion (P)**: el panel se expande al pasar el mouse o con foco de teclado; uno siempre abierto (por defecto "Empieza aquí"). Flip (m) en la tarjeta: frente = datos clave; reverso = 3 cosas que aprendes + "Consultar". **El flip es solo escritorio y solo decorativo:** el contenido del reverso también está en la ficha, y los botones están en el frente.
  Accesibilidad: cada panel es un botón con `aria-expanded`; se recorre con Tab y se abre con Enter/Espacio. Sin JS: los 5 paneles se muestran abiertos uno debajo del otro.
- **CTA:** por curso, "Inscríbete" (WhatsApp) y "Ver curso" → `/es/escuela/<curso>/`.
- **Móvil:** **sin acordeón.** Lista vertical de 5 bloques de ruta, **todos abiertos**: cabecera de ruta con foto horizontal (120 px) y debajo sus tarjetas de curso apiladas. Índice de rutas en chips fijos arriba de la lista (saltan a cada ruta). Así inscribirse no cuesta un toque extra (ver `recorridos.md` §1B).

## 3. ¿Por dónde empiezo?
- **Objetivo:** resolver la objeción "no tengo experiencia" y orientar al indeciso.
- **Contenido:** 3 casos en tarjetas (de la respuesta de A1):
  - "Nunca estudié café" → Introduction to Coffee o el nivel Foundation de cualquier curso SCA
  - "Trabajo en barra" → Barista Skills o Brewing
  - "Quiero catar profesionalmente" → Coffee Cupping → CVA for Cuppers / Sensory → Q Arabica Grader (requiere experiencia en cata, DEMO)
  Cada caso enlaza a la ficha.
- **Efecto:** ninguno.
- **CTA:** "Te orientamos por WhatsApp" (mensaje "no sé por qué curso empezar").
- **Móvil:** 3 tarjetas apiladas.

## 4. Cómo es estudiar con nosotros
- **Objetivo:** responder "¿es solo teoría?" y "¿quién enseña?".
- **Contenido:** 4 puntos con foto pequeña: práctica en barra · mesa de cata · formación en finca · instructores autorizados SCA (y Jens, docente autorizado en Postcosecha por el CQI, según el PDF). Cupos limitados por grupo (DEMO). Video corto opcional: `ESCUELA…/VIDEO 01` (cata con cucharas, 10 s, sin audio, en bucle, con póster y botón de pausa).
- **Efecto:** 3D parallax **no** (sería el 2.º protagonista y la página no lo necesita). Parallax (m) leve en las fotos.
- **CTA:** "Conoce al equipo" → `/es/nosotros/#equipo`.
- **Móvil:** lista de 4 con ícono o foto de 64 px.

## 5. Todos los cursos (tabla comparativa)
- **Objetivo:** vista de un golpe para quien compara (y para SEO: todos los nombres como texto).
- **Contenido:** tabla de 10 filas: curso · ruta · entidad · niveles · duración · modalidad · enlace a la ficha. Los datos DEMO van marcados en el contenido (`demo: true`), no visualmente en la demo.
- **Efecto:** ninguno.
- **CTA:** cada fila → ficha.
- **Móvil:** la tabla se convierte en lista de tarjetas compactas (nombre + entidad · duración); nada de scroll horizontal.

## 6. Preguntas frecuentes
- **Objetivo:** quitar las últimas dudas sin obligar a escribir.
- **Contenido** (A1 redacta con `datos-demo.md`): ¿El certificado es oficial? · ¿Necesito experiencia? · ¿Cuánto cuesta y cuándo empieza? (consultar; respuesta en el día por WhatsApp, DEMO) · ¿Cómo separo mi cupo? (adelanto, DEMO, sin montos) · ¿Dónde son las clases? (Moyobamba; dirección `TODO: confirmar`) · ¿Hacen cursos para empresas o cooperativas? (A tu medida / Capacitación de equipos).
- **Efecto:** ninguno. Acordeón nativo `<details>` (funciona sin JS).
- **CTA:** al final, "¿Otra duda? Escríbenos" (WhatsApp).
- **Móvil:** igual.

## 7. Banda CTA antes del pie
- **Contenido:** "Separa tu cupo en el próximo grupo." Foto de grupo con mandiles (ESCUELA IMG 13).
- **CTA:** "Inscríbete por WhatsApp" · "Prefiero un formulario".
- **Móvil:** botones apilados.

## No va en esta página
- Testimonios de alumnos: solo si llegan reales (`TODO:`).
- Fechas concretas: "Consultar" (no se publican fechas que puedan vencer).
