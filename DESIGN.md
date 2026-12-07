# DESIGN.md — Sistema de diseño de Casharpitas

> Resumen operativo del sistema visual. Fuente de verdad de los valores: `src/styles/tokens.css`
> (variables CSS) y `src/layouts/global.css` (clases de tipografía y botones). Detalle histórico y
> razones de cada decisión: `docs/diseno/sistema.md` y `docs/diseno/fuentes-y-color.md`.
> Dirección aprobada en la Puerta 1: **A «Etiqueta»** (la etiqueta de la bolsa Perro Bravo como
> lenguaje) + foto a sangre y alternancia papel/foto.

**Idea rectora:** una escuela y laboratorio de café de campo, hecha por jóvenes. Se ve como una
ficha técnica impresa a la que le pegaron stickers: papel claro, titulares condensados como los
de la etiqueta, datos en mono, una sola itálica de acento por titular y bloques de color fruta. Nada de degradados decorativos, tarjetas flotantes con sombra
genérica, ni fuentes por defecto (Inter, Roboto).

---

## 1. Color

### 1.1 Paleta base («fresca», ronda 2 · 7 dic 2026)

El equipo es joven: la paleta deja el marrón como color dominante y pasa a **selva + fruta**.
El texto es una tinta verde casi negra, los fondos oscuros son verde selva y las secciones se
alternan con colores vivos de stickers (lima, cielo, mango, coral, rosa). Los nombres de token
`--paleta-cafe` y `--paleta-oro` se conservan por compatibilidad, pero ahora valen **tinta** y **lima**.

| Rol | Token | Hex | Uso |
|---|---|---|---|
| Tinta | `--paleta-cafe` | `#1C2B24` | Texto principal, botón primario, bordes de sticker |
| Tinta suave | `--paleta-cafe-2` | `#4B5B52` | Texto secundario (en temas de color pasa a `#26352D`) |
| Crema | `--paleta-crema` | `#FBF6EC` | Fondo principal |
| Papel | `--paleta-papel` | `#FFFCF6` | Secciones alternas |
| Crema hundida | `--paleta-crema-2` | `#F3ECDD` | Campos, superficies hundidas |
| Verde San Martín | `--paleta-verde` | `#17704F` | CTA WhatsApp, enlaces, foco |
| **Selva** | `--paleta-selva` | `#0E4A37` | Fondos oscuros: manifiesto, «Cómo trabajamos», bandas CTA, pie |
| **Lima** | `--paleta-lima` (= `--paleta-oro`) | `#D6F06B` | Acentos sobre selva y stickers. **No** como fondo de sección (ronda 3: demasiado intenso) |
| **Lima suave** | `--paleta-lima-suave` | `#EEF4D6` | Fondo del tema de sección `lima` (pistacho suave) |
| **Mango** | `--paleta-mango` | `#FFC85C` | Fondo de sección y sticker |
| **Coral** | `--paleta-coral` | `#FF7F5C` | Sticker (texto tinta) |
| **Cielo** | `--paleta-cielo` | `#A9DCEF` | Fondo de sección y sticker |
| **Rosa** | `--paleta-rosa` | `#FFB8C8` | Sticker |
| Acento itálico | `--paleta-acento` | `#C7401F` | Itálica de acento sobre claro (coral tostado) |
| Beige del logo | `--paleta-beige` | `#C6A87F` | Detalles; nunca texto sobre claro |
| Error | `--paleta-error` | `#A3261B` | Mensajes de error (siempre con texto) |

**Temas de sección** (`data-tema`): `papel`, `oscuro` (selva + lima), `verde`, y los frescos
`lima`, `mango`, `coral`, `cielo`, `rosa`. Los temas de color fijan texto tinta, oscurecen el
secundario y cambian el verde de enlaces a selva para mantener AA. Ritmo sugerido por página:
crema → color → crema → selva → color… nunca dos secciones de color seguidas del mismo tono.

**CTA:** verde `#17704F` con texto blanco (6,1:1). Primario neutro: tinta sobre crema (13,7:1).
Sobre selva, el CTA pasa a crema con texto tinta.

### 1.2 Colores de edición (Perro Bravo)

Muestreados de las etiquetas. Solo identifican ediciones (y las rutas de Escuela); no se usan como
decoración suelta.

| Edición | Banda | Texto sobre banda | Ficha (fondo) | Texto sobre ficha |
|---|---|---|---|---|
| Old Times | `#B34B28` | `#F9EBDD` | `#F9EBDD` | `#9A3E1F` |
| Floral | `#A8CDE4` | `#1D3B57` | `#EBF2F6` | `#1D3B57` |
| Funky | `#23644D` | `#ECEFE1` | `#ECEFE1` | `#23644D` |
| Mieles Negras | `#642D4D` | `#F2E6ED` | `#F2E6ED` | `#642D4D` |
| Robusta | `#2E2621` | `#F1C697` | `#F1E8DD` | `#2E2621` |

