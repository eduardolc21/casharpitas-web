# Inventario de activos — Casharpitas

> Hecho por A0 (Líder) el 2026-12-06. Fuente: carpeta del cliente copiada sin cambios a `assets/originales/` (262 MB, 137 archivos).
> `assets/originales/` **no está en git** (repo público). Si trabajas en un worktree, lee los archivos en la ruta absoluta:
> `/run/media/eduardo/DONGWON/Ubuntu_shared/Trabajos/Webs/casharpitas-web/assets/originales/`
>
> Reglas que aplican a todo el equipo:
> - A la web solo entran **versiones optimizadas** (AVIF/WebP, video comprimido). Nunca se editan ni se suben los originales.
> - Los `.heic`, `.HEIC`, `.MOV` y `.mp4` se convierten al optimizar, a una carpeta nueva, nunca sobre el original.
> - `Fakes/` = imágenes de internet, bancos o IA: **no se usan en la web**, solo como referencia de estilo.
> - Archivos **generados con IA** (marcados 🤖 abajo): **aprobados para la demo** por Eduardo (6 dic). Se mantienen marcados para cambiarlos por fotos reales antes del lanzamiento.
> - Nada de cifras, testimonios ni aliados que no estén aquí verificados.

## 1. Productos — Perro Bravo (5 ediciones)

Fuente principal: `Catálogo/Catalogo cafes perro bravo.pdf` (1 página A4, "Cinco ediciones. Un origen.", Café tostado · 250 g, "Envíos a todo el Perú · Pedidos directos").
Las notas en taza se leyeron en las etiquetas que trae el propio PDF (imágenes de bolsa embebidas). Colores muestreados de esas etiquetas (banda superior / fondo de la ficha).

| Edición | Variedad / tipo | Notas en taza (etiqueta) | Precio | Color banda / ficha | Imagen |
|---|---|---|---|---|---|
| Old Times | Blend Caturra y Timor | chocolate · panela · toffee | S/ 25.00 | `#B34B28` / `#F9EBDD` | bolsa en el PDF; mockup IA 🤖 `Catálogo/Dos ediciones de café Perro Bravo.png` |
| Floral | Geisha | jazmín · hierba luisa · miel silvestre · bayas · acidez a pomarrosa | S/ 50.00 | `#A8CDE4` (texto `#1D3B57`) / `#EBF2F6` | bolsa en el PDF; mockup IA 🤖 `Catálogo/Dos cafés_ Funky y Floral.png` |
| Funky | Marshell | aguaymanto · mandarina · frutos rojos · piña · nibs de cacao | S/ 40.00 | `#23644D` / `#ECEFE1` | bolsa en el PDF; mockup IA 🤖 `Catálogo/Dos cafés_ Funky y Floral.png` |
| Mieles Negras | **Pache** (proceso Honey). La etiqueta dice "Pache · Castillo Tambo" | taperibá · algarrobina · dátiles · té negro | S/ 40.00 | `#642D4D` / `#F2E6ED` | bolsa en el PDF; mockup IA 🤖 `Catálogo/Dos ediciones de café Perro Bravo.png` |
| Robusta | Café robusta | notas tostadas · chocolate negro · malta · madera. Cuerpo: denso. Posgusto: largo | S/ 35.00 | `#2E2621` (logo y texto `#F1C697`) / `#F1E8DD` | bolsa en el PDF; mockup IA 🤖 `Catálogo/Bolsa Hefesto de café tostado.png` (ver nota) |

Todas: origen San Martín, 250 g, café tostado. Etiquetas: "Envasado por Línea Verde Remasa S.A.C.", R. S.: Q0008221N/UAEPLN · Q0219921N/UAEPLN (leído en el mockup Hefesto).

