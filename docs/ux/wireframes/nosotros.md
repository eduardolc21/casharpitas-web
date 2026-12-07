# Wireframe — Nosotros (`/es/nosotros/` · `/en/about/`)

**Objetivo de la página:** dar confianza (quiénes son, de dónde vienen, qué han logrado) a los tres públicos, sobre todo al B2B y a instituciones, y devolverlos a su puerta.
**Protagonistas:** Line draw (línea de tiempo / ruta del café) · 3D parallax (fotos de finca).
**Pedido del cliente:** carrusel con fotos del equipo; historia con "3 tipos de letras" (A3: máx. 3 familias en todo el sitio); retratos sobre formas de color (shadcnspace / Awake).

```
┌──────────────────────────────────────────────────────────────────────────┐
│ H1 Somos hijos de productores de café.        [foto grupal grande 3D]   │
├──────────────────────────────────────────────────────────────────────────┤
│ Historia: "si no estudias, terminarás cultivando café" → volvimos       │
├──────────────────────────────────────────────────────────────────────────┤
│ #el-nombre  Casharpitas = café de descarte. Ningún café merece…         │
├──────────────────────────────────────────────────────────────────────────┤
│ Línea de tiempo / logros (line draw sobre mapa de San Martín)            │
├──────────────────────────────────────────────────────────────────────────┤
│ #equipo  Carrusel de fotos reales + 5 tarjetas (nombre y rol del PDF)    │
├──────────────────────────────────────────────────────────────────────────┤
│ Lo que nos mueve: cultura de la calidad (8 prácticas) · visión           │
├──────────────────────────────────────────────────────────────────────────┤
│ Banda CTA: 3 puertas                                                     │
└──────────────────────────────────────────────────────────────────────────┘
```

## 1. Hero
- **Objetivo:** decir en una frase quiénes son.
- **Contenido:** H1 (A1, de "La historia en 3 frases"): p. ej. "Somos hijos de productores de café." Bajada: "Estudiamos café y volvimos a la finca." Foto grande de grupo: `FINCAS/IMG 17` (grupo en la finca) o `Selección/IMG 05` (o su versión Gemini, aprobada para la demo).
- **Efecto:** **3D parallax / depth map (P)** en la foto (profundidad leve con el mouse o el scroll). Móvil: parallax leve o ninguno; reduced-motion: foto fija.
- **CTA:** ninguno arriba (es página de lectura); el CTA está en la banda final.
- **Móvil:** foto arriba (4:3), H1 debajo.

## 2. Historia
- **Objetivo:** el relato de origen, en corto.
- **Contenido:** las 3 frases de A1 desarrolladas en 3 párrafos cortos (PDF: la frase "si no estudias, terminarás cultivando café"; se formaron y volvieron al campo; "el café nunca fue el problema; la mirada que teníamos sobre él, sí"). Cita de la web actual: "No medimos el éxito en quintales, sino en el porcentaje de jóvenes que eligen quedarse en la finca porque ahora es rentable." El cliente pidió "considerar 3 tipos de letras" aquí: A3 usa display + serif itálica + texto dentro del sistema.
- **Efecto:** ninguno (el kinetic typography es de Inicio; no se repite).
- **CTA:** ninguno.
- **Móvil:** texto a una columna, la cita destacada a todo el ancho.

## 3. `#el-nombre` — Por qué "Casharpitas"
- **Objetivo:** convertir la objeción "¿café malo?" en orgullo.
- **Contenido:** "Casharpitas es como se le dice en la región al café de descarte. Lo elegimos a propósito: **ningún café merece llamarse malo.** La calidad no empieza en la taza; empieza en la finca y en las manos del productor." (A1/PDF). Foto: manos con cerezas (`Selección/IMG 16`).
- **Efecto:** ninguno.
- **CTA:** "Prueba nuestro café" → `/es/cafe/`.
- **Móvil:** texto y foto apilados.

## 4. Lo que hemos logrado (línea de tiempo)
- **Objetivo:** prueba para B2B e instituciones.
- **Contenido:** los logros del PDF, **sin fechas inventadas** (si el cliente no da años, la línea es de hitos sin año, en orden lógico): primeras certificaciones oficiales SCA en Moyobamba · primer concurso de catadores de San Martín · primera clasificación a Taza de Excelencia desde la zona · 150 productores de CAPISAM con asesoría ad honorem · 8 jóvenes formados que trabajan en el sector · un alumno 3.er lugar en un concurso regional de catadores · Leslie Guerra, torneo macrorregional de filtrados (Cajamarca) · parcela demostrativa Casharpitas Farm · escuela de catación y barismo Café del Huerto. La línea recorre un mapa simplificado de San Martín con Moyobamba marcado.
  `TODO:` años de cada hito (no se simulan: son logros).
- **Efecto:** **Line draw (P)**: la ruta se dibuja con el scroll y cada hito aparece al llegar. Sin animación: línea dibujada y todos los hitos visibles.
- **CTA:** ninguno.
- **Móvil:** línea vertical con hitos en columna; el mapa se reduce a un ícono de San Martín arriba.

## 5. `#equipo` — Equipo
- **Objetivo:** caras y nombres (confianza; el cliente lo pidió).
- **Contenido:**
  - **Carrusel de fotos reales del equipo trabajando** (pedido del cliente): fotos grupales de `EVENTOS/`, `ESCUELA…`, `ASISTENCIA…` (solo planos donde no haya menores en primer plano). Sin autoplay, con flechas, swipe y contador "2 / 6".
  - **5 tarjetas** con forma de color de fondo (idea shadcnspace/Awake): Leslie Guerra — CEO, catadora Q y barista · Elizabeth Mesía — administración · Jens — fundador, ing. agroforestal, docente autorizado en Postcosecha por el CQI · Keys — fundador, ing. en conservación de suelos y agua · Tito — ing. en industrias alimentarias. Todo del PDF.
  - Sin retratos individuales: `TODO:` retratos. Mientras tanto, la tarjeta muestra la forma de color con la inicial (o un recorte de foto grupal real si A3 lo consigue con calidad). No se generan retratos.
  - Apellidos de Jens y Tito: `TODO:` (no se simulan). Keys: la web actual dice "Keys Valdez"; `TODO:` confirmar antes de usar el apellido.
- **Efecto:** ninguno (Mask transition m en las fotos).
- **CTA:** ninguno.
- **Móvil:** carrusel a todo el ancho; tarjetas en 2 columnas (o 1 en < 400 px).

## 6. Lo que nos mueve
- **Objetivo:** cerrar con propósito, sin promesas que no son servicios.
- **Contenido:** 6 pilares de la web actual (A1: Calidad en taza · Formación que aterriza · Procesamiento preciso · Trazabilidad útil · Relevo con orgullo · Más valor al mercado), como tarjetas de beneficio con ícono dibujado (idea wimpdecaf del cliente). La **visión** del PDF (laboratorio de uso gratuito, centro de procesamiento, competencias) va rotulada "Hacia dónde vamos", nunca como servicio actual.
- **Efecto:** ninguno.
- **CTA:** ninguno.
- **Móvil:** grilla de 2 × 3 o lista.

## 7. Banda CTA — las 3 puertas otra vez
"¿Qué te trae por aquí?" · Quiero aprender → Escuela · Soy organización → Laboratorio · Quiero café → Café.
**Móvil:** 3 filas como en el hero de Inicio.
