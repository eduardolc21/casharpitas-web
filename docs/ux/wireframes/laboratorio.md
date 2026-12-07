# Wireframe — Laboratorio (`/es/laboratorio/` · `/en/lab/`)

**Objetivo de la página:** que una cooperativa, productor, tostador, cafetería o institución entienda qué hacemos con su café, vea resultados reales y nos escriba.
**Protagonistas:** Before/after (hero) · Line draw (método en 4 pasos).
**Acción:** "Hablemos de tu lote". Propuesta A2 (decide Eduardo en la puerta 1): **WhatsApp principal**, formulario `#hablemos` secundario con el mismo peso visual; ver `recorridos.md` §3B.
**Tono:** titulares con el tono directo de la marca; formularios y fichas de servicio en "usted" (`datos-demo.md` §5).

```
ESCRITORIO
┌──────────────────────────────────────────────────────────────────────────┐
│ ┌──────────────────────────────┐  Laboratorio de café · Moyobamba         │
│ │  BEFORE ◄───║───► AFTER      │  H1 Del lote a la taza,                  │
│ │  café verde ║ café tostado   │     y de vuelta a la finca.              │
│ │  (o lote antes / después)    │  Catamos su café, encontramos qué lo     │
│ │                              │  frena y lo acompañamos a corregirlo.    │
│ └──────────────────────────────┘  [Hablemos de tu lote (WA)] [Dejar datos]│
│                                   ✓ 150 productores de CAPISAM  ✓ 1.ª     │
│                                   Taza de Excelencia de la zona ✓ Q Proc. │
├──────────────────────────────────────────────────────────────────────────┤
│ Qué hacemos: 6 servicios (tarjetas de color apiladas, idea truus)        │
├──────────────────────────────────────────────────────────────────────────┤
│ Método: Observamos ──── Medimos ──── Ajustamos ──── Transferimos         │
│ (la línea se dibuja con el scroll)   "Menos pérdidas. Más criterio…"     │
├──────────────────────────────────────────────────────────────────────────┤
│ Qué puede pedir hoy: 4 fichas (incluye · muestra · plazo · consultar)    │
├──────────────────────────────────────────────────────────────────────────┤
│ Envíe su muestra (3 pasos)        │ Café verde por consulta │ Visitas    │
├──────────────────────────────────────────────────────────────────────────┤
│ Resultados (hechos del PDF) + foto de campo                              │
├──────────────────────────────────────────────────────────────────────────┤
│ Preguntas frecuentes B2B                                                 │
├──────────────────────────────────────────────────────────────────────────┤
│ #hablemos  Formulario B2B                   │ WhatsApp · correo · horario│
└──────────────────────────────────────────────────────────────────────────┘
```

---

## 1. Hero con before/after (protagonista 1)
- **Objetivo:** mostrar en una imagen lo que hace un laboratorio de café (transformar y medir), y dar la acción.
- **Contenido:** sobretítulo "Laboratorio de café · Moyobamba"; H1 de A1 "Del lote a la taza, y de vuelta a la finca."; bajada (en "usted": "Catamos su café, encontramos qué lo frena y lo acompañamos a corregirlo en campo"; A1 decide). 3 pruebas en chips: 150 productores de CAPISAM asesorados ad honorem (tal como en el PDF, sin logo, sin "aliado") · primera clasificación a Taza de Excelencia desde la zona · certificación Q Processing Professional (CQI).
  Imagen del deslizador: **café verde ↔ café tostado** (fotos de análisis de café verde de `ESCUELA…/IMG 06` y `ASISTENCIA…`; tostado: `TODO:` foto de grano tostado; si no hay, imagen IA aprobada para la demo) **o** lote antes/después de la asesoría (si el cliente tiene el par de fotos).
- **Efecto:** **Before/after (P)**. Control accesible: el divisor es un `input type=range` con etiqueta ("Comparar café verde y tostado"), se mueve con teclado y con el dedo. Sin JS: las dos imágenes lado a lado con su rótulo.
- **CTA:** **Hablemos de su lote** (WhatsApp: "Hola, somos ___ y queremos hablar de nuestro lote") · **Prefiero dejar mis datos** → `#hablemos`.
- **Móvil:** H1 + bajada + 2 botones en el primer viewport; el deslizador debajo a todo el ancho (4:3), arrastrable con el dedo sin bloquear el scroll vertical (solo se arrastra desde el divisor). Barra de acción fija: "Hablemos de su lote".

## 2. Qué hacemos — 6 servicios
- **Objetivo:** mostrar el alcance completo (texto de la web actual, A1).
- **Contenido:** 6 tarjetas: Catación y perfilamiento · Evaluación de calidad por lote · Mejora de postcosecha (fermentación y secado) · Acompañamiento a productores · Formación práctica en campo · Capacitación a jóvenes. Cada una: título + 1 línea + ícono o foto pequeña. Pedido del cliente: **tarjetas de colores apiladas/inclinadas con stickers** (truus, `layout-final-image11`); A3 decide si va inclinado y los colores.
- **Efecto:** ninguno protagonista. Overshoot (m) leve al pasar el mouse. (Con 2 protagonistas ya usados, el apilado es estático o con hover; no se anima con el scroll.)
- **CTA:** ninguno por tarjeta (son "qué hacemos"); al final "Vea qué puede pedir hoy ↓" → `#analisis-de-lote`.
- **Móvil:** grilla de 2 columnas de tarjetas cortas, o lista de 6; sin inclinación (legibilidad).

