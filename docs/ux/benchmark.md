# Benchmark UX — Casharpitas

> A2 (Arquitecto UX), 2026-12-06. Solo ideas de estructura y conversión: **no se copian textos, diseño ni código** de ningún sitio.
> Método: lectura de la home y de 1–2 páginas internas de cada sitio (estructura de secciones, CTA, cómo presentan producto o curso, idioma). Algunas fichas internas devolvieron HTTP 429 y no se pudieron leer: se indica en cada caso.
> Sitios: la referencia del cliente (Grain & Grains), 6 sitios premiados en Awwwards *Food & Drink* (café, té, chocolate) y 2 de formación (Bettr Academy, premiada en Awwwards *Education*, y SCA Education, el estándar de los cursos que dicta Casharpitas).
> Awwwards no tiene ninguna escuela de café premiada en *Education*; Bettr Academy es la única academia de café que aparece.

## Resumen: 12 reglas que salen del benchmark

| # | Regla para Casharpitas | Sale de |
|---|---|---|
| 1 | **Sin intro, sin popups, sin modales al entrar.** El contenido es lo primero. | G&G (intro en cada página + 2 modales), Best Bean Best Cup (3 modales al entrar) |
| 2 | **El H1 dice qué es y dónde**, no un eslogan críptico. | Theobroma ("Pause mode: on…" no explica qué vende) |
| 3 | **Cada puerta, en el primer scroll.** El usuario que solo quiere comprar o inscribirse no atraviesa el manifiesto. | Binocle y Two Leaves (mucho texto de marca antes del catálogo), Delta (8 bloques de marca) |
| 4 | **CTA con verbo y destino** ("Pedir Old Times por WhatsApp"), nunca "Explorar", "Ver más" o `#`. | Delta ("Explore" ×3), Rye Island ("Preskúmať", "Zobraziť"), G&G (tarjetas "Quote now" con `href="#"`) |
| 5 | **Precio visible donde se decide** (S/ por bolsa en la tarjeta de café). En cursos, "Consultar" + WhatsApp a un toque. | Two Leaves, Theobroma, Rye Island (precio en tarjeta) vs Delta y SCA (sin precio, salen a otro sitio) |
| 6 | **No sacar al usuario del sitio para convertir** si se puede evitar; si se sale (WhatsApp), que el mensaje vaya prellenado con el producto o curso. | Delta ("Buy" a otra tienda), SCA y Bettr (inscripción en portal externo) |
| 7 | **Ficha técnica escaneable**: variedad, proceso, notas, cuerpo, peso, precio, en tarjeta con íconos. | Rye Island (ficha con íconos), Delta (escala sensorial), y la maqueta del cliente |
| 8 | **Guía de elección** ("¿cuál elijo?") por gusto, sin quiz pesado. | Delta (quiz de perfil), Bettr ("Find your path") |
| 9 | **Curso = nivel + duración + modalidad + certificación** de un vistazo, el mismo formato en todas las tarjetas. | SCA (Foundation/Intermediate/Professional), Bettr (filtros y etiquetas) |
| 10 | **Formulario con "¿en qué te ayudamos?"** que separa públicos (curso, lote, compra de café, otro) y precarga según la página de origen. | G&G (selector de tipo de consulta) |
| 11 | **Selector de idioma que conserva la página** (de `/es/cafe/floral/` a `/en/coffee/floral/`). | Delta (al cambiar idioma vuelve a la home) |
| 12 | **Nada de placeholders ni cifras sin verificar en producción** ("0", "XX,XXX", "+0", "No items found", "© 2025"). | SCA, Bettr, G&G, Two Leaves, Binocle |

---

## 1. Grain & Grains — grainngrains.org/en (referencia del cliente)
Café peruano de especialidad, B2B (café verde, cotización) y B2C (tienda de tostado). Next.js, 8 idiomas.

**Estructura**
- Menú: Our Coffee (colecciones, café verde, trazabilidad externa) · Sustainability · About (historia, cooperativa socia, presencia global, cadena de suministro) · Contact · selector "INT" de 8 idiomas. Botón flotante de WhatsApp con mensaje prellenado.
- Home: intro animada con "Skip intro" → hero con carrusel de latas → sostenibilidad → cooperativa socia → empresa familiar → logos de certificaciones → banda "Ready to source? / Get in touch" (repetida en todas las páginas) → banner de cupón → modal "Every cup counts" → carrito lateral.
- Café verde: cotización por grado ("Quote now") + descarga de informes de calidad.
- Historia: línea de tiempo de 4 hitos.
- Contacto: WhatsApp, teléfono y correo arriba; formulario con selector de tipo de consulta (general, cotización verde, cotización tostado, mayorista), volumen estimado, país, consentimiento.