Notas y dudas:
- **Hefesto:** `Bolsa Hefesto de café tostado.png` es un mockup generado con ChatGPT (credenciales C2PA de OpenAI) de una bolsa negra "HEFESTO", variedad Robusta, notas "nueces tostadas · chocolate negro · malta · madera". Parece un nombre anterior (o alternativo) de la edición Robusta. Eduardo confirmó (6 dic): la edición se llama **Robusta**.
- **Mieles Negras:** "Honey" es el proceso (miel), no la variedad. Eduardo confirmó (6 dic): variedad **Pache**, proceso Honey.
- Las 3 imágenes de `Catálogo/*.png` son **mockups IA** 🤖 (C2PA: ChatGPT / OpenAI), no fotos reales de la bolsa. Las bolsas del PDF también parecen renders de bolsa genérica. **TODO:** fotos reales de producto (o aprobación para usar los mockups).
- Tipografía de las etiquetas: título de edición en grotesca condensada bold (tipo Helvetica/Arial Condensed), "PERRO BRAVO" en grotesca extendida bold, textos en Noto Sans (el PDF del catálogo incrusta NotoSans Regular/Bold). A3 confirma y propone equivalentes libres.
- Logo Perro Bravo (cara de perro): solo como imagen pequeña dentro del PDF (`pdfimages`, 304×262 px con máscara). **TODO:** vector del logo Perro Bravo.

### 1.1 Imágenes de producto para la web (Eduardo, 6 dic: "las bolsas están en la ruta")
No hay fotos reales de bolsa; se usan las de `Catálogo/`:
- **Bolsas extraídas del PDF**, con fondo transparente, 660×940: `assets/extraidos/bolsas-catalogo/bolsa-{old-times,floral,funky,mieles-negras,robusta}.png`, más `logo-perro-bravo.png` (304×262, raster). Son buenas para la grilla de ediciones y las fichas. Están en local, fuera de git; ruta absoluta: `/run/media/eduardo/DONGWON/Ubuntu_shared/Trabajos/Webs/casharpitas-web/assets/extraidos/bolsas-catalogo/`.
- **Mockups IA** de bolsa negra sobre fondo terracota (1536×1024): Funky+Floral y Old Times+Mieles Negras. Sirven para hero o banners de Café.
- ⚠️ El mockup "Hefesto" dice HEFESTO en la etiqueta: **no se usa para Robusta**, porque mostraría otro nombre.
- Para el exploded view faltan grano tostado y grano oro reales. Hay cerezas en `FINCAS/` y café verde en algunas fotos de Laboratorio.

## 2. Contactos encontrados (de Perro Bravo, NO confirmados para la escuela)

Del catálogo: Instagram **@perrobravofarm** · WhatsApp **986 429 960** · correo **infoperrobravo@gmail.com** · lema "Cultivamos café. Promovemos cultura cafetera." · marca "Perro Bravo Farm, café de San Martín, Perú".
**Confirmado por Eduardo (6 dic): valen para todo el sitio**, incluidos Contacto e inscripciones.

## 3. Textos de marca

`Casharpitas , poco floro, mas acción, mas café. (1).pdf` — 8 páginas (Word). Es un documento de preguntas y respuestas con mucho texto aprovechable (A1 lo usa como fuente principal):
- **Origen e historia:** "Somos hijos de productores de café…", la frase "si no estudias, terminarás cultivando café", 8 brechas de la región, 5 transformaciones, cierre "el café nunca fue el problema. La mirada que teníamos sobre él, sí."
- **Significado del nombre:** "Casharpitas" = regionalismo para el café de descarte (granos brocados, flotadores…); es una ironía contra la mirada purista. "Ningún café merece llamarse malo." / "La calidad no empieza en la taza, empieza en la finca y en las manos del productor."
- **Formación:** instructores autorizados SCA para Q Grader, Sensory Professional, CVA for Cuppers, Introduction to Coffee; Jens, docente autorizado en Postcosecha por CQI (graduado en Colombia). Certificaciones: Licencia Q Grader, Sensory Professional, Q Processing Professional (CQI), Roasting Professional, Brewing Intermediate, Barista Intermediate.
- **Cultura de la calidad** (8 prácticas) y **visión** (escuela de catación y barismo **"Café del Huerto"**, laboratorio de uso gratuito, competencias, centro de procesamiento, cooperativismo).
- **Impacto** (cualitativo: caminos, viviendas, aguas mieles, relevo generacional, Taza de Excelencia, mujeres catadoras, primeras certificaciones en Moyobamba).
- **Logros con cifra (dichos por el cliente en su documento):** 150 productores de CAPISAM asesorados ad honorem; 8 jóvenes formados en catación y barismo que hoy trabajan en el sector; primera clasificación a Taza de Excelencia desde la zona; primer concurso de catadores de San Martín; primeras certificaciones oficiales SCA en Moyobamba; un alumno 3.er lugar en concurso regional de catadores; Leslie Guerra ganó un torneo macrorregional de filtrados en Cajamarca; parcela demostrativa **Casharpitas Farm**.
- **Equipo (5 personas):** Leslie Guerra (CEO, catadora Q y barista, lic. en Negocios Internacionales); Elizabeth Mesía (administración); Jens (fundador, ing. agroforestal); Keys (fundador, ing. en conservación de suelos y agua); Tito "el moyobambino" (ing. en industrias alimentarias). Apellidos de Jens, Keys y Tito: **TODO**.
- **Pedido a importadores/tostadores** (7 puntos): útil para Laboratorio / B2B. Usa el nombre "Corporación Casharpitas".

