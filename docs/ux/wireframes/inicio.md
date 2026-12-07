# Wireframe — Inicio (`/es/` · `/en/`)

**Objetivo de la página:** que cada público encuentre su puerta en el primer scroll, y que quien no sabe quiénes somos lo entienda en 30 segundos.
**Protagonistas:** Kinetic typography (manifiesto) · Exploded view (bloque Café).
**Maqueta navegable:** `inicio.html` (abrir en el navegador y probar en 360 × 640 y en 1440 × 900).

## Escritorio (≥ 1024 px) — primer viewport (1440 × 900)

```
┌───────────────────────────────────────────────────────────────────────────────┐
│ [Logo]     Escuela  Laboratorio  Café·Perro Bravo  Nosotros  Contacto  ES|EN [WhatsApp] │ 72
├───────────────────────────────────────────────────────────────────────────────┤
│░░░░░░░░░░░░░░░░░░░ FOTO 1/3 (IMG 17: grupo en camas de secado) ░░░░░░░░░░░░░░░│
│░░                                                                         ░░│
│░░  H1  Café de San Martín,                                                ░░│
│░░       de la finca a la taza.                                            ░░│
│░░  Hijos de productores, formados con estándares internacionales,         ░░│
│░░  para transformar la caficultura de nuestra región.                     ░░│
│░░                                                                         ░░│
│░░ ┌───────────────────┐ ┌───────────────────┐ ┌───────────────────┐       ░░│
│░░ │ QUIERO APRENDER   │ │ SOY ORGANIZACIÓN  │ │ QUIERO CAFÉ       │       ░░│
│░░ │ Fórmate en café   │ │ Catamos tu lote y │ │ Cinco ediciones.  │       ░░│
│░░ │ con certificación │ │ te decimos qué    │ │ Un origen:        │       ░░│
│░░ │ oficial, sin ir a │ │ cambiar en la     │ │ San Martín.       │       ░░│
│░░ │ Lima.             │ │ finca.            │ │                   │       ░░│
│░░ │ Ver cursos →      │ │ Hablemos de tu    │ │ Ver ediciones →   │       ░░│
│░░ │                   │ │ lote →            │ │                   │       ░░│
│░░ └───────────────────┘ └───────────────────┘ └───────────────────┘       ░░│
│░░                                                    ● ○ ○   ❚❚ pausa     ░░│
└───────────────────────────────────────────────────────────────────────────────┘
  ↓ el siguiente bloque asoma (~40 px) para invitar al scroll
```

## Móvil (360 × 640, el peor caso) — primer viewport

```
┌──────────────────────────────┐
│ [Logo]        ES|EN  [☰]     │ 56
├──────────────────────────────┤
│░░░ FOTO (recorte vertical) ░░│
│░ H1 Café de San Martín,     ░│  ~3 líneas, 28–32 px
│░    de la finca a la taza.  ░│
│░ (bajada: oculta en < 400 px░│  se lee en la sección 2
│░  de alto; visible si cabe) ░│
│ ┌──────────────────────────┐ │
│ │ Quiero aprender        → │ │ 64  (fila: título + 1 línea de promesa)
│ │ Cursos con certificación │ │
│ ├──────────────────────────┤ │
│ │ Soy organización       → │ │ 64
│ │ Catamos tu lote          │ │
│ ├──────────────────────────┤ │
│ │ Quiero café            → │ │ 64
│ │ Perro Bravo · 5 ediciones│ │
│ └──────────────────────────┘ │
│              ● ○ ○           │
└──────────────────────────────┘
 Presupuesto vertical: 56 cabecera + 24 + 120 H1 + 16 + 3 × 64 puertas + 2 × 8 + 24 indicador
 ≈ 470 px < 640 px (cabe también en iPhone SE 375 × 667 con la barra del navegador).
```

---

## 1. Hero con las 3 puertas
- **Objetivo:** decir qué es Casharpitas y repartir a cada público a su sección. Es el requisito duro: **las 3 puertas se ven sin hacer scroll, en escritorio y en móvil.**
- **Contenido:**
  - Carrusel de **3 fotos reales** (pedido del cliente, `INICIO.docx`): 1) IMG 17 (grupo en camas de secado, montañas), 2) IMG 23 (sala de cata), 3) IMG 16 (manos con cerezas). Las 3 de `Fotos/Selección/`. Velo oscuro para contraste del texto (A3).
  - H1 y bajada de A1 (frase madre).
  - 3 puertas como tarjetas (escritorio) o filas (móvil): nombre de la puerta + promesa en una línea + flecha. Toda la tarjeta es el enlace.