**Qué hace bien**
- Doble canal claro: B2C compra directa, B2B cotiza.
- Banda CTA final repetida en cada página: siempre hay una salida a contacto.
- Formulario que clasifica la consulta y pide el dato clave del B2B (volumen).
- WhatsApp flotante con mensaje prellenado.
- Rutas con prefijo de idioma (`/en/…`).

**Errores a evitar** (coinciden con el brief)
- Intro que se repite en cada página y contador "00001 coffee farmers" antes del contenido.
- Dos modales promocionales encima de la home.
- Tarjetas "Quote now" que apuntan a `#`; "real-time pricing" en el H1 sin ningún precio visible.
- Nombres de menú que no coinciden con la URL ("Specialty green coffees" → `/shop`).

**Para Casharpitas:** banda CTA final por página (ya la pidió el cliente, `inicio-image12`), formulario con tipo de consulta, WhatsApp prellenado. Sin intro, sin modales, sin cupones flotando.

---

## 2. Delta Cafés — deltacafes.com/en (Awwwards SOTD + Developer Award, nov 2026)
Tostador portugués grande. Tiene **Barista Academy** y **Coffee Science Centre** dentro de "Coffee Culture".

**Estructura**
- Menú: marca/historia · Coffee Culture (ciclo del café, academia, centro de ciencia) · Products · Business Solutions · Sustainability · Journal · Quiz.
- Home: hero con 3 slides → carrusel de cafés por origen → historia "since 1961" → el viaje del café (origen, tueste, blend, cata) → academia y centro de ciencia → quiz "¿cuál es tu perfil?" → journal → sostenibilidad. Banda fija "¿Qué café es para ti? Haz el quiz".
- Ficha de café: formato, tazas por bolsa, barras de perfil (balance, acidez, intensidad, cuerpo, aroma), notas en porcentaje, guía de preparación, "Buy" (a tienda externa), productos relacionados.

**Qué hace bien**
- El recorrido "origen → tueste → cata" como estructura narrativa: encaja con "de la finca a la taza".
- Perfil sensorial comparable entre productos (mismas escalas).
- Guía de elección (quiz) para quien no sabe cuál comprar.
- Escuela y laboratorio dentro de la marca de café: muestra que las tres líneas conviven.

**Errores a evitar**
- Sin precio en la ficha y "Buy" que lleva a otro dominio.
- "Explore" repetido como CTA de tres bloques distintos.
- El selector de idioma manda a la home, no a la página equivalente.
- Hero en carrusel donde la segunda y tercera slide no tienen CTA.

**Para Casharpitas:** barras de perfil iguales para las 5 ediciones (cuerpo, acidez, dulzor) **solo si el cliente da los valores** (`TODO:`); si no, notas en chips. Guía "¿cuál elijo?" en 5 líneas, sin quiz.

---

## 3. Rye Island — ryeisland.com (Awwwards HM, mar 2026)
Tostador de especialidad en Eslovaquia; vende café, equipos, merch **y cursos/catas** ("Eventy: kurzy a degustácie").

**Estructura**
- Home: hero con titular + CTA "comprar café de especialidad" → carrusel de productos → 4 tarjetas de categoría (café, eventos/cursos, equipos, merch) → 4 pilares (origen, fincas, tueste, estándar) → historia → productos recomendados con precio "desde" → envíos y newsletter.
- Ficha de café: productor, notas arriba; variantes de peso con precio; ficha con íconos (variedad, proceso, secado, tueste, región, finca, altitud, cosecha); historia de la finca y del tostador; recetas por método.

**Qué hace bien**
- Una fila de **4 tarjetas de categoría** justo después del hero: es la idea de "puertas" aplicada a una tienda.
- Ficha técnica con íconos, muy escaneable, y precio por formato visible.
- Transparencia de cadena (finca → tueste) como argumento de venta.
- Cursos y catas como categoría hermana del café, no escondidos.

**Errores a evitar**
- CTA genéricos ("explorar", "ver") que no dicen la acción.
- Solo un idioma: excluye a quien no lee eslovaco.

**Para Casharpitas:** ficha de edición con íconos (variedad, proceso, origen, peso, notas) y la historia de la finca cuando haya datos. La fila de puertas va **dentro del primer viewport**, no después.

---

## 4. Best Bean Best Cup — bestbeanbestcup.com.au (Awwwards HM, ago 2026)
Tostador de café vietnamita (robusta) en Melbourne. Shopify. (La ficha de producto no se pudo leer: HTTP 429.)