Dudas para A1 (no inventar):
- La lista de cursos del brief (Barista Skills, Coffee Cupping, Roasting, Green Coffee, Brewing) **no coincide** con la del PDF (Q Grader, Sensory Professional, CVA for Cuppers, Introduction to Coffee). **TODO:** Eduardo confirma la lista final. Ojo: Q Grader es un programa de CQI, no de SCA; no publicar "SCA Q Grader" sin confirmar.
- Las cifras del PDF (150, 8, 3.er lugar) son declaraciones del cliente: se pueden usar tal cual, sin redondear ni "+". Ver §8 sobre las cifras de los mockups.
- "Café del Huerto": ¿nombre de la escuela, de un aliado o de otra marca? Aparece en banners de las fotos de Escuela. **TODO.**

## 4. Logos

| Archivo | Tamaño | Qué es | Veredicto |
|---|---|---|---|
| `Logo_Casharpitas.png` | 1304×1233, fondo transparente | Caminante con mochila y moka + "CASHARPITAS" en texto oscuro | **Mejor PNG.** Usar como fuente raster. |
| `Logo CASHARPITAS.png` | 627×593, transparente | Mismo logo, menor resolución | Descartar (duplicado de menor calidad). |
| `Untitled-1.png` | 461×592, transparente | Mismo dibujo con "CASHARPITAS" en **blanco** | Versión para fondos oscuros, pero baja resolución. |
| `WhatsApp Image 2026-02-09 at 15.56.47.jpeg` | 640×640 JPEG | Versión original con moka **azul/gris** | Solo referencia (comprimido, fondo blanco). |
| `WhatsApp Image 2026-02-09 at 15.56.47.ai` | 640×640 pt, Illustrator 30.2 | **Vector**: 233 trazados, 5 colores planos, sin imágenes incrustadas ni fuentes | **Sirve como vector** (exportable a SVG, ~180 KB sin optimizar). Es un *calco automático* (Image Trace) del dibujo: bordes algo irregulares al ampliar, el texto "CASHARPITAS" también está trazado. Válido para web e impresión media; para gran formato conviene redibujarlo. |

Colores del logo (del .ai): marrón oscuro `#513A22`, `#41362A`, `#3A2D1D`; marrón medio `#794920`; beige `#C6A87F`.
Recomendación: A3 exporta el `.ai` a SVG optimizado (SVGO) para el header, y crea la versión clara para fondos oscuros desde el mismo vector.
**TODO:** ¿existe un logo de Casharpitas solo con texto o isotipo? ¿El logo Perro Bravo en vector?

## 5. Tipografías

No hay archivos de fuentes en la carpeta. Encontrado:
- Catálogo PDF: Noto Sans (Regular/Bold) + Helvetica.
- PDF de marca y .docx: Aptos, Arial, Times (fuentes de Office, no son de marca).
- Etiquetas: grotesca condensada bold para el nombre de edición; grotesca extendida bold para "PERRO BRAVO".
→ A3 define el sistema (máx. 3 familias libres).

## 6. Fotos (reales, del cliente)

Todas son fotos de celular. Prioridad: **`Fotos/Selección/`** (preselección de Eduardo) para hero y portadas.