Se aplican con `data-tema="…"` en una sección o tarjeta, que define `--tema-fondo`, `--tema-texto`,
`--tema-acento` y `--tema-sobre-acento`. Solo son válidos los pares texto/fondo y
sobre-acento/acento; no cruzarlos.

### 1.3 Contraste verificado (WCAG 2.2)

| Par | Ratio | Nivel |
|---|---|---|
| Tinta sobre crema | 13,73 | AAA |
| Tinta suave sobre crema | 6,68 | AA |
| Verde sobre crema / papel | 5,62 / 5,91 | AA |
| Blanco sobre verde (CTA) | 6,06 | AA |
| Crema sobre selva | 9,49 | AAA |
| Lima sobre selva | 8,05 | AAA |
| Tinta sobre lima suave / lima / mango / cielo / rosa / coral | 13,06 / 11,64 / 9,62 / 9,98 / 9,11 / 5,94 | AA–AAA |
| Selva sobre lima / mango / cielo | 8,05 / 6,66 / 6,90 | AA |
| Acento `#C7401F` sobre crema / papel | 4,66 / 4,90 | AA |
| Error sobre crema | ≈ 6,6 | AA |

**Texto sobre fotografía:** el hero de Inicio usa un velo de tinta de abajo arriba (92 % → 45 %) y, en
escritorio, un segundo velo lateral bajo la columna de texto. Medido sobre la primera foto: titular
≥ 7,1:1, bajada ≥ 9,5:1, ceja ≥ 9,0:1 (percentil 95 del fondo bajo cada línea).

---

## 2. Espaciado, grilla y ritmo

- **Escala fluida** (360 → 1440 px): `3xs 4` · `2xs 8` · `xs 12→14` · `sm 16→20` · `md 24→32` ·
  `lg 32→48` · `xl 48→80` · `2xl 56→112` (padding vertical de sección) · `3xl 80→160`.
  Utilidades Tailwind: `p-md`, `gap-lg`, `py-2xl`…
- **Contenedor:** `.wrap` = `min(100% − 2 × margen, 84rem)`; margen lateral 20 → 40 px.
- **Grilla:** 12 columnas en `lg` (≥ 1024 px). Composición asimétrica por defecto: 7/5, 8/4 o 6/6
  con la foto a un lado. Una sola columna en móvil.
- **Ritmo vertical:** cada sección lleva ceja mono → titular → bajada (máx. 46–48 ch) → contenido →
  CTA. Secciones alternan crema / papel / foto a sangre / oscuro; nunca dos oscuras seguidas.
- **Medida de línea:** párrafos `max-width: 62ch` (`--medida-texto`); bajadas 44–48 ch.
- **Radios contenidos (editorial):** `--radio-xs 4` · `--radio-sm 8` · `--radio-md 6→10` (tarjetas)
  · `--radio-lg 10→14` (fotos) · píldora solo para botones y chips.
- **Sombras:** cálidas y escasas (`--sombra-sm`, `--sombra-md`). Las listas de servicios, pasos y
  cifras **no** son tarjetas: van como índice editorial con regla fina superior.

> ⚠️ **Trampa de Tailwind v4:** los tokens `--spacing-xs…3xl` también alimentan `max-w-*`, `w-*`,
> `min-w-*`. `max-w-3xl` valía 160 px (no 768 px) y partía los titulares palabra por palabra. Para
> anchos de contenedor usa valores explícitos: `max-w-[48rem]`, `max-w-[32rem]`, `max-w-[46ch]`.
> `max-w-4xl`, `5xl`… no chocan y siguen valiendo.

---

## 3. Tipografía

### 3.1 Familias (3, ninguna más)

| Familia | Rol | Por qué |
|---|---|---|
| **Archivo** (variable, ejes `wght` 100–900 y `wdth` 62–125) | Titulares condensados (wdth 62), marca extendida (wdth 125), semi (wdth 75), texto (wdth 100) | Grotesca de raíz técnica con eje de ancho: replica el «OLD TIMES» de la etiqueta y sirve para leer. Una sola descarga cubre display y texto. |
| **Instrument Serif** itálica | Acento editorial (1–3 palabras por titular) | Contraste humano y cálido frente al condensado; solo la itálica. |
| **Martian Mono** (wdth 87,5) | Datos: cejas, rótulos de ficha, chips, pies de foto | Voz de laboratorio: protocolo, lote, ficha. |

