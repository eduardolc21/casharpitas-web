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

| Edición | Variedad | Notas en taza | Precio | Color de etiqueta (aprox.) |
|---|---|---|---|---|
| Old Times | Blend Caturra y Timor | chocolate · panela · toffee | S/ 25.00 | terracota `#B34A2A` / crema `#F8E7DA` |
| Floral | Geisha | jazmín · hierba luisa · miel silvestre · bayas · acidez a pomarrosa | S/ 50.00 | celeste `#A8CCE4` / azul `#1D3B57` |
| Funky | Marshell | aguaymanto · mandarina · frutos rojos · piña · nibs de cacao | S/ 40.00 | verde `#1F6B4B` / `#E8F0E5` |
| (edición 4) | por confirmar | — | — | — |
| (edición 5) | por confirmar | — | — | — |

Todas: origen San Martín, 250 g, café tostado. Las etiquetas dicen "Envasado por Línea Verde Remasa S.A.C.".
Los colores son aproximados: verificarlos con los archivos fuente de las etiquetas.

## 6. Activos

Están en la carpeta de Casharpitas en la computadora de Eduardo: productos, fotos, logos y etiquetas. El Líder los copia a `assets/originales/` (sin editar) y hace un inventario en `docs/inventario-activos.md`.

## 7. Lo que nunca se hace

- Inventar cifras, testimonios, logos de aliados, fechas o precios. Lo que falte se marca `TODO:` y se lista en el tablero.
- Copiar textos, fotos, ilustraciones o código de Grain & Grains, de Awwwards o de cualquier sitio. Se toman ideas, no material.
- Bloquear el scroll, poner popups al entrar o una intro que se repita en cada página.