## 3. Método en 4 pasos (protagonista 2)
- **Objetivo:** explicar cómo trabajamos (y que no es solo una cata: volvemos a la finca).
- **Contenido:** **Observamos en campo → Medimos en taza → Ajustamos procesos → Transferimos aprendizaje**; una línea por paso; foto de fondo oscura de campo (idea del cliente `inicio-image10`: pasos sobre foto). Cierre: "Menos pérdidas. Más criterio. Más valor."
- **Efecto:** **Line draw (P)**: la línea que une los 4 pasos se dibuja con el scroll y cada paso se marca al llegar. Sin animación: línea ya dibujada y los 4 pasos visibles.
- **CTA:** ninguno.
- **Móvil:** línea vertical a la izquierda con los 4 pasos en columna.

## 4. Qué puede pedir hoy — 4 fichas (DEMO)
- **Objetivo:** convertir "qué hacen" en "qué pido y qué recibo".
- **Contenido:** 4 fichas (`datos-demo.md` §3, A1 v3), mismo formato:

  | Campo | Análisis de lote | Perfilamiento de tueste | Asesoría en postcosecha | Capacitación de equipos |
  |---|---|---|---|---|
  | Qué incluye | Análisis físico (humedad, defectos, rendimiento) + cata protocolo SCA | Curvas de prueba y cata comparativa | Visita, diagnóstico de fermentación y secado, plan de mejora | Talleres a medida (cooperativas, cafeterías, instituciones) |
  | Muestra | 1 kg pergamino o 350 g oro | 2 kg oro | — | — |
  | Resultados | 5 días hábiles, informe PDF | 7 días hábiles | Según la campaña | Según el programa |
  | Precio | Consultar | Consultar | Consultar | Consultar |

  Línea común: "Sin volumen mínimo para el análisis; las asesorías se acuerdan por campaña. Trabajamos en todo el Perú con coordinación previa." (DEMO)
- **Efecto:** ninguno. 3D parallax **no** (se pasaría de 2 protagonistas).
- **CTA:** por ficha, **"Consultar este servicio"** → WhatsApp con el servicio ("Hola, nos interesa Análisis de lote para ___ (volumen aprox.: ___)") · enlace "Por formulario" → `#hablemos` con el servicio preseleccionado.
- **Móvil:** 4 tarjetas apiladas; los datos en lista de 3 líneas (incluye / muestra / resultados).

## 5. Envíe su muestra · Café verde · Visitas
- **Objetivo:** resolver los tres pedidos concretos del B2B (A1 v3).
- **Contenido (3 columnas):**
  - `#muestras` **Envíe su muestra** — 3 pasos: 1) prepare 1 kg de pergamino o 350 g de oro; 2) rotule con nombre, lote, variedad y proceso; 3) envíe a Moyobamba (dirección `TODO: confirmar`) → informe PDF en 5 días hábiles (DEMO).
  - `#cafe-verde` **Café verde por consulta** — "Lotes de café verde de los productores que acompañamos, por consulta." (DEMO). **Sin** volúmenes ni puntajes.
  - `#visitas` **Visítenos** — laboratorio y Casharpitas Farm con cita previa (DEMO). Foto: `FINCAS/IMG 17`.
- **Efecto:** ninguno.
- **CTA:** "Avisar que envío mi muestra" (WhatsApp) · "Consulte lotes disponibles" (WhatsApp, mensaje de café verde) · "Agendar visita" (WhatsApp).
- **Móvil:** 3 bloques apilados.

## 6. Resultados
- **Objetivo:** prueba social sin testimonios inventados.
- **Contenido:** hechos del PDF, tal cual: 150 productores de CAPISAM con asesoría técnica ad honorem · primera clasificación a Taza de Excelencia desde la zona · primer concurso de catadores de San Martín · acompañamiento en procesamiento para exportación · parcela demostrativa Casharpitas Farm. Foto de campo grande (`ASISTENCIA…/IMG 18` o `IMG 03`/`IMG 20` mujeres productoras con muestras).
- **Efecto:** Count-up (m) en 150 (parte del número real). Parallax (m) leve en la foto.
- **CTA:** "Conozca al equipo" → `/es/nosotros/#equipo`.
- **Móvil:** foto arriba, hechos en lista.

## 7. Preguntas frecuentes B2B
- **Contenido** (A1, objeciones v3): ¿Cuánto cuesta? · ¿Trabajan fuera de San Martín? · ¿Cómo envío una muestra? · ¿Puedo conocerlos antes? · ¿Venden café verde? · ¿Hay volumen mínimo? `<details>` nativo.
- **CTA:** "¿Otra pregunta? Escríbanos".

## 8. `#hablemos` — formulario B2B + contacto directo
- **Objetivo:** recibir el caso con los datos para responder bien.
- **Contenido:** formulario (ver `recorridos.md` §6, tipo "Soy organización" ya marcado): nombre · organización · tipo (cooperativa / productor / tostador o importador / cafetería / institución / otro) · servicio de interés (4 fichas + café verde + visita + otro) · volumen aproximado (opcional) · región · WhatsApp o correo · mensaje · consentimiento. Al lado: WhatsApp 986 429 960, infoperrobravo@gmail.com, horario lun–sáb 8:00–18:00 (DEMO), "respondemos en el día" (DEMO).
- **Efecto:** ninguno.
- **CTA:** "Enviar" → `/es/contacto/gracias/` · "Escribir por WhatsApp".
- **Móvil:** contacto directo **arriba** del formulario (en móvil, WhatsApp es más rápido que llenar campos).
- Esta sección reemplaza la banda CTA del pie en esta página (no se repite dos veces lo mismo).