**Estructura**
- Menú con mega-menú por tipo, por tueste y por método de preparación · Vietnamese coffee · About · Wholesale · News · Contact.
- Barra superior con el umbral de envío gratis.
- Al entrar: **3 modales** (club, aviso de envío, 15 % de descuento).
- Home: hero animado con letras que giran + "Scroll more" → carrusel de productos con "Add to cart" en la tarjeta → "más café" → vaso reutilizable → dónde encontrarnos.

**Qué hace bien**
- Compra desde la tarjeta, sin entrar a la ficha.
- Tarjeta con origen, especie (100 % robusta), notas y cuerpo: el robusta se vende con orgullo y con lenguaje de especialidad (útil para la edición Robusta de Perro Bravo).
- Filtros por método de preparación.

**Errores a evitar**
- Tres modales tapando la home.
- Hero animado que obliga a esperar o a hacer scroll para ver producto.
- 12 opciones de molienda en la tarjeta: sobrecarga de decisión.

**Para Casharpitas:** botón de pedido en la propia tarjeta de edición (etapa 1: WhatsApp; etapa 2: carrito en el mismo sitio). Molienda: máximo 2–3 opciones cuando el cliente las confirme (`TODO:`).

---

## 5. Café Binocle — cafebinocle.com (Awwwards HM, abr 2026)
Tostador en Quebec con suscripciones. (Las páginas internas devolvieron HTTP 429.)

**Estructura**
- Menú: suscripciones · nuestros cafés · misión · greenwashing · tienda · "En".
- Home: intro de misión → enlace a cafés (sin tarjetas) → misión + promo de suscripción → envío carbono neutro → manifiesto → colaboración con artistas → merch → newsletter y "dónde encontrarnos".

**Qué hace bien**
- Propuesta de valor diferencial y clara desde el primer bloque.
- Página propia para la postura de marca (misión, greenwashing): la historia tiene su lugar sin estorbar la compra.

**Errores a evitar**
- La home no muestra ningún producto ni precio.
- Mucho manifiesto antes del catálogo.
- Año de copyright desactualizado.

**Para Casharpitas:** la historia ("si no estudias, terminarás cultivando café") va **después** de las puertas y tiene su página (Nosotros). El año del pie se genera automáticamente.

---

## 6. Two Leaves and a Bud — twoleavestea.com (Awwwards HM, abr 2026)
Marca de té con tienda y canal mayorista. (La ficha de producto no se pudo leer: HTTP 429.)

**Estructura**
- Menú: Shop (por tipo) · Learn (historia, journal, socios mayoristas, reseñas, FAQ, login mayorista) · Reviews. En cabecera, acceso directo a "Cafe & Wholesale Partners".
- Home: hero de lanzamiento → eslogan → más vendidos (8 tarjetas con precio y "Add") → reseñas → origen de la marca → descubrir por ánimo (chips) → mayoristas → lattes → recetas → cierre con newsletter.

**Qué hace bien**
- **B2C y B2B en el mismo sitio sin mezclarse:** el B2B tiene su acceso en la cabecera y su bloque en la home.
- Tarjeta con precio, valoración y una línea de descripción.
- Chips de descubrimiento por gusto ("algo dulce", "sin cafeína").

**Errores a evitar**
- Texto de plantilla sin limpiar en el HTML ("Accent Text", "Button label"): mala accesibilidad y calidad percibida.
- Muchas secciones antes de llegar al catálogo completo.

**Para Casharpitas:** "Soy organización" tiene su acceso en la cabecera o en el pie, siempre visible para el B2B. Chips de notas en taza como filtro por gusto en Café.

---

## 7. Theobroma Chocolat — theobromachocolat.com (Awwwards HM, oct 2026)
Chocolatería de Quebec, B2C + mayorista. (Fichas no leídas: HTTP 429.)

**Estructura**
- Menú: Shop (3 líneas) · About · Wholesale · FAQ · "FR".
- Home: hero "this just in" → explicación de las 3 líneas → mosaico de productos → bloques de valores (Fairtrade, ingredientes reales, origen ético) → marquesina de palabras → más vendidos con precio, peso y cantidad → historia del cacao → testimonios → descuento por registro → Instagram → pie con dirección.

**Qué hace bien**
- Precio **y peso** en cada tarjeta, con selector de cantidad.
- Pilares de confianza (certificación, ingredientes, origen) cerca del producto.
- Dirección física en el pie: confianza para una marca local.

**Errores a evitar**
- Hero que no dice qué vende.
- Testimonios repetidos (en un carrusel mal hecho, restan credibilidad).
- Precio con "$" sin moneda en una tienda con dos mercados.

