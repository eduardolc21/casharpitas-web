# Wireframe — Café Perro Bravo (`/es/cafe/` · `/en/coffee/`)

**Objetivo de la página:** que el comprador elija una de las 5 ediciones y la pida por WhatsApp (etapa 1) o la agregue al carrito (etapa 2).
**Protagonista:** Liquid transition (cambio de edición). Microinteracciones: Pop-in (chips de notas), Light sweep (etiqueta), Overshoot (botón).
**Acción:** "Pedir {edición} por WhatsApp".

```
ESCRITORIO
┌──────────────────────────────────────────────────────────────────────────┐
│ Perro Bravo · café de Casharpitas                                       │
│ H1 Cinco ediciones. Un origen: San Martín.                              │
│ [Old Times][Floral][Funky][Mieles Negras][Robusta]   ← selector/pestañas │
├──────────────────────────────────────────────────────────────────────────┤
│ ███████████████ fondo = color de ficha de la edición ███████████████████ │
│ ┌──────────────┐  FLORAL                                                 │
│ │              │  Geisha · San Martín · 250 g · café tostado             │
│ │   [BOLSA]    │  (jazmín) (hierba luisa) (miel silvestre) (bayas)        │
│ │              │  (acidez a pomarrosa)                                    │
│ │              │  S/ 50.00                                                │
│ └──────────────┘  [ Pedir Floral por WhatsApp ]   [ ▢ Agregar al carrito │
│                   En grano o molido · Envío a todo el Perú   — etapa 2 ] │
│                   Ver ficha completa →                                   │
├──────────────────────────────────────────────────────────────────────────┤
│ ¿Cuál elijo? (5 líneas por gusto → saltan a la edición)                 │
├──────────────────────────────────────────────────────────────────────────┤
│ Envíos y pago  (4 íconos)                                               │
├──────────────────────────────────────────────────────────────────────────┤
│ Quién lo hace: de la finca de San Martín a tu taza → Nosotros           │
├──────────────────────────────────────────────────────────────────────────┤
│ Preguntas frecuentes · Banda CTA                                        │
└──────────────────────────────────────────────────────────────────────────┘
```

---

## 1. Hero + selector de ediciones
- **Objetivo:** decir qué es Perro Bravo y mostrar las 5 opciones sin scroll.
- **Contenido:** sobretítulo "Perro Bravo · el café de Casharpitas" (une las dos marcas; objeción de A1). H1 de A1: "Cinco ediciones. Un origen: San Martín." Selector de 5 ediciones: cada botón con miniatura de la bolsa, nombre y color de banda. Logo Perro Bravo (PNG del catálogo; vector redibujado por A3 marcado DEMO).
- **Efecto:** ninguno propio (el selector dispara el protagonista de la sección 2).
- **CTA:** cada edición del selector → muestra su panel (sección 2) y actualiza la URL con el ancla (`/es/cafe/#floral`), para poder compartir el enlace.
- **Móvil:** H1 en 2 líneas; selector como fila horizontal deslizable de 5 bolsas pequeñas (la 4.ª asoma); el panel de la edición activa empieza en el primer viewport con nombre y precio visibles.

## 2. Panel de edición (protagonista)
- **Objetivo:** dar los datos para decidir y el botón para pedir.
- **Contenido por edición** (brief §5, catálogo): nombre · variedad (y proceso: Mieles Negras = Pache, Honey) · origen San Martín · 250 g · tostado · chips de notas en taza · (Robusta: cuerpo denso, posgusto largo) · **precio S/ xx.00** · bolsa (extraída del catálogo, fondo transparente) sobre el color de ficha de su etiqueta (`#F9EBDD`, `#EBF2F6`, `#ECEFE1`, `#F2E6ED`, `#F1E8DD`).
  Bajo el botón, letra chica (A1 v3, DEMO): "En grano o molido a tu método. Envío a todo el Perú en 2 a 5 días hábiles; en Moyobamba, sin costo."
