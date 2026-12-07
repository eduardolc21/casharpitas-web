# Revisión de textos ES contra los wireframes

> A2, 2026-12-06, a pedido de A1. Revisé `src/i18n/es/bloques.ts` (main `8069488`), y también `src/i18n/es/ui.ts` y `src/content/*/es/`, porque varios bloques de los wireframes toman su texto de ahí (puertas, botones, formulario, pie, fichas).
> Testimonios queda fuera a propósito (no tiene texto).

## Resultado

**Todas las secciones de los 9 wireframes tienen texto.** Encontré 2 huecos que afectan lo que se ve, 1 decisión de tono y textos alternativos pendientes. Ningún dato sin fuente. Nada bloquea a A5.

Cubierto sin observaciones: Inicio (hero, presentación, manifiesto, Escuela, Laboratorio, Café, Nosotros, banda B2B) · Escuela (hero, rutas, ¿Por dónde empiezo?, cómo es, tabla, FAQ, banda) · Laboratorio (hero con before/after, qué hacemos, método, 4 fichas, muestras, café verde, visitas, resultados, FAQ, #hablemos) · Café (hero, selector, panel de edición, ¿Cuál elijo?, envíos y pago, quién lo hace, FAQ, banda) · ficha de edición · Nosotros (la historia y el nombre están en `paginas/es/nosotros.md`) · Contacto · Gracias · 404 · cabecera, menú móvil, selector de idioma, barra fija móvil y pie (`ui.ts`).

## 1. Faltan en pantalla

| # | Dónde | Wireframe | Qué falta | Propuesta |
|---|---|---|---|---|
| 1 | Ficha de curso, bajo el H1 | `escuela-curso.md` §1: "una línea de resultado (qué logras)" | Los cursos no tienen ese campo. `description` es metadato SEO (~150 caracteres, con duración y lugar) y no sirve como bajada. | Campo `bajada` por curso, de una línea (p. ej. Barista Skills: "Prepara un espresso equilibrado y lleva una barra con orden."). Si A1 prefiere no agregar un campo, A5 muestra `highlights[0]`, pero el texto queda menos redondo. A5 tiene que agregar el campo al esquema. |
| 2 | Ficha de curso, FAQ | `escuela-curso.md` §5: 3–4 preguntas | No hay FAQ por curso. | No hace falta escribir más: A5 **reutiliza `bloques.escuela.faq`** (las 4 primeras: oficial, experiencia, costo y fecha, cupo). Lo específico de cada curso ya va en "Requisitos". Basta con que A1 lo confirme. |

## 2. Tono "usted" en el formulario del Laboratorio

`datos-demo.md` §5 pide "usted" en los formularios del Laboratorio. Hoy `ui.form` solo tiene `tituloUsted`. Siguen en "tú" `unoObligatorio` ("Déjanos tu WhatsApp…"), `mensajeAyuda` ("Cuéntanos…"), `consentimiento` ("…para responderme"), `errores.*` ("Escribe tu WhatsApp…", "Revisa el correo…") y `tipo.etiqueta`.
El formulario es **uno solo** y se usa en Contacto (tú) y en `#hablemos` (usted). A1 decide entre:
- **a)** agregar `formUsted` solo con las claves que cambian (son ~8 cadenas; A5 elige el juego según la página), o
- **b)** dejar el formulario en "tú" en todo el sitio y anotar la excepción en `datos-demo.md` §5.
Yo recomiendo **a**, porque la bajada de `#hablemos` ya está en "usted" y el cambio de trato dentro del mismo bloque se notaría.

## 3. Textos alternativos y etiquetas de accesibilidad pendientes

Dependen de qué foto elijan A3 y A5. Se pueden escribir cuando las fotos estén fijas, pero conviene dejar la clave creada desde ya:

| Dónde | Falta |
|---|---|
| `bloques.rutas` (fotos de las 5 rutas en Inicio y en el acordeón de Escuela) | `fotoAlt` por ruta |
| `bloques.escuela.hero` | `fotoAlt` (IMG 06, aula con mural) |
| `bloques.inicio.laboratorio` y `bloques.inicio.nosotros` | `fotoAlt` (IMG 09 y foto de grupo) |
| `bloques.laboratorio.resultados` | `fotoAlt` (foto de campo) |
| `bloques.nosotros.equipo.carruselAlt` | Hoy es **un solo alt para todas las fotos** del carrusel. Hace falta uno por foto (lista). |
| `bloques.nosotros.logros` | Alt o etiqueta del mapa de San Martín de la línea de tiempo (p. ej. "Mapa de San Martín con Moyobamba marcado") |
| Cursos y servicios (`coverAlt` en el esquema) | Vacío en los 10 cursos y las 4 fichas de servicio |
| Galería de "Cómo es el curso" | Alt por foto |
| Logo Perro Bravo (Café y fichas de edición) | Alt ("Perro Bravo") |
| `ui.a11y` | `pausarVideo` y `reproducirVideo` (videos de Escuela y de la ficha de edición) · nombre de la navegación por chips de rutas en móvil (p. ej. "Rutas de aprendizaje") · "En esta página" (índice de Privacidad) · etiqueta oculta del campo trampa anti-spam (p. ej. "No completes este campo") |

## 4. Para verificar (no es una falta de texto)

- `bloques.nosotros.logros`, hito 9 ("Participamos en ferias internacionales de café y nos formamos en Colombia."): **verificado**. Es el logro 7 del PDF de marca ("Participamos en ferias internacionales de café y realizamos procesos de formación y aprendizaje en Colombia"). No requiere acción.
- `bloques.inicio.presentacion.titulo` cambió de la frase del cliente a "Escuela y laboratorio de café, en Moyobamba." Me parece bien: evita repetir el H1, como pedía el wireframe. No requiere acción.

## Qué necesita cada uno

- **A1:** el campo `bajada` de los 10 cursos (#1), confirmar que la FAQ de la ficha reutiliza la de Escuela (#2), decidir el tono del formulario (§2), y crear las claves de §3.
- **A5:** agregar `bajada` al esquema de cursos, si A1 lo acepta, y elegir el juego de textos del formulario según la página, si se elige la opción a.
