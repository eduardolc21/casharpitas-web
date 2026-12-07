# Wireframes de baja fidelidad — Casharpitas

> A2, 2026-12-06. Un archivo por plantilla de página. Escala de grises, sin tipografía ni color final (eso es de A3). Los textos entre comillas son de A1 (`docs/contenido/mapa-de-mensajes.md`) o del cliente; A1 escribe los definitivos en la fase 2.

| Archivo | Página(s) | Protagonistas (máx. 2) |
|---|---|---|
| `inicio.md` + `inicio.html` (maqueta navegable en grises, escritorio y móvil) | `/es/` · `/en/` | Kinetic typography · Exploded view |
| `escuela.md` | `/es/escuela/` | Image accordion |
| `escuela-curso.md` | 10 fichas de curso | — (solo micro) |
| `laboratorio.md` | `/es/laboratorio/` | Before/after · Line draw |
| `cafe.md` | `/es/cafe/` | Liquid transition |
| `cafe-edicion.md` | 5 fichas de edición | — (solo micro) |
| `nosotros.md` | `/es/nosotros/` | Line draw · 3D parallax |
| `contacto.md` | `/es/contacto/` | — |
| `sistema.md` | Gracias, Privacidad, 404, cabecera y pie | — |

## Formato de cada sección

```
## N. Nombre de la sección
- Objetivo: para qué está
- Contenido: qué texto / imagen
- Efecto: de docs/efectos.md (P = protagonista, m = microinteracción) o "ninguno"
- CTA: texto → destino
- Móvil: cómo cambia (< 768 px)
```

## Reglas que cumplen todos

- **Sin intro, popups ni scroll bloqueado.** Cada sección se entiende con la animación apagada (`prefers-reduced-motion` o sin JS): el wireframe describe el estado final, la animación es un extra.
- **Un H1 por página**, que dice qué es.
- **Ningún CTA a `#`**: si el destino no existe aún, el botón no se muestra.
- **Ninguna cifra sin fuente.** Solo las del cliente (150, 8, primera Taza de Excelencia…), tal cual, sin "+".
- **Testimonios:** la sección existe en la plantilla pero **no se publica** hasta tener testimonios reales con permiso (`TODO:`).
- **Banda CTA antes del pie** en todas las páginas, con mensaje según la página.
- **Imágenes:** fotos reales del cliente (`Fotos/Selección/` primero). Las imágenes IA y las bolsas del catálogo están aprobadas para esta vista previa (Eduardo, 6 dic); se listan en el inventario para cambiarlas antes de publicar en casharpitas.com.
- Puntos de corte de referencia: móvil 360–767 · tablet 768–1023 · escritorio ≥ 1024 (A3/A5 ajustan).