- **Efecto:** **Liquid transition (P)**: al cambiar de edición, el color de la nueva ficha "se vierte" sobre el panel y la bolsa cambia. Pop-in (m) de los chips de notas. Light sweep (m) sobre la etiqueta al pasar el mouse. Reduced-motion: fundido simple de color. **Sin JS: las 5 ediciones se muestran una debajo de otra, cada una con su panel completo** (el contenido no depende del efecto).
- **CTA:** **Pedir {edición} por WhatsApp** (mensaje: edición, 250 g, precio, grano o molido, cantidad, ciudad) · "Ver ficha completa" → `/es/cafe/<edicion>/`.
  **Ranura etapa 2:** al lado del botón de WhatsApp queda reservado el lugar de **"Agregar al carrito"**. En la etapa 1 **no se muestra** (un botón deshabilitado confunde); el componente lo recibe como `etapa2: false` y el diseño reserva el ancho para que en la etapa 2 no se mueva nada. En el wireframe se dibuja punteado para A3/A5/A7.
- **Móvil:** panel a todo el ancho: bolsa (alto 280 px) → nombre → variedad → chips → precio → botón a todo el ancho → letra chica. **Barra de acción fija** con "Pedir {edición} · S/ xx" que cambia con la edición visible. Swipe lateral sobre la bolsa cambia de edición (además del selector).

## 3. ¿Cuál elijo?
- **Objetivo:** guiar a quien no sabe (objeción n.º 1 de A1); idea del quiz de Delta sin el quiz.
- **Contenido:** 5 líneas: "Dulce y chocolatoso → Old Times" · "Floral y delicado → Floral" · "Frutal → Funky" · "Dulce profundo → Mieles Negras" · "Intenso → Robusta". Cada una con un punto del color de la edición.
- **Efecto:** ninguno.
- **CTA:** cada línea → selecciona la edición en la sección 2 (ancla `#old-times`, etc.).
- **Móvil:** lista de 5 filas táctiles de 48 px.

## 4. Envíos y pago (DEMO)
- **Objetivo:** responder las objeciones de A1 v3: "¿llega a mi ciudad?", "¿en grano o molido?", "¿qué tan fresco?", "¿cómo pago?".
- **Contenido:** 4 bloques con ícono (todo DEMO, `datos-demo.md` §2):
  - **Envío a todo el Perú:** por agencia, 2 a 5 días hábiles; costo según destino, te lo decimos al confirmar. En Moyobamba, sin costo.
  - **En grano o molido:** para filtro, espresso, prensa francesa o moka.
  - **Recién tostado:** tostamos cada semana; fecha de tueste en cada bolsa.
  - **Pago:** transferencia o billetera digital, coordinado por WhatsApp.
- **Efecto:** ninguno.
- **CTA:** "Pedir por WhatsApp" (mensaje Café general).
- **Móvil:** grilla de 2 × 2 o lista de 4.
- **Etapa 2:** este bloque cambia de texto (pasarela, costos de envío calculados); la estructura queda.

## 5. Quién lo hace
- **Objetivo:** unir Perro Bravo con Casharpitas y con la finca (diferencial frente a "café sin origen").
- **Contenido:** foto de `FINCAS/` (cerezas en rama o grupo en finca) + texto corto de A1: Perro Bravo es la marca de café de Casharpitas; lo respalda un equipo certificado en cata y tueste (Q Grader, Roasting Professional, Brewing Intermediate, PDF); lo tostamos cada semana en Moyobamba y lo envasa Línea Verde Remasa S.A.C. (DEMO). Remate del nombre: "ningún café merece llamarse malo. Pruébalo."
- **Efecto:** Mask transition (m) en la foto.
- **CTA:** "Conoce a Casharpitas" → `/es/nosotros/` · "¿Quieres aprender a catar? → Escuela".
- **Móvil:** foto arriba, texto abajo.

## 6. Preguntas frecuentes
- **Contenido:** las objeciones de A1 v3 (¿llega a mi ciudad?, ¿grano o molido?, ¿qué tan fresco?, ¿cómo pago?, ¿qué tiene que ver Perro Bravo con Casharpitas?, ¿"Casharpitas" no es café malo?). `<details>` nativo.

## 7. Banda CTA
"Cinco ediciones. Un origen. Pide la tuya." · **Pedir por WhatsApp** · Instagram @perrobravofarm.

## Datos (para A5 y A7)
Ver `mapa-del-sitio.md` §7 (modelo Edición con `sku`, `stock`, `disponible` para la etapa 2). Edición agotada (etapa 1): el panel muestra "Agotada por ahora" y el botón cambia a "Avísame por WhatsApp cuando vuelva".
