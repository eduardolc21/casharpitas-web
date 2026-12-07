# Wireframe — Ficha de edición (`/es/cafe/<edicion>/` · `/en/coffee/<edition>/`)

**Plantilla única para las 5 ediciones.** Ejemplo: Funky.
**Objetivo:** página compartible y posicionable por edición (Instagram, Google "café Geisha San Martín"), con todo para pedir en 1 clic.
**Protagonistas:** ninguno. Microinteracciones: Typewriter (ficha técnica), Pop-in (chips), Light sweep (etiqueta), Overshoot (botón).
**Toda la página toma el color de ficha de la edición** como fondo (A3 valida contraste).

```
ESCRITORIO                                                   MÓVIL
┌────────────────────────────────────────────────────┐        ┌─────────────────────┐
│ Café › Funky                                       │        │ ‹ Café              │
│ ┌──────────────────┐  [logo Perro Bravo]           │        │   [BOLSA grande]    │
│ │                  │  H1 Funky                     │        │ H1 Funky            │
│ │     [BOLSA]      │  Marshell · San Martín        │        │ Marshell · S.Martín │
│ │   (light sweep)  │  (aguaymanto)(mandarina)      │        │ (chips de notas)    │
│ │                  │  (frutos rojos)(piña)(nibs)   │        │ S/ 40.00 · 250 g    │
│ └──────────────────┘  S/ 40.00 · 250 g             │        │ ┌─────────────────┐ │
│                       [Pedir Funky por WhatsApp]   │        │ │ FICHA TÉCNICA   │ │
│                       [▢ Agregar al carrito·et.2]  │        │ └─────────────────┘ │
│                       grano o molido · envío Perú  │        │ …                   │
│ ┌ FICHA TÉCNICA (mono) ──────────────────────────┐ │        ├─────────────────────┤
│ │ Origen   San Martín, Perú   Variedad  Marshell │ │        │[Pedir Funky · S/40]▮│
│ │ Proceso  TODO / DEMO        Peso      250 g    │ │        └─────────────────────┘
│ │ Tueste   semanal (DEMO)     Notas     …        │ │
│ └────────────────────────────────────────────────┘ │
│ Cómo prepararlo · Otras ediciones · FAQ envíos     │
└────────────────────────────────────────────────────┘
```

## 1. Producto
- **Objetivo:** decidir y pedir sin scroll.
- **Contenido:** migas de pan · bolsa (catálogo, fondo transparente; o mockup IA aprobado — **no** el de "Hefesto" para Robusta) · logo Perro Bravo · H1 = nombre de la edición · variedad (y proceso si se conoce: Mieles Negras = Pache, Honey) · origen · chips de notas · precio y peso · letra chica de envío (DEMO).
- **Efecto:** Light sweep (m) sobre la etiqueta; Pop-in (m) de los chips (una vez).
- **CTA:** **Pedir {edición} por WhatsApp** · ranura punteada **"Agregar al carrito" (etapa 2, no se muestra ahora)** · enlace "Ver las 5 ediciones" → `/es/cafe/`.
- **Móvil:** bolsa arriba (alto 320 px), luego datos; **barra fija** "Pedir {edición} · S/ xx".

## 2. Ficha técnica
- **Objetivo:** datos para el comprador exigente (idea Rye Island: ficha con íconos).
- **Contenido:** tabla en tipografía mono: origen · variedad · proceso (`TODO` salvo Mieles Negras; no se inventa) · peso 250 g · presentaciones grano/molido (DEMO) · tueste semanal con fecha en la bolsa (DEMO) · notas · cuerpo y posgusto (solo Robusta tiene el dato) · envasado por Línea Verde Remasa S.A.C. (etiqueta).
  Altitud, finca, productor y puntaje: **no se muestran** (no hay dato y no se simula).
- **Efecto:** Typewriter (m), corto y una sola vez; reduced-motion: texto completo.
- **CTA:** ninguno.
- **Móvil:** tabla de 2 columnas (etiqueta / valor), sin scroll horizontal.

## 3. Cómo prepararlo
- **Objetivo:** valor añadido y puente con la Escuela.
- **Contenido:** 2–3 métodos sugeridos para la edición (A1; si no hay receta del cliente, solo el método recomendado sin cantidades inventadas, o la sección se omite). Video opcional: `ESCUELA…/VIDEO 03` (molido cayendo, cámara lenta).
- **CTA:** "Aprende a prepararlo en nuestra escuela" → `/es/escuela/brewing/`.
- **Móvil:** lista.

## 4. Otras ediciones
- **Contenido:** las otras 4 bolsas con nombre, 2 notas y precio.
- **Efecto:** ninguno (la transición líquida es de la página Café).
- **CTA:** cada una → su ficha.
- **Móvil:** carrusel horizontal con *scroll snap*.

## 5. Envíos, pago y FAQ
Mismo bloque de `cafe.md` §4 y §6 (componente compartido).

## 6. Banda CTA
"Pide {edición} hoy." · **Pedir por WhatsApp**.

## Etapa 2 (A7)
Solo cambia la sección 1: aparece "Agregar al carrito" (y selector grano/molido y cantidad), el botón de WhatsApp pasa a secundario ("¿Dudas? Escríbenos"). La URL y el resto de la página no cambian.