**Para Casharpitas:** precio siempre como "S/ 25.00 · 250 g". Dirección de Moyobamba en el pie (`TODO:` confirmar vigencia). Testimonios solo reales.

---

## 8. Bettr Academy — bettr.academy (Awwwards HM *Education*, oct 2026)
Academia de café y hostelería en Singapur con cursos SCA. El caso más cercano a la Escuela de Casharpitas.

**Estructura**
- Menú: Courses (por categoría + "Take the quiz") · Programmes · Workshops · **Corporate Training** · Community · Impact · About (FAQ, trainers…) · Contact · "Find your path".
- Listado de cursos: título → filtros (certificación, duración, tema, nivel, ruta de carrera) → tarjetas (nombre, duración, precio "desde", etiquetas, CTA) → propuesta de valor → FAQ → newsletter.
- Ficha de curso: migas de pan → sellos ("SCA accredited") → título y descripción → **datos clave** (duración, lugar, cupo mínimo, precio) con "Enrol now" → pestañas (resumen, para quién es, certificación, prerrequisitos) → resultados de aprendizaje → financiamiento → FAQ → testimonios → "qué tomar después".

**Qué hace bien**
- Ficha de curso con un bloque de **datos clave** arriba y el CTA repetido arriba y abajo.
- "Para quién es" y "prerrequisitos" resuelven la objeción "no tengo experiencia".
- "Qué tomar después": ruta de aprendizaje (Foundation → Intermediate → Professional).
- **Capacitación corporativa** separada del alumno individual: equivale a "capacitación de equipos" del B2B.
- FAQ con plazos concretos.

**Errores a evitar**
- El precio "desde" no es el que paga el usuario y la inscripción sale a otro dominio.
- Fechas ya pasadas en tarjetas (caché) y textos de relleno ("No items found", "[Page Name]").

**Para Casharpitas:** ficha de curso = datos clave + "para quién es" + "qué aprendes" + "qué sigue" + FAQ. CTA "Inscríbete por WhatsApp" arriba (en móvil, fijo abajo) y abajo. Fechas: "Consultar" — nunca una fecha que pueda vencer sin que nadie la actualice. Capacitación de equipos de cafetería → Laboratorio/organizaciones (`TODO:` A1 confirma si existe).

---

## 9. SCA Education — sca.coffee/education (referencia de estándar)
La asociación que acredita los cursos. No es un sitio premiado; se revisa porque sus módulos y niveles son el lenguaje que usa el alumno.

**Estructura**
- Listado de cursos: hero → pestañas (diplomas, Q Grader, negocio, máster, cursos) → explicación de estructura y precios → tarjetas por módulo (Introduction, Barista Skills, Brewing, Green Coffee, Roasting, Sensory…) con niveles Foundation / Intermediate / Professional, modalidad, duración, diplomas relacionados, 3–4 logros y "View dates".

**Qué hace bien**
- Mismo formato de tarjeta para todos los módulos: nivel, duración, modalidad, logros.
- Conecta cada curso con la ruta de diploma (para qué te sirve).

**Errores a evitar**
- Sin precio ni fechas en el sitio; "View dates" lleva a un portal de terceros.
- Cifras con placeholder ("0", "XX,XXX") en la home de educación.

**Para Casharpitas:** usar los nombres oficiales de los módulos y niveles (Foundation / Intermediate / Professional) en las tarjetas, **solo los que el cliente confirme** (`TODO:` lista de cursos; recordar que Q Grader es CQI, no SCA).

---

## 10. Referencias que citó el cliente (de `docs/referencias-cliente.md`)
No son parte del benchmark de conversión, pero condicionan la estructura:

| Referencia | Qué tomamos para la estructura |
|---|---|
| wimpdecaf.com | Bloque de "por qué" con tarjetas de beneficios e íconos dibujados → pilares de Casharpitas en Inicio. Carrusel de reseñas → **solo con testimonios reales** (`TODO:`; si no hay, la sección no se muestra). |
| truus.co | Servicios como **tarjetas de color apiladas** → los 6 servicios de Laboratorio. |
| shadcnspace team-01 / Awake | **Equipo: retrato sobre forma de color**, nombre y rol → Nosotros (`TODO:` retratos). |
| Maquetas propias (`inicio-image1`, `layout-final-image2`, `inicio-image6`) | Hero con carrusel de 3 fotos y titular; bloque de presentación; 6 tarjetas de curso con nivel, duración, modalidad y botón. Se respeta el orden que pidió el cliente. |
| `inicio-image10` (pasos sobre foto) | Método en 4 pasos de Laboratorio con *line draw*. |
| `inicio-image12` (banda con sacos) | Banda CTA B2B antes del pie. |