### 6.1 `Fotos/Selección/` (13) — hero y portadas
| Archivo | Tamaño | Contenido | Uso sugerido |
|---|---|---|---|
| IMG 17.jpg | 4032×3024 | Grupo frente a camas de secado, montañas | Hero Inicio / Laboratorio (postcosecha) |
| IMG 23.jpg | 4000×3000 | Sala de cata con ladrillo, grupo catando | Portada Laboratorio o Escuela |
| IMG 16.jpg | 3000×4000 | Manos con cerezas maduras | Hero móvil / Café / Exploded view (cereza) |
| IMG 06.jpg | 3024×4032 | Cafetería-aula con mural, alumnos | Portada Escuela (vertical) |
| IMG 16.jpeg | 2334×3112 | Joven catando (sudadera gris) | Escuela |
| IMG 19.jpg | 3000×4000 | Alumnas en barra verde, catación | Escuela |
| IMG 13.jpg | 1200×1600 | Mesa de cata, tazas azules | Laboratorio |
| IMG 09.jpg | 1600×1204 | Familia de productores con muestras de café verde | Laboratorio / Nosotros (mujeres y familia) |
| IMG 08.jpg | 1280×960 | Cata en mesa larga | Laboratorio |
| IMG 05.jpg | 1623×913 | Grupo de alumnos con mandil tras la cata | Escuela / Nosotros |
| IMG 15.jpg | **685×913** | Productor cosechando, cesto amarillo | Baja resolución: solo tamaño pequeño |
| 🤖 Gemini_Generated_Image_5c344z5c344z5c34.png | 2752×1536 | **IA (Google Gemini, C2PA)**: versión ampliada/recompuesta de IMG 15 | **No usar sin aprobación** |
| 🤖 Gemini_Generated_Image_mrd2xqmrd2xqmrd2.png | 2730×1536 | **IA (Gemini)**: versión ampliada/retocada de IMG 05 | **No usar sin aprobación** |

### 6.2 Resto de carpetas, repartidas por página
| Carpeta | N.º | Contenido | Página | Destacadas |
|---|---|---|---|---|
| `CURSOS/` | 20 (3 heic) | Aulas, clases teóricas, barismo con V60/Chemex, cata al aire libre; mandiles "San Martín Región" | **Escuela** | IMG 12/13/14/15/17.jpeg (retratos verticales 2.7K de barismo, muy buenos para el image accordion); IMG 02, 05, 11, 19 |
| `ESCUELA DE CATACIÓN Y BARISMO/` | 12 fotos + 5 videos | Cata con jóvenes, banner "Café del Huerto", clases con proyector, grupo final | **Escuela** (y Nosotros) | IMG 13 (grupo con mandiles), IMG 02, 03, 06 (análisis de café verde) |
| `ASISTENCIA TECNICA A COOPERATIVAS/` | 21 (6 heic/HEIC, 4 png) | Talleres con productores en almacenes y fincas, cata con cooperativas, análisis de café verde | **Laboratorio** (B2B) | IMG 02, 18 (4000×3000), 10/11/12 (heic 4K), 03 y 20 (mujeres productoras con muestras) |
| `EVENTOS/` | 25 (16 heic/HEIC) | Ferias con stand (Mercado/ferias regionales), barras de café, premiación, actividad navideña con niños | **Nosotros** (logros, comunidad) / galería | IMG 01 (premiación con trofeo), IMG 03, 09 (stand), 21–25 (navidad con hijos de productores) |
| `FINCAS/` | 21 | Cafetales, cerezas maduras en rama, productores en finca, grupo en la finca | **Café**, **Nosotros**, Laboratorio | IMG 17 (grupo en finca, 4000×3000), 18–22 (3000×4000), 07, 12–14 (cerezas, baja res. 685×913) |
| 🤖 `Fotos/Gemini_Generated_Image_g4hk5zg4hk5zg4hk.png` | 1 | **IA (Gemini)**: retrato recortado de un joven con gorra naranja y mandil | Posible foto de equipo **retocada con IA**: no usar sin aprobación; ¿quién es? |

Cuidados:
- Muchas fotos muestran **menores de edad** (actividad navideña, algunos alumnos) y personas identificables: **TODO:** Eduardo confirma que hay permiso de uso de imagen.
- En algunas fotos aparecen logos de terceros (instituciones públicas en stands de ferias, banner "Café del Huerto", "Agri Terra", "Dolphin"): no los usamos como "aliados" sin confirmación.
- Faltan **fotos individuales del equipo** (retratos) para Nosotros. **TODO.**
- Producto: se usan las bolsas de `Catálogo/` (ver §1.1). Faltan **taza, grano tostado y grano oro** para el exploded view. **TODO.**

