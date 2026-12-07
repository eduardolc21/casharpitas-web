# Entrega A3 — Fase 1: fuentes, moodboard y 2 direcciones visuales

## 1. Qué hice
- Identifiqué las fuentes de las etiquetas Perro Bravo (pdffonts + lectura visual) y propuse Archivo (variable 62–125) como equivalente libre de las dos voces de la etiqueta.
- Moodboard de 15 referencias (4 del cliente, 8 cargadas en vivo, 3 de Awwwards/Coffee) con lo que se toma de cada una.
- Dos direcciones como páginas de muestra (hero, párrafo, ficha técnica, tarjeta de curso, botones, las 5 ediciones con su tema y tabla de contraste), con capturas desktop (1440) y móvil (390).
- Logo Casharpitas en SVG (oscuro y claro) desde el `.ai`; logo Perro Bravo como máscara coloreable.

## 2. Archivos
- `docs/diseno/direccion-A.html` — **A «Etiqueta»**: Archivo + Instrument Serif itálica + Martian Mono; bandas de color planas como las etiquetas.
- `docs/diseno/direccion-B.html` — **B «Laboratorio editorial»**: Bricolage Grotesque + Newsreader (texto e itálica) + Geist Mono; foto protagonista, mucho aire, fichas tipo hoja de laboratorio.
- `docs/diseno/capturas/direccion-{A,B}-{desktop,movil}.webp` — para la puerta 1.
- `docs/diseno/moodboard.md`, `docs/diseno/fuentes-y-color.md` (fuentes, escala, temas por edición, ratios de contraste).
- `docs/diseno/logo/` (casharpitas.svg, casharpitas-claro.svg, perro-bravo-mascara.png), `docs/diseno/img/` (4 fotos reales de Selección y 5 bolsas del catálogo, en WebP).

## 3. Decisiones y por qué
- Display condensada + serif itálica de acento en las dos (pedido del cliente: wimpdecaf, truus). A lo resuelve con 3 familias distintas; B usa la itálica de su serif de texto.
- Verde de acento = verde Funky `#23644D` (el cliente usa verde; así no se inventan colores fuera de las etiquetas).
- Old Times: `#B34B28` sobre su ficha da 4,54 (AA justo); para texto chico se usa `#9A3E1F` (5,82). Todos los pares documentados pasan AA.
- Fotos: solo reales de `Fotos/Selección/` (IMG 17, 23, 16, 13), sin menores en primer plano. Bolsas: renders del PDF (no se usó el mockup Hefesto).
- Datos simulados según `docs/datos-demo.md`, marcados con comentario `DEMO:` (cursos Sensory Professional y Q Arabica Grader; presentación y tueste en la ficha de B).
- Mi recomendación: **A** como base (nace del producto y tiene más carácter de marca), tomando de B la foto a sangre y la alternancia papel/foto.

## 4. Pendientes y TODO
- TODO: nombres exactos de las fuentes de las etiquetas (pedir el arte final al diseñador).
- TODO: SVGO del logo (npx bloqueado aquí; lo puede hacer A5 en el build). Versión clara del logo, provisional.
- Logo Perro Bravo en SVG redibujado (DEMO): fase 2.
- En las páginas de muestra las fuentes vienen de Google Fonts; en la fase 2 van en woff2 a `public/fonts/` con su licencia OFL.
- Dirección de Moyobamba: `TODO: confirmar` (en el pie).
- Fase 2: la foto del hero de A (IMG 17) muestra «ESENCIA AMAZÓNICA» en las camisas (marca de terceros). Reencuadrar o cambiar de foto (observación del Líder).

## 5. Qué necesito de quién
- **Eduardo (puerta 1):** elegir A o B (o A con elementos de B).
- **A0:** incluir las 4 capturas en `docs/entregas/puerta-1.md`.
- **A4:** los temas por edición (variables `--tema-*` en las dos páginas) son los que cambia el liquid transition.
