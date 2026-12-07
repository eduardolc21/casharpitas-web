# Brief del proyecto — Nueva web de Casharpitas

> Fuente única de verdad. Todos los agentes leen este archivo antes de empezar.
> Si algo aquí cambia, solo el Líder lo edita, y anota el cambio en `docs/decisiones.md`.

## 1. Qué es Casharpitas

Escuela y laboratorio de café especial en **Moyobamba, San Martín, Perú**. La forman jóvenes, hijos de caficultores, que se formaron con estándares internacionales.

- **Escuela:** cursos SCA (Barista Skills, Coffee Cupping, Roasting, Green Coffee, Brewing) y cursos personalizados.
- **Laboratorio:** catación y perfilamiento, evaluación de calidad por lote, mejora de postcosecha (fermentación y secado), acompañamiento a productores y formación práctica en campo.
- **Café:** vende su propio café tostado con la marca **Perro Bravo** (marca de Casharpitas). "Cinco ediciones. Un origen."

Tono de la marca: directo, orgulloso, de campo. Lema actual: *"Poco floro, más acción, más café."*

Web actual: https://casharpitas.com (WordPress + Blocksy). Es plana y poco interactiva, y tiene errores que **no** deben pasar a la nueva web:
- testimonios de plantilla ("Emily Johnson")
- la cifra "200+ Websites"
- ningún H1
- botones "Más información" que apuntan a `#`
- página de contacto sin formulario ni datos
- 5 familias tipográficas mezcladas (Manrope, Anton, Lora, Inter Tight, Inter)

## 2. Públicos (B2C y B2B, nacional)

| Público | Qué busca | Puerta en la web |
|---|---|---|
| Baristas, aficionados, jóvenes del café (B2C) | Aprender y certificarse | **Quiero aprender** → Escuela |
| Consumidores de café de especialidad (B2C) | Comprar café tostado | **Quiero café** → Café (Perro Bravo) |
| Cooperativas, productores, tostadores, cafeterías, instituciones (B2B) | Catación, análisis de lotes, capacitación de equipos, compra por volumen | **Soy organización** → Laboratorio |

## 3. Decisiones aprobadas por Eduardo (6 dic 2026)

- **Concepto:** "Escuela y laboratorio de café de San Martín". La página de inicio tiene las 3 puertas de la tabla.
- **Idiomas:** español (principal) e **inglés** desde la etapa 1. Rutas `/es/` y `/en/`.
- **Cursos:** precio y fechas = **"Consultar"**. Inscripción por **WhatsApp** (mensaje prellenado por curso) y por **formulario**.
- **Café (etapa 1):** catálogo de ediciones Perro Bravo con precio y botón **"Pedir por WhatsApp"**. Sin carrito.
- **Marketplace:** **etapa 2** (carrito, pagos con pasarela peruana, envíos). No se construye ahora, pero la estructura de datos de productos debe quedar lista para eso.
- **Referencia:** grainngrains.org/en. No se copia: hay que hacerlo **mejor**. Se evitan sus errores: la intro que se repite en cada página, los popups que interrumpen, contadores que muestran "+0" sin JavaScript y contenido bloqueado detrás de un código.
- **Prioridades de calidad:** tipografía, color, animación y responsividad.
- **Publicación:** vista previa pública en GitHub Pages desde el repo `eduardolc21/casharpitas-web` → `https://eduardolc21.github.io/casharpitas-web/`. Después, migración a Hostinger con dominio casharpitas.com.

### Respuestas de Eduardo (6 dic 2026, tras la fase 0)
- **Contacto:** WhatsApp **986 429 960**, correo **infoperrobravo@gmail.com** e Instagram **@perrobravofarm** valen para todo el sitio (Café, Escuela, Laboratorio, Contacto e inscripciones).
- **Dirección:** Eduardo no la conoce. En la web actual figura "Prol. Manuel del Águila S/N, Barrio Calvario, Moyobamba": se usa marcada `TODO: confirmar`; el mapa muestra Moyobamba sin prometer la ubicación exacta.
- **Cursos:** valen las dos listas y las duraciones de la maqueta. SCA (presencial): Barista Skills · 3 días; Coffee Cupping · 2–3 días; Roasting · 3 días; Green Coffee · 3 días; Brewing · 2 días; cursos personalizados · variable. Además, los programas del PDF de marca: Q Grader, Sensory Professional, CVA for Cuppers, Introduction to Coffee (duración: TODO). Ojo al redactar: Q Grader es un programa de CQI.
- **Ediciones:** la 5.ª se llama **Robusta** (no Hefesto). Mieles Negras: variedad **Pache**, proceso Honey.
- **Imágenes IA:** se usan (la vista previa es una demo para el cliente).
- **Datos de demo:** lo que falta se puede simular para la demo, siguiendo `docs/datos-demo.md` (marcador `DEMO:`). No se simulan testimonios, aliados ni logos, premios ni cifras de impacto, ni datos personales.