- **Efecto:** carrusel con **fundido lento** (6–8 s por foto), no deslizante; botón de **pausa** visible (WCAG 2.2.2); solo la foto cambia, el texto y las puertas quedan fijos. Overshoot (m) en el hover de las puertas. Con `prefers-reduced-motion`: solo la foto 1, sin rotación.
- **CTA:** Quiero aprender → `/es/escuela/` · Soy organización → `/es/laboratorio/` · Quiero café → `/es/cafe/`.
- **Móvil:** foto en recorte vertical (IMG 16 funciona mejor en vertical; A3 decide el orden en móvil). Puertas en 3 filas de 64 px a todo el ancho. La bajada se oculta solo si no cabe.
- **Notas:** el H1 se entiende con la primera foto (el carrusel no esconde información). No hay "Skip intro" porque no hay intro.

## 2. Presentación: quiénes somos en 3 líneas
- **Objetivo:** dar contexto a quien no conoce la marca, antes de pedirle nada más.
- **Contenido:** maqueta del cliente (`layout-final-image2`): "Café especial de **San Martín**, desde la finca hasta la taza" (A1 decide si se repite o se reformula para no duplicar el H1) + "Casharpitas es tu aliado en calidad, formación y procesamiento de café especial… **Poco floro, más acción, más café.**" A la derecha (escritorio) o debajo (móvil): 3 hechos del cliente, tal cual:
  - **150** productores de CAPISAM asesorados sin costo (`TODO:` permiso para nombrar a CAPISAM; si no, "150 productores asesorados sin costo")
  - **8** jóvenes formados que hoy trabajan en el sector café
  - **Primera** clasificación a Taza de Excelencia desde nuestra zona
- **Efecto:** Count-up (m) en 150 y 8: el número real ya está en el HTML y la animación parte de él (nunca "+0"). Sin "+" en ninguna cifra. **No** se usan los contadores de la maqueta (500+ / 25+ / 200+).
- **CTA:** "Conoce nuestra historia" → `/es/nosotros/` (enlace de texto, secundario).
- **Móvil:** texto arriba, 3 hechos en columna (número grande + una línea).

## 3. Manifiesto (protagonista 1)
- **Objetivo:** emoción y diferenciación: la historia en 3 frases.
- **Contenido:** las 3 frases de A1: "Crecimos oyendo 'si no estudias, terminarás cultivando café'. / Estudiamos café y volvimos a la finca. / El café nunca fue el problema. La mirada que teníamos sobre él, sí." Fondo liso oscuro, texto display enorme. Firma pequeña: "Casharpitas, Moyobamba".
- **Efecto:** **Kinetic typography (P)**: las palabras se iluminan una a una con el scroll (de gris a pleno). Sin JS o con reduced-motion: texto completo visible y legible. La sección no "secuestra" el scroll (sin pin largo; máximo 1 viewport de recorrido).
- **CTA:** ninguno (pausa narrativa). Enlace discreto "Por qué nos llamamos Casharpitas →" `/es/nosotros/#el-nombre`.
- **Móvil:** mismo texto a 28–36 px; el efecto se mantiene si va a 60 fps, si no, texto estático.

## 4. Escuela (puerta 1, ampliada)
- **Objetivo:** mostrar que hay cursos concretos y certificados, y llevar a Escuela o a inscribirse.
- **Contenido:** título "Certifícate en café sin salir de San Martín." + prueba "Primeras certificaciones oficiales SCA en Moyobamba". Fila de **5 rutas** (Empieza aquí · Barra · Cata · Tueste y café verde · A tu medida) con foto de `CURSOS/` y los nombres de sus cursos en chips. Sellos SCA / CQI.
- **Efecto:** Mask transition (m) en el revelado de las fotos. (El image accordion es de la página Escuela; aquí no se repite.)
- **CTA:** "Ver los 10 cursos" → `/es/escuela/` · secundario "Inscríbete por WhatsApp" (mensaje de Escuela general).
- **Móvil:** carrusel horizontal de las 5 rutas con *scroll snap* y la siguiente tarjeta asomando (se ve que hay más); sin autoplay.

## 5. Laboratorio (puerta 2, ampliada)
- **Objetivo:** que el B2B vea el método y los resultados, y dé el paso.
- **Contenido:** título "Del lote a la taza, y de vuelta a la finca." + método en 4 pasos en línea (**Observamos en campo → Medimos en taza → Ajustamos procesos → Transferimos aprendizaje**) + resultado "Menos pérdidas. Más criterio. Más valor." Foto: IMG 09 (familia de productores con muestras) o IMG 13 (mesa de cata).
- **Efecto:** ninguno protagonista (el line draw vive en Laboratorio). Parallax (m) suave en la foto.
- **CTA:** "Hablemos de tu lote" → WhatsApp B2B (principal) · "Ver servicios" → `/es/laboratorio/` (secundario).
- **Móvil:** 4 pasos en lista vertical numerada.

