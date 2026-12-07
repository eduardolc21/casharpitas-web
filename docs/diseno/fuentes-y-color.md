# Fuentes de las etiquetas, propuesta tipográfica y color (fase 1, A3)

## 1. Qué fuentes usan las etiquetas Perro Bravo

No hay archivos fuente de las etiquetas. Lo que se pudo verificar:

| Elemento | Cómo se identificó | Fuente |
|---|---|---|
| Textos del catálogo PDF (encabezado, precios, contacto) | `pdffonts` | **Noto Sans** Regular y Bold (incrustadas) + Helvetica (no incrustada) |
| Nombre de edición en la etiqueta ("OLD TIMES", "ROBUSTA") | Visual, ampliando la bolsa del PDF (raster 660×940) | Grotesca **condensada bold** tipo **Helvetica Condensed Bold / Arial Narrow Bold**: «R» de pierna recta, «S» de terminales horizontales, «M» de vértice en la línea base |
| "PERRO BRAVO" | Visual | Grotesca **extendida black** tipo **Arial Black / Helvetica Extended Heavy** (o Arial Bold estirada en horizontal) |
| "CAFÉ TOSTADO", "NOTAS EN TAZA", ficha | Visual | Humanista tipo **Noto Sans / Open Sans**, en mayúsculas espaciadas |

Las bolsas del catálogo son renders (no hay foto ni arte final), así que la identificación es por parecido, no exacta. **TODO:** si el diseñador de las etiquetas tiene el `.ai` o el `.pdf` de imprenta, confirmar los nombres exactos.

Equivalente libre: **Archivo** (Google Fonts, OFL, variable con ancho 62–125 y peso 100–900). Una sola familia reproduce las dos voces de la etiqueta: ancho 62 / peso 800 ≈ "OLD TIMES"; ancho 125 / peso 900 ≈ "PERRO BRAVO".

## 2. Las dos propuestas (máx. 3 familias; todas con licencia web libre, variables y con acentos y ñ)

| | Display | Texto | Mono | Acento itálico |
|---|---|---|---|---|
| **A — Etiqueta** | Archivo, ancho 62, peso 800 | Archivo, ancho 100 | Martian Mono (ancho 75–112,5) | Instrument Serif itálica |
| **B — Laboratorio editorial** | Bricolage Grotesque, ancho 75, opsz 96, peso 700 | Newsreader (opsz, peso) | Geist Mono | Newsreader itálica (misma familia del texto) |

Nota de conteo: A usa **Archivo + Instrument Serif + Martian Mono** = 3 familias (Archivo hace de display y de texto). B usa **Bricolage + Newsreader + Geist Mono** = 3.
Ninguna es de Grain & Grains (Fraunces, JetBrains Mono, Montserrat, Futura) ni de la web actual (Anton, Lora, Inter Tight, Manrope, Inter).
Instrument Serif no es variable (solo 400 redonda e itálica): pesa poco y solo se usa en palabras sueltas.

Escala fluida (360 → 1440 px), en las dos:
- Texto base: `clamp(1rem, 0.9583rem + 0.1852vw, 1.125rem)` = 16 → 18 px, interlineado 1,55 (A) / 1,6 (B).
- Display hero: A 56 → 176 px; B 52 → 144 px. Interlineado 0,92–0,95.
- H2: A 40 → 88 px; B 36 → 72 px.

## 3. Color

Base: crema `#F6EEE3` (B usa papel `#FBF7F1`) y café oscuro `#2B1F17` para texto; secundario `#5C4A3A`.
Verde de acento = **verde Funky `#23644D`**: el cliente usa verde en sus maquetas ("San Martín", botones) y así no se inventa un color fuera de las etiquetas. Sirve para el botón de WhatsApp y el acento en itálica.

Temas por edición (fondo de ficha / banda / texto):

| Edición | Banda | Sobre banda | Ficha | Texto en ficha |
|---|---|---|---|---|
| Old Times | `#B34B28` | `#F9EBDD` | `#F9EBDD` | `#9A3E1F` (oscurecido, ver abajo) |
| Floral | `#A8CDE4` | `#1D3B57` | `#EBF2F6` | `#1D3B57` |
| Funky | `#23644D` | `#ECEFE1` | `#ECEFE1` | `#23644D` |
| Mieles Negras | `#642D4D` | `#F2E6ED` | `#F2E6ED` | `#642D4D` |
| Robusta | `#2E2621` | `#F1C697` | `#F1E8DD` | `#2E2621` |

### Contraste (WCAG 2.x, calculado con la fórmula de luminancia relativa)

| Par (texto / fondo) | Ratio | Veredicto |
|---|---|---|
| `#2B1F17` / `#F6EEE3` | 13,93 | AAA |
| `#2B1F17` / `#FBF7F1` | 15,01 | AAA |
| `#5C4A3A` / `#F6EEE3` | 7,32 | AAA |
| `#B34B28` / `#F9EBDD` | 4,54 | AA justo: solo titulares o texto ≥ 18 px bold |
| `#9A3E1F` / `#F9EBDD` | 5,82 | AA: texto chico de Old Times |
| `#B34B28` / `#F6EEE3` | 4,62 | AA |
| `#FFFFFF` / `#B34B28` | 5,31 | AA |
| `#1D3B57` / `#A8CDE4` | 6,90 | AA |
| `#1D3B57` / `#EBF2F6` | 10,23 | AAA |
| `#ECEFE1` / `#23644D` | 6,00 | AA |
| `#23644D` / `#F6EEE3` | 6,08 | AA |
| `#F6EEE3` / `#23644D` | 6,08 | AA |
| `#642D4D` / `#F2E6ED` | 8,55 | AAA |
| `#F1C697` / `#2E2621` | 9,37 | AAA |
| `#2E2621` / `#F1E8DD` | 12,24 | AAA |
| `#2B1F17` / `#A8CDE4` | 9,55 | AAA |

Regla: el celeste Floral `#A8CDE4` **nunca** lleva texto crema o blanco encima; siempre `#1D3B57` o el café oscuro.

## 4. Logo
- `logo/casharpitas.svg` y `logo/casharpitas-claro.svg`: exportados del `.ai` (calco automático) con `pdftocairo -svg`; colores pasados a hex y coordenadas redondeadas a 1 decimal (93 KB). La versión clara cambia los tres marrones oscuros por crema `#F6EEE3` y el marrón medio por beige `#C6A87F`: funciona sobre café y terracota, pero la cara y la barba quedan muy claras. **Provisional** hasta tener un redibujo.
- No se pudo pasar por SVGO (npx bloqueado en este entorno): **TODO** A5 optimiza en el build.
- `logo/perro-bravo-mascara.png`: logo Perro Bravo del catálogo PDF (304×262 con su máscara alfa). En las direcciones se usa como `mask-image` para pintarlo del color de cada edición. El redibujo en SVG (permitido como DEMO) queda para la fase 2.