### Puerta 1 (6 dic 2026)
- **Dirección visual:** A «Etiqueta» con la foto a sangre y la alternancia papel/foto de B (`docs/diseno/direccion-A.html`).
- **Inicio:** hero con carrusel de 3 fotos; el exploded view va en el bloque Café de Inicio.
- **Escuela:** 10 cursos en 5 rutas: Empieza aquí · Barra · Cata · Tueste y café verde · A tu medida.
- **Laboratorio:** CTA principal WhatsApp; una sola página con anclas (por defecto).
- **Carrito:** espacio reservado y oculto en la etapa 1 (por defecto). Libro de reclamaciones: no en la demo (por defecto).
- Mapa del sitio definitivo: `docs/ux/mapa-del-sitio.md`.

## 4. Mapa del sitio (etapa 1) — el Arquitecto UX lo detalla

```
/es/                Inicio (3 puertas)
/es/escuela/        Cursos SCA y personalizados + ficha por curso
/es/laboratorio/    Servicios B2B: catación, análisis de lote, postcosecha, asesoría
/es/cafe/           Ediciones Perro Bravo + ficha por edición
/es/nosotros/       Historia, equipo, manifiesto
/es/contacto/       Formulario, WhatsApp, mapa de Moyobamba
(+ espejo en /en/)
```

## 5. Productos Perro Bravo (datos conocidos; los completa el inventario de activos)

| Edición | Variedad | Notas en taza | Precio | Color de etiqueta (banda / ficha) |
|---|---|---|---|---|
| Old Times | Blend Caturra y Timor | chocolate · panela · toffee | S/ 25.00 | terracota `#B34B28` / crema `#F9EBDD` |
| Floral | Geisha | jazmín · hierba luisa · miel silvestre · bayas · acidez a pomarrosa | S/ 50.00 | celeste `#A8CDE4` (texto azul `#1D3B57`) / `#EBF2F6` |
| Funky | Marshell | aguaymanto · mandarina · frutos rojos · piña · nibs de cacao | S/ 40.00 | verde `#23644D` / `#ECEFE1` |
| Mieles Negras | Pache (proceso Honey) | taperibá · algarrobina · dátiles · té negro | S/ 40.00 | ciruela `#642D4D` / `#F2E6ED` |
| Robusta | Café robusta | notas tostadas · chocolate negro · malta · madera; cuerpo denso, posgusto largo | S/ 35.00 | café negro `#2E2621` (acento `#F1C697`) / `#F1E8DD` |

Fuente: `Catálogo/Catalogo cafes perro bravo.pdf` (precios y variedades) y las etiquetas que trae ese PDF (notas). Detalle en `docs/inventario-activos.md`.
Todas: origen San Martín, 250 g, café tostado. Las etiquetas dicen "Envasado por Línea Verde Remasa S.A.C.".
Los colores se muestrearon de las etiquetas del catálogo PDF (no hay archivos fuente de etiquetas).

## 6. Activos

Copiados sin editar en `assets/originales/` (solo local, fuera de git). Inventario: `docs/inventario-activos.md`. Notas y capturas de diseño del cliente: `docs/referencias-cliente.md`.

- A la web solo entran versiones optimizadas (AVIF/WebP, video comprimido); los originales nunca se suben.
- `Fakes/` no se usa en la web (solo referencia de estilo).
- Las imágenes generadas con IA (Gemini, mockups de ChatGPT) **sí se usan** en esta vista previa, que es una demo para el cliente (aprobado por Eduardo, 6 dic). Se registran en el inventario para poder cambiarlas por fotos reales antes de publicar en casharpitas.com.
- `Fotos/Selección/` tiene prioridad para hero y portadas.
- Textos de marca: `Casharpitas , poco floro, mas acción, mas café. (1).pdf` (historia, significado del nombre, equipo, logros).

## 7. Lo que nunca se hace

- Inventar cifras, testimonios, logos de aliados, fechas o precios. Lo que falte se marca `TODO:` y se lista en el tablero. Excepción aprobada para la demo: los datos operativos de `docs/datos-demo.md`, siempre marcados `DEMO:`.
- Copiar textos, fotos, ilustraciones o código de Grain & Grains, de Awwwards o de cualquier sitio. Se toman ideas, no material.
- Bloquear el scroll, poner popups al entrar o una intro que se repita en cada página.
