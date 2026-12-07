# Wireframe — Componentes globales y páginas de sistema

## A. Cabecera (todas las páginas)
Ver `mapa-del-sitio.md` §3 y §4. Resumen:

```
ESCRITORIO  [Logo]  Escuela  Laboratorio  Café·Perro Bravo  Nosotros  Contacto     ES | EN   [WhatsApp]
TABLET      [Logo]  Escuela  Laboratorio  Café   [Menú]                           ES | EN   [WA]
MÓVIL       [Logo]                                                                 ES | EN   [☰]
```
- Enlace "Saltar al contenido" como primer elemento enfocable.
- Se oculta al bajar y reaparece al subir; nunca tapa un ancla (A5: `scroll-margin-top`).
- Sobre el hero con foto: versión clara del logo y texto claro; al hacer scroll, fondo sólido (A3).

## B. Selector de idioma
- Dos enlaces visibles "ES | EN", el activo marcado (`aria-current="true"`), cada uno con `lang` y `hreflang`.
- Lleva a la **misma página** en el otro idioma y conserva el ancla (tabla de `mapa-del-sitio.md` §2.5).
- No se detecta el idioma del navegador para redirigir (molesta y rompe enlaces compartidos). `/` → `/es/`.

## C. Barra de acción fija (móvil)
- Solo en: fichas de curso, fichas de edición, Café y Laboratorio.
- 64 px, un botón a todo el ancho con el CTA de la página. Aparece después del primer bloque y se oculta sobre el pie. Respeta el área segura del iPhone (`env(safe-area-inset-bottom)`).
- No hay botón flotante de WhatsApp además de esta barra (evita dos botones fijos).

## D. Banda CTA antes del pie
Texto y botones según la página (ver cada wireframe). Fondo de foto oscura o color de bloque (A3).

## E. Pie
Ver `mapa-del-sitio.md` §5. Año automático. Sin enlaces a `#`.

## F. Gracias (`/es/contacto/gracias/` · `/en/contact/thanks/`)
- **Objetivo:** confirmar y dar el siguiente paso.
- **Contenido:** H1 "¡Recibimos tu mensaje!" · "Te respondemos en el día" (DEMO) · "¿Es urgente? Escríbenos por WhatsApp".
- **CTA:** WhatsApp · "Volver a {página de origen}" (si se conoce) · las 3 puertas.
- `noindex`.

## G. Privacidad (`/es/privacidad/` · `/en/privacy/`)
- **Objetivo:** cumplir con la Ley 29733 (protección de datos personales, Perú) para el formulario.
- **Contenido:** qué datos pedimos, para qué, quién los recibe, cuánto tiempo, cómo pedir su borrado. `TODO:` razón social, RUC y correo responsable (A1 redacta; el texto legal lo revisa el cliente).
- Página de texto simple, una columna, índice al inicio.

## H. 404 (`/404.html`, bilingüe)
- **Objetivo:** que nadie se pierda.
- **Contenido:** "Esta página no existe (o se fue a secar al sol)." (A1 decide el tono) / línea en inglés debajo. Las 3 puertas como botones + Contacto + enlaces a `/es/` y `/en/`.
- Sin animación. GitHub Pages sirve `404.html` en la raíz del sitio (con el `base` de A5).

## I. Estados de carga y sin JavaScript
- Todo el contenido está en el HTML; los efectos son mejora progresiva.
- Carruseles sin JS: elementos en fila con scroll horizontal nativo.
- Acordeón de Escuela sin JS: 5 rutas abiertas.
- Selector de ediciones sin JS: 5 paneles uno debajo de otro.
- Formularios sin JS: envío normal.
- Count-up: el número final está en el HTML desde el inicio.
