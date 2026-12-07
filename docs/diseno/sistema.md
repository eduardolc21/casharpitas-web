# Sistema de diseño — Casharpitas (fase 2)

> **Actualización 7 dic 2026 (rediseño fase 4):** el resumen vigente está en `DESIGN.md` (raíz). Cambios: radios más contenidos (`--radio-md` 6→10 px, `--radio-lg` 10→14 px), titulares con `text-wrap: balance`, cifras tabulares (`.cifra`), respaldos de fuente con `size-adjust` y listas de servicios/pasos/cifras como índice editorial en vez de tarjetas.

Dirección aprobada en la Puerta 1: **A «Etiqueta»** + foto a sangre y alternancia papel/foto de B.
Fuente de verdad: `src/styles/tokens.css`. Referencia visual: `docs/diseno/direccion-A.html` (y B para la foto a sangre).
Contrastes y origen de los colores: `docs/diseno/fuentes-y-color.md`.

## 1. Cómo se usa

- `tokens.css` se importa en `src/layouts/global.css` debajo de `@import 'tailwindcss'` (A5).
- Las variables fuente tienen nombres propios: `--paleta-*`, `--familia-*`, `--texto-*`, `--espacio-*`, `--radio-*`, `--sombra-*`, `--duracion-*`, `--curva-*`, `--tema-*`.
- Tailwind las expone como utilidades: `bg-crema`, `text-cafe`, `bg-tema-acento`, `text-tema-sobre-acento`, `font-display`, `font-acento`, `font-mono`, `text-hero`, `text-h2`, `text-mono`, `p-xl`, `gap-md`, `rounded-md`, `rounded-pildora`, `shadow-md`, `ease-salida`, `ease-rebote`…
- El ancho de Archivo no tiene utilidad en Tailwind: usar `font-stretch: var(--ancho-condensado)` (o la clase arbitraria `[font-stretch:62%]`).
- Precargar solo `fonts/archivo-latin.woff2` (con `withBase()`).

## 2. Tipografía (3 familias, ni una más)

| Estilo | Receta | Cuándo |
|---|---|---|
| **Titular** (hero, h1, h2) | Archivo · `font-stretch: 62%` · peso 800 · MAYÚSCULAS · `line-height: .92` · `letter-spacing: -.01em` | Todo titular. Cortos: 2–8 palabras. |
| **Acento** | Instrument Serif **itálica** · minúsculas · mismo tamaño que el titular × 0,82 aprox. · color `--tema-texto` o `--paleta-verde` | 1–3 palabras dentro de un titular («desde la finca», «Un origen.»). Notas de taza en las bandas de edición. |
| **Marca** | Archivo · `font-stretch: 125%` · peso 900 · MAYÚSCULAS · `letter-spacing: .02em` | Solo «PERRO BRAVO» y, si hace falta, «CASHARPITAS» en texto. |
| **Semi** (lema, precio, h3) | Archivo · `font-stretch: 75%` · peso 800 | «Poco floro, más acción, más café.», precios, nombres de curso. |
| **Texto** | Archivo · ancho 100 · peso 400 · `--texto-base` (16→18 px) · `line-height: 1.55` · máx. `62ch` | Párrafos. Entradillas con `--texto-lead`. |
| **Dato (mono)** | Martian Mono · `font-stretch: 87.5%` · `--texto-mono` (11→13 px) · MAYÚSCULAS · `letter-spacing: .04em` | Rótulos de ficha (ORIGEN, VARIEDAD, NOTAS EN TAZA), cejas sobre titulares, pies de foto, chips. |
| **Botón** | Archivo · ancho 100 · peso 700 · MAYÚSCULAS · `letter-spacing: .04em` · ~15 px | Todos los botones. |

Escala: `--texto-hero` 56→176 px (solo Inicio) · `--texto-h1` 48→108 · `--texto-h2` 40→76 · `--texto-h3` 24→36 · `--texto-lead` 18→24 · `--texto-base` 16→18 · `--texto-mono` 11→13.

## 3. Color

- **Base:** fondo `--paleta-crema`; secciones alternas en `--paleta-papel` (de B) o `--paleta-crema-2`; texto `--paleta-cafe`; secundario `--paleta-cafe-2`.
- **Verde** `--paleta-verde` (= Funky): botón WhatsApp (CTA principal en Laboratorio y Café), acento itálico de marca, foco.
- **Temas** con `data-tema="…"` en `<body>`, `<section>` o tarjeta. Cada tema define 4 variables:

| `data-tema` | `--tema-fondo` | `--tema-texto` | `--tema-acento` | `--tema-sobre-acento` |
|---|---|---|---|---|
| `old-times` | #F9EBDD | #9A3E1F | #B34B28 | #F9EBDD |
| `floral` | #EBF2F6 | #1D3B57 | #A8CDE4 | #1D3B57 |
| `funky` | #ECEFE1 | #23644D | #23644D | #ECEFE1 |
| `mieles-negras` | #F2E6ED | #642D4D | #642D4D | #F2E6ED |
| `robusta` | #F1E8DD | #2E2621 | #2E2621 | #F1C697 |
| `papel` | #FBF7F1 | #2B1F17 | #2B1F17 | #F6EEE3 |
| `oscuro` | #2B1F17 | #F6EEE3 | #F1C697 | #2B1F17 |
| `verde` | #23644D | #F6EEE3 | #F1C697 | #2B1F17 |

  Pares válidos: `tema-texto` sobre `tema-fondo` y `tema-sobre-acento` sobre `tema-acento`. Todos pasan AA (ver ratios). Cruzarlos (p. ej. `tema-texto` sobre `tema-acento`) **no** está garantizado.