### 3.2 Escala fluida (`clamp()`, 360 → 1440 px)

| Token | Rango | Uso |
|---|---|---|
| `--texto-hero` | 56 → 176 px | Solo Inicio (el hero usa `clamp(2.1rem, 7.8vw, 6.25rem)` para caber con las 3 puertas) |
| `.titular-cafe` | 44 → 104 px | Portada de Café: 2 frases, 2 líneas en escritorio |
| `--texto-h1` | 48 → 108 px | H1 de páginas internas |
| `--texto-h2` | 40 → 76 px | Títulos de sección |
| `--texto-h3` | 24 → 36 px | Subtítulos, números de índice |
| `--texto-h4` | 20 → 24 px | Títulos de ítem (semi) |
| `--texto-lead` | 18 → 24 px | Bajadas |
| `--texto-base` | 16 → 18 px | Párrafos (interlínea 1,55) |
| `--texto-mono` | 11 → 13 px | Datos en mono (interlínea 1,5, tracking .04em) |

Interlineado: titulares `.92`, títulos `1.0`, ajustado `1.25`, texto `1.55`.

### 3.3 Reglas de microtipografía

- **Titulares por frases, no por palabras.** `.tipo-titular` lleva `text-wrap: balance` y
  `hyphens: none`. Si un titular tiene dos frases, se parten en dos líneas con
  `splitFirstSentence()` (`src/lib/titulos.ts`), y la frase corta de acento con `splitAccent()`.
- **Un solo acento** (Instrument Serif itálica, ~0,86 em, coral tostado sobre claro o lima sobre oscuro) por titular.
- Párrafos y listas con `text-wrap: pretty` (sin viudas).
- **Cifras:** clase `.cifra` (o cualquier `<table>`) = `font-variant-numeric: tabular-nums
  lining-nums`. Obligatoria en métricas (150, 8), precios (S/ 25.00) y tablas de cursos.
- Mayúsculas solo en titulares, botones y mono; nunca en párrafos.
- Nada de párrafos en itálica ni en mono; nada de centrar párrafos largos.

### 3.4 Carga de fuentes (sin CLS)

- WOFF2 autoalojadas en `public/fonts/`, subconjuntos `latin` y `latin-ext` por `unicode-range`,
  `font-display: swap`.
- Se precargan `archivo-latin.woff2` (pinta el primer titular y el texto) e
  `instrument-serif-italic-latin.woff2` (acento del hero).
- **Respaldos con métricas ajustadas** en `tokens.css`: `Archivo Titular Fallback`
  (Arial, `size-adjust: 68,2 %`), `Archivo Fallback` (Arial, `98,9 %`) e
  `Instrument Serif Fallback` (Georgia, `88,9 %`). Ratios medidos en Chromium; el texto ocupa el
  mismo ancho antes y después del cambio de fuente, así que las líneas no se reacomodan.

---

## 4. Componentes y estados

Todos los interactivos miden **≥ 44 × 44 px** de área táctil.

| Componente | Reposo | Hover | Focus (teclado) | Active | Desactivado |
|---|---|---|---|---|---|
| Botón primario (`.btn-primario`) | café, texto crema, píldora, borde 2 px | `translateY(-2px) scale(1.02)` con `--curva-rebote` | anillo 3 px `--paleta-foco` + 3 px de separación | `scale(.99)` | opacidad .45, `not-allowed` |
| Botón secundario | borde café, fondo transparente | se rellena de café, texto crema | ídem | ídem | ídem |
| CTA WhatsApp (`.btn-whatsapp`) | verde `#23644D`, texto blanco | verde `#1C5340` + elevación | ídem | ídem | ídem |
| Sobre oscuro (`.btn-claro`, `.btn-claro-borde`) | crema / borde crema | se invierte | anillo **lima** | ídem | ídem |
| Enlace de texto | verde, subrayado 2 px, offset 4 | pasa a café | anillo 3 px | — | — |
| Pestañas de edición (Café) | píldora con borde y punto de color | sube 1 px | anillo 3 px | seleccionada: café sólido | — |
| Índice editorial (servicios, pasos, cifras) | regla fina arriba, número grande en `tema-texto` | — (no es enlace, no se mueve) | — | — | — |
| Ficha de edición | banda de etiqueta + `<dl>` con reglas | — | — | — | — |
| Campos de formulario | fondo papel, borde café al 60 % (≥ 3:1), etiqueta visible arriba, alto ≥ 44 px | borde café | anillo 3 px verde | — | error (`aria-invalid`): borde `#A3261B` + mensaje en texto |