## 7. Videos

| Archivo | Duración | Resolución | Contenido | Uso |
|---|---|---|---|---|
| `ESCUELA…/VIDEO 01.MOV` | 10 s | 1920×1080 horizontal, 30 fps | Cata con cucharas (slurp) en la mesa | Fondo/loop en Escuela o Laboratorio |
| `ESCUELA…/VIDEO 02.mp4` | 7,5 s | 720×1280 vertical | Alumnos tomando notas en la cata | Detalle móvil |
| `ESCUELA…/VIDEO 03.MOV` | 6,3 s | 1920×1080 con rotación → vertical, ~210 fps (cámara lenta) | Café molido cayendo del molino | Muy bueno para microloop (Café/Escuela) |
| `ESCUELA…/VIDEO 04.MOV` | 17 s | vertical | Vertido de leche (latte art) | Escuela, barismo |
| `ESCUELA…/VIDEO 05.MOV` | 14 s | vertical | Alumna haciendo latte art | Escuela, barismo |
| `Fakes/Creación_de_Video_Hero_para_Café_Descafeinado.mp4` | 8 s | 1280×720 | Granos tostados (video IA/stock) | **No se usa** (solo referencia) |

Conversión: a MP4 H.264 + WebM/AV1, sin audio, ≤ 1,5 MB por loop, con póster AVIF. **Nota:** este equipo no tiene `ffmpeg` instalado (solo GStreamer); A5 debe instalarlo o usar otra vía. **TODO.**

## 8. Notas de diseño del cliente y referencias

Ver `docs/referencias-cliente.md` (capturas extraídas de `INICIO.docx`, `Layout_Final.docx` y `Casharpitas_web.docx`, y sus enlaces).
Importante: el mockup `layout-final-image2.png` muestra **"500+ profesionales capacitados · 25+ cursos · 200+ lotes evaluados"**. Son cifras de maqueta, **no verificadas**: no se usan. Lo mismo con las duraciones de cursos del mockup (3 días, 2–3 días…): **TODO** confirmar.

## 9. `Fakes/` — solo referencia de estilo (no se usan)

| Archivo | Qué es |
|---|---|
| `Fakes.jpg` | Foto de banco: amigos en cafetería (es la del hero de su mockup) |
| `coffe machine.jpg` | Foto de banco: cafetera automática |
| `IMA_BLOG_AGR_CoatzaDrone_Coffee_Use_Case_2.jpg` | Foto de internet: cafetal con montañas (blog de drones, México) |
| `pandilla-moyobambina-danza-1-1024x748.jpg` | Foto de internet: danza "Pandilla moyobambina" (referencia de identidad regional) |
| `roasted-coffee-beans-background-free-photo.jpg` | Foto de banco: granos tostados |
| `Creación_de_Video_Hero_para_Café_Descafeinado.mp4` | Video de granos (IA/stock) |

## 10. Lo que falta (pendientes del cliente)

- TODO: confirmar si WhatsApp 986 429 960, infoperrobravo@gmail.com e @perrobravofarm valen para Casharpitas; si no, sus datos propios (WhatsApp, correo, Instagram/Facebook/TikTok).
- TODO: dirección o ubicación en Moyobamba para el mapa.
- TODO: lista final de cursos (brief vs PDF), con nivel, duración y modalidad.
- TODO: ¿Robusta o Hefesto? Variedad de Mieles Negras (Pache · Castillo Tambo, proceso Honey).
- TODO: fotos reales de las bolsas Perro Bravo y de grano (tostado, oro, cereza) para el exploded view.
- TODO: retratos del equipo y apellidos de Jens, Keys y Tito.
- TODO: permisos de uso de imagen (sobre todo de menores).
- TODO: uso de las imágenes IA (Gemini y mockups ChatGPT).
- TODO: logo Perro Bravo en vector; versión horizontal/isotipo del logo Casharpitas.
- TODO: testimonios reales con permiso (si no hay, esa sección no se muestra).
- TODO: qué es "Café del Huerto" y si hay aliados que se puedan nombrar (CAPISAM aparece en el PDF de marca).