- **Estados:** foco = anillo de 3 px `--paleta-foco` con 3 px de separación (en temas oscuros pasa a oro solo); error `--paleta-error` (#A3261B, 6,41 sobre crema) con ícono y texto, nunca solo color; desactivado = opacidad `--opacidad-desactivado` + `cursor: not-allowed`; aviso/`TODO` = fondo oro, texto café.

## 4. Componentes base (recetas)

- **Banda de etiqueta:** bloque `bg-tema-acento text-tema-sobre-acento` con el perro (`perro-bravo.svg`, `currentColor`) + «PERRO BRAVO» en estilo Marca + «CAFÉ TOSTADO · 250 G» en mono. Es la firma visual: header de Café, ficha de producto, bandas de las 5 ediciones.
- **Ficha técnica:** `bg-tema-fondo`, `rounded-md`, `shadow-md`; banda arriba; nombre de edición en Titular color `tema-texto`; datos en `<dl>` de 2 columnas con regla fina `--paleta-linea` arriba de cada par; precio en Semi; botón WhatsApp.
- **Tarjeta de curso:** `data-tema="oscuro"`, `rounded-md`, chips mono con borde (`rounded-pildora`), nombre en Titular con una palabra en Acento oro, fila de datos mono (Duración · Modalidad · Precio «Consultar»), botón crema. Las 5 rutas de Escuela pueden usar un tema de edición cada una para distinguirse (sugerencia: Empieza aquí = `papel`, Barra = `old-times`, Cata = `floral`, Tueste y café verde = `funky`, A tu medida = `mieles-negras`); el color identifica la ruta, no dice nada del café.
- **Botones:** píldora, borde 2 px. Primario = `bg-cafe text-crema`. Secundario = borde café, fondo transparente. WhatsApp = `bg-verde` texto blanco (7,00). Sobre fondo oscuro, primario = crema con texto café. Área táctil mínima 44 px de alto. Hover: `translateY(-2px) scale(1.02)` con `--duracion-media` + `--curva-rebote`.
- **Foto a sangre (de B):** ancho completo, sin radio, altura `clamp(18rem, 55vw, 44rem)`, `object-fit: cover`; pie de foto en mono debajo, dentro del contenedor. Alternar: sección papel → foto a sangre → sección crema. Fotos dentro del contenedor: `rounded-lg`.
- **Cejas:** antes de cada titular, una línea mono (p. ej. «MOYOBAMBA · SAN MARTÍN · PERÚ»).
- **Layout:** contenedor `min(100% - 2 × --margen-lateral, --ancho-max)`; padding vertical de sección `--espacio-2xl`.

## 5. Motion (compartido con A4)

| Token | Valor | Para |
|---|---|---|
| `--duracion-instantanea` | 100 ms | hover de color |
| `--duracion-rapida` | 200 ms | pop-in de chips de notas |
| `--duracion-media` | 350 ms | overshoot de botones, cada mitad del flip |
| `--duracion-lenta` | 600 ms | cambio de tema, mask reveal |
| `--duracion-escena` | 900 ms | liquid transition, transición de página |
| `--duracion-dibujo` | 1600 ms | line draw de un tramo |
| `--escalonado` | 60 ms | stagger (palabras de kinetic typography, chips) |
| `--curva-salida` | `cubic-bezier(.22,1,.36,1)` | entradas y revelados |
| `--curva-entrada` | `cubic-bezier(.64,0,.78,0)` | salidas |
| `--curva-entrada-salida` | `cubic-bezier(.65,0,.35,1)` | escenas, liquid |
| `--curva-rebote` | `cubic-bezier(.34,1.56,.64,1)` | botones y CTA |

- En GSAP, leer los valores con `getComputedStyle(document.documentElement).getPropertyValue('--duracion-lenta')` (en ms) y pasar las curvas con `CustomEase` o sus equivalentes (`power3.out` ≈ salida, `power2.inOut` ≈ entrada-salida, `back.out(1.7)` ≈ rebote).
- Con `prefers-reduced-motion: reduce`, los tokens de duración valen **0 ms**: todo queda en su estado final sin animar.
- Liquid transition: anima de un `data-tema` al siguiente; el color que «se vierte» es `--tema-acento` de la edición entrante.

## 6. Logos

- `docs/diseno/logo/casharpitas.svg` (sobre claro) y `casharpitas-claro.svg` (sobre café, terracota, verde). 51 KB / 20 KB gzip, `viewBox` recortado al dibujo (467 × 599). Tamaño mínimo: 48 px de alto en header. A5 los copia a `src/assets/` o `public/`.
- `docs/diseno/logo/perro-bravo.svg` (**DEMO**, redibujo de A3): usa `currentColor`; el grano y el colmillo toman `--perro-fondo` (por defecto blanco). En una banda: `color: var(--tema-sobre-acento); --perro-fondo: var(--tema-acento)`.

## 7. Lo que no se hace

- No usar más de 3 familias ni la redonda de Instrument Serif. No poner párrafos en itálica ni en mono.
- No escribir texto crema o blanco sobre el celeste Floral (#A8CDE4).
- No usar `#B34B28` para texto menor de 18 px sobre crema: usar `--ed-old-times-texto` (#9A3E1F).
- No inventar colores fuera de las etiquetas y la base. No degradados, salvo el que haga el liquid transition.
- No usar más de un Acento por titular. No centrar párrafos largos.
- No mostrar marcas de terceros en las fotos de cabecera: IMG 17 tiene «ESENCIA AMAZÓNICA» en las camisas → recortar a las camas de secado y las montañas o usar otra (IMG 16 manos con cerezas, IMG 23 sala de cata).
- No animar sin respetar `prefers-reduced-motion`; no bloquear el scroll.