| **Tarjetas vivas** (`TarjetasVivas.astro`) | sticker de color (lima, cielo, mango, coral, rosa en rotación), borde tinta 2 px, sombra sólida 4 px, giro ±0,6° | sube 3 px, sombra 8 px, número contorneado se rellena, ícono gira; inclinación 3D que sigue al puntero | ídem hover (`:focus-within`) | — | sin JS o reduced-motion: quietas |
| **Fichas que voltean** (servicios del Laboratorio) | frente de color (cielo, mango, rosa, lima suave) con número, título, una línea y públicos; botón «Ver detalle ↻» | sube 3 px, sombra 9 px, número se rellena, flecha gira | toda la cara es zona de clic | al voltear: dorso papel con incluye, muestra, plazo, precio y CTA; foco pasa al dorso, «Volver» o Esc regresa; la cara oculta queda `inert` | sin JS: las dos caras apiladas; reduced-motion: cambio sin giro |
| **Sellos de certificación** (`CertSellos.astro`) | sello circular de color con ícono de la disciplina, anillo de texto con la entidad (SCA/CQI) y sigla | el anillo gira, el ícono salta | anillo de foco | al tocar gira y muestra «Otorgada por …» (`aria-pressed`) | son ilustraciones propias, no logos oficiales (TODO: insignias oficiales si hay permiso) |
| **Mapa** (`MapaUbicacion.astro`) | OpenStreetMap embebido en diferido, marco tinta + sombra lima, sticker mango «Moyobamba» | el marco se levanta | — | — | — |
| **Logo en fondo oscuro** | logo a color dentro de un sticker crema girado −3° con sombra lima | gira a +2° y crece 5 % | anillo lima | — | — |

Patrones fijos: **banda de etiqueta** (firma visual de Café y fichas), **foto a sangre** con pie en
mono, **ceja mono** antes de cada titular.

---

## 5. Movimiento

| Token | Valor | Uso |
|---|---|---|
| `--duracion-instantanea` | 100 ms | color en hover |
| `--duracion-rapida` | 200 ms | chips, microinteracciones |
| `--duracion-media` | 350 ms | botones, flip |
| `--duracion-lenta` | 600 ms | cambio de tema, revelados |
| `--duracion-escena` | 900 ms | liquid transition |
| `--curva-salida` | `cubic-bezier(.22,1,.36,1)` | entradas |
| `--curva-rebote` | `cubic-bezier(.34,1.56,.64,1)` | botones y CTA |

- Solo se animan `transform`, `opacity` y `clip-path`.
- Con `prefers-reduced-motion: reduce` todas las duraciones valen 0 y las escenas quedan en su
  estado final.
- **Anti-CLS en componentes con JS:** el estado «con JS» se reserva desde el primer pintado con
  `@media (scripting: enabled)` (BeforeAfter, LiquidEditions). No usar el atributo `hidden` para
  algo que el JS vuelve a mostrar: el preflight de Tailwind lo oculta con `!important` en una capa
  que no se puede sobrescribir.
- Estados atenuados de efectos (KineticText, LineDraw) mantienen ≥ 4,5:1.

---

## 6. Imágenes

- Siempre por `astro:assets` (`<Picture>`, `<Image>` o `getImage()`) en AVIF/WebP con `srcset` y
  `sizes`. Nunca `img.src` del JPG/PNG original.
- La imagen LCP de cada página (hero, BeforeAfter de Laboratorio, bolsa inicial de Café,
  foto de Nosotros) va con `loading="eager"` y `fetchpriority="high"`; el resto, `lazy`.
- `width` y `height` siempre presentes.

---

## 7. Lo que no se hace

- Degradados morados o decorativos, glassmorphism, tarjetas muy redondeadas con sombra difusa genérica
  (las sombras de sticker son sólidas y en tinta o lima).
- Volver al marrón como color dominante: el café queda en las fotos, el logo y la edición Robusta.
- Inter, Roboto o una cuarta familia.
- Más de un acento itálico por titular; titulares de una palabra por línea.
- Texto crema o blanco sobre el celeste Floral; `#B34B28` para texto menor de 18 px sobre crema.
- Cifras, testimonios, precios o aliados inventados (marcar `TODO:`).
- Popups, intros repetidas, bloqueo de scroll, animaciones sin respetar `prefers-reduced-motion`.

---

## 8. Ubicación

El mapa usa el punto que envió Eduardo (7 dic 2026): **CAPISAM · Moyobamba 22001 · plus code
X23G+PQ Moyobamba** = `-6.0455625, -76.9829375`. La dirección escrita del pie sigue marcada
«por confirmar» hasta que se valide.
