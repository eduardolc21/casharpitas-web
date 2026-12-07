# Puerta 1 — Resumen UX (una página)

> A2, 2026-12-06. Detalle: `docs/ux/mapa-del-sitio.md`, `recorridos.md`, `wireframes/`, `benchmark.md`. Maqueta en grises: `docs/ux/wireframes/inicio.html`.

**La idea:** 3 puertas, 3 secciones, 1 acción por público. WhatsApp 986 429 960 con mensaje prellenado como acción principal en todo el sitio; formulario como segunda vía.

**Mapa (ES · EN, 47 URLs):**
Inicio `/es/` · Escuela `/es/escuela/` (+10 fichas de curso) · Laboratorio `/es/laboratorio/` (una página con anclas) · Café `/es/cafe/` (+5 fichas de edición) · Nosotros · Contacto · Gracias · Privacidad · 404. Espejo en `/en/` (`school`, `lab`, `coffee`, `about`, `contact`). El selector ES|EN lleva a la misma página. `/es/tienda/` queda reservado para el carrito (etapa 2).

**Menú:** Escuela · Laboratorio · Café·Perro Bravo · Nosotros · Contacto · ES|EN · WhatsApp. En móvil, el menú repite las puertas ("Quiero aprender", "Soy organización", "Quiero café").

**Clics hasta la acción:**

| Público | Desde Inicio | Desde su página |
|---|---|---|
| Quiero aprender (inscribirse) | 3 | 2 (ficha → WhatsApp → enviar) |
| Quiero café (pedir) | 3 | 2 |
| Soy organización (WhatsApp o formulario) | 3 | 2 |

**Inicio:** foto del hero en carrusel (lo pidió el cliente) + H1 + **3 puertas visibles sin scroll, también en un celular de 360 × 640** (comprobado en la maqueta). Luego quiénes somos (150 · 8 · 1.ª Taza de Excelencia), manifiesto, Escuela, Laboratorio, Café, Nosotros, banda B2B.

**Efectos protagonistas (máx. 2 por página):** Inicio: kinetic typography + exploded view · Escuela: image accordion · Laboratorio: before/after + line draw · Café: liquid transition · Nosotros: line draw + 3D parallax. Nada depende de una animación para entenderse; sin intro ni popups.

## Lo que Eduardo debe decidir

1. **Exploded view fuera del hero.** `efectos.md` lo ponía en el hero de Inicio; lo propongo en el bloque Café de Inicio, porque el cliente pidió un hero con **carrusel de 3 fotos** y las 3 puertas tienen que verse arriba. ¿De acuerdo?
2. **10 cursos en 5 rutas.** El image accordion estaba pensado para 6 cursos. Propongo 5 paneles por ruta (Empieza aquí · Barra · Cata · Tueste y café verde · A tu medida), y en el celular una lista ya abierta. ¿De acuerdo con los nombres de las rutas?
3. **CTA principal en Laboratorio.** Propongo WhatsApp ("Hablemos de su lote") como principal, como en el resto del sitio, y el formulario B2B al lado con el mismo peso. A1 proponía el formulario como principal. ¿Cuál prefieres?
4. **Servicios de Laboratorio:** los 6 servicios como "qué hacemos" + 4 fichas DEMO como "qué puedes pedir hoy", más muestras, café verde por consulta y visitas, todo en una sola página con anclas. ¿Bien así o quieres una página por servicio?
5. **"Agregar al carrito" (etapa 2):** el espacio queda reservado en el diseño, pero el botón **no se muestra** en la etapa 1 (un botón deshabilitado confunde). ¿De acuerdo?
6. **Libro de reclamaciones** en el pie: ¿se incluye desde la etapa 1?

## Pendientes que no se simulan
Testimonios (la sección no se muestra) · retratos del equipo y apellidos de Jens y Tito (Keys Valdez sin confirmar) · años de los logros · fotos de grano tostado y grano oro para el exploded view · dirección exacta (se usa la de la web actual con `TODO: confirmar`) · razón social y RUC para el pie y Privacidad.