## 6. Café Perro Bravo (puerta 3) — protagonista 2
- **Objetivo:** antojar y llevar a pedir.
- **Contenido:** título "Cinco ediciones. Un origen: San Martín." Escena **"De la cereza a la bolsa"**: la bolsa Perro Bravo (extraída del catálogo) que se despieza en capas: etiqueta → grano tostado → grano oro → cereza (IMG 16 / `FINCAS/`). Debajo, fila de las **5 bolsas** con nombre, notas principales y **precio** (S/ 25.00 · 250 g, etc.), cada una con su color de banda.
- **Efecto:** **Exploded view (P)** con el scroll, que se vuelve a armar al seguir bajando. Light sweep (m) sobre la etiqueta al pasar el mouse. Versión móvil: secuencia de 3 imágenes con fundido. Reduced-motion o sin JS: una imagen estática de la bolsa con sus capas al lado (diagrama).
  `TODO:` faltan fotos de **grano tostado y grano oro** (inventario §1.1). Si no llegan, la escena se reduce a bolsa + cereza, o A4 propone otra solución; el bloque funciona sin la escena.
- **CTA:** cada bolsa → su ficha `/es/cafe/<edicion>/` · "Ver las 5 ediciones" → `/es/cafe/` · "Pedir por WhatsApp" (mensaje Café general).
- **Móvil:** bolsas en carrusel horizontal con *scroll snap* (precio siempre visible en la tarjeta).
- **Nota de decisión:** `docs/efectos.md` ponía el exploded view **en el hero**. Lo muevo aquí porque (1) el cliente pidió un hero con **carrusel de 3 fotos** y (2) las 3 puertas deben verse en el primer scroll: una escena de producto a pantalla completa en el hero las empujaría abajo y además hablaría solo al público "Quiero café". Se confirma en la puerta 1.

## 7. Nosotros (puente)
- **Objetivo:** humanizar: quién está detrás.
- **Contenido:** foto de grupo (IMG 05 o la versión Gemini aprobada) + "Somos hijos de productores…" (2 líneas) + bloque del nombre: "Casharpitas es como se le dice al café de descarte. Lo elegimos a propósito: **ningún café merece llamarse malo.**"
- **Efecto:** ninguno (Mask transition m en la foto).
- **CTA:** "Conoce al equipo" → `/es/nosotros/`.
- **Móvil:** foto arriba, texto abajo.

## 8. Testimonios — **NO SE PUBLICA** hasta tener reales
- **Objetivo:** prueba social.
- **Contenido:** carrusel de citas (idea wimpdecaf del cliente) con nombre, rol y foto, **solo de personas reales con permiso**. `TODO:` testimonios del cliente.
- **Efecto:** ninguno (carrusel sin autoplay, con flechas y swipe).
- **CTA:** ninguno.
- **Móvil:** una cita por pantalla con swipe.
- **Regla:** la plantilla existe pero el bloque se omite si la lista está vacía (A5: render condicional). Nunca relleno.

## 9. Banda CTA B2B (antes del pie)
- **Objetivo:** última salida para el público de mayor valor.
- **Contenido:** foto oscura de sacos o de café verde (idea `inicio-image12`; de `ASISTENCIA TECNICA A COOPERATIVAS/`) + "¿Tienes un lote? Catamos tu café y te decimos qué cambiar en la finca."
- **Efecto:** Parallax (m) suave de fondo.
- **CTA:** "Hablemos de tu lote" → WhatsApp B2B · secundario "Dejar mis datos" → `/es/laboratorio/#hablemos`.
- **Móvil:** texto centrado, dos botones apilados a todo el ancho.

## 10. Pie
Ver `mapa-del-sitio.md` §5 y `sistema.md`.

---

## Orden y por qué
Hero (todas las puertas) → quiénes somos (contexto) → manifiesto (emoción) → las 3 puertas ampliadas en el orden del hero (aprender, organización, café) → personas → (testimonios) → CTA B2B → pie.
El orden de las puertas ampliadas sigue el del hero para que el usuario que hace scroll encuentre lo mismo que vio arriba. El café va último de los tres porque cierra con el protagonista visual antes de bajar a Nosotros.

## Peso (para A4/A5)
Presupuesto de la página ≤ 2,5 MB en la primera carga: hero con la foto 1 en AVIF prioritaria y las fotos 2–3 cargadas en diferido; la escena del exploded view se carga cuando la sección se acerca al viewport.
