# Puerta 2 — Vista previa pública (cierre de Fase 3)

> **Fecha:** 2026-12-07
> **Enlace de vista previa:** https://eduardolc21.github.io/casharpitas-web/
> **Estado QA (A6):** **APROBADO PARA PUERTA 2** (`Críticos: 0 · Altos: 1 · Medios: 2 · Bajos: 3`, informe completo en `docs/qa/informe-2026-12-06-fase3-ronda2.md`).

---

## 1. Qué está publicado en esta vista previa

Sitio completo bilingüe **ES (`/es/`) + EN (`/en/`)** de **47 URLs públicas** (sin popups, sin bloqueo de scroll, con los tokens reales de dirección visual A+B, los efectos motion integrados y datos estructurados JSON-LD):

- **Inicio:** `/es/` · `/en/` — 3 puertas visibles sin scroll, carrusel hero de 3 fotos con pausa, cifras reales del PDF, Manifiesto con *Kinetic typography*, Escuela (5 rutas), Laboratorio (4 pasos), Café Perro Bravo con *Exploded view*, Nosotros y banda CTA B2B.
- **Escuela + 10 fichas de curso:** `/es/escuela/` · `/en/school/` — *Image accordion* de las 5 rutas, *CourseFlipCard* (reverso con temario y «Consultar»), tabla completa, FAQ y las 10 fichas individuales (SCA, CQI Q Arabica Grader y Cursos a medida `a-medida` ↔ `custom`) con WhatsApp prellenado.
- **Laboratorio (B2B):** `/es/laboratorio/` · `/en/lab/` — *Before/after hero*, *Line draw* del método en 4 pasos, 6 servicios («Qué hacemos»), 4 fichas con anclas (`#analisis-de-lote`, `#perfilamiento-de-tueste`, `#postcosecha`, `#capacitacion`), muestras, café verde, visitas, FAQ y formulario `#hablemos` en trato de «usted».
- **Café Perro Bravo + 5 fichas de edición:** `/es/cafe/` · `/en/coffee/` — *Liquid transition* con vertido SVG al cambiar entre Old Times (`S/ 25.00`), Floral (`S/ 50.00`), Funky (`S/ 40.00`), Mieles Negras (`S/ 40.00`) y Robusta (`S/ 35.00`), más fichas individuales con *Light sweep*, *Pop-in* de notas y ranura reservada (oculta) para el carrito de etapa 2.
- **Nosotros, Contacto, Gracias, Privacidad y 404 bilingüe:** `/es/nosotros/`, `/es/contacto/` (precargable por URL `?tipo=`/`?curso=`/`?edicion=`), `/es/contacto/gracias/`, `/es/privacidad/` y `/404.html` (y sus espejos en `/en/`).

---

## 2. Lista corta para revisar (Eduardo y cliente)

1. **Inicio (`/es/`):** revisa el hero (3 puertas visibles de entrada, recorte de las 3 fotos), el Manifiesto animado al bajar y el *Exploded view* de la bolsa Perro Bravo en el bloque Café.
2. **Escuela (`/es/escuela/` y una ficha como `/es/escuela/barista-skills/`):** prueba abrir las 5 rutas en el acordeón, voltear una tarjeta de curso y verificar que los botones de WhatsApp abran con el mensaje prellenado correcto y precio/fechas en «Consultar».
3. **Laboratorio (`/es/laboratorio/`):** prueba el deslizador *Before/after*, la línea de pasos al hacer scroll y el formulario `#hablemos` en trato de «usted».
4. **Café (`/es/cafe/` y una ficha como `/es/cafe/floral/`):** prueba cambiar entre las 5 ediciones (efecto de vertido de color) y verifica precios, variedades y notas de taza contra el catálogo Perro Bravo.
5. **Móvil (celular):** comprueba el menú móvil (3 puertas + WhatsApp), la barra inferior fija en fichas/Laboratorio y que no haya desbordes horizontales ni textos incómodos.
6. **Inglés (`/en/`):** cambia con `ES | EN` desde cualquier página (por ejemplo desde `/es/escuela/a-medida/` → `/en/school/custom/` o `/es/laboratorio/` → `/en/lab/`) y verifica que mantiene la página equivalente y el tono natural.

---

## 3. Pulido previsto para Fase 4 (ya detectado por QA, no bloquea Puerta 2)

1. **CLS en Laboratorio escritorio (`R2-1`, Alto, A4):** reservar relación `4/3` desde el primer pintado en `BeforeAfter.astro` para bajar CLS de `0,24` a `< 0,1`.
2. **Contraste `02`/`04` en «Qué hacemos» (`R2-2`, Medio, A5):** quitar `opacity-85` en `LabPage.astro` (de `4,35:1` a `≥ 5,82:1`).
3. **Encuadre H1 en `/es/cafe/` escritorio (`R2-3`, Medio, A5):** ajustar ancho/espaciado del titular para que el selector de ediciones asome en el primer pantallazo de 1440×900.
4. **Detalles menores (`R2-4`, `R2-5`, `R2-6`, Bajos):** área táctil de 44 px en el enlace secundario de WhatsApp del formulario, acortar 13 `<title>` que pasan de 60 caracteres con el sufijo `· Casharpitas` y aligerar un poco las 5 fotos de rutas en `/es/escuela/` (hoy `2,28 MB` en escritorio, cumple `≤ 2,5 MB`).
5. **Auditoría Lighthouse móvil (Fase 4):** correr Lighthouse completo y verificar ≥ 90 en las 4 categorías tras aplicar los puntos 1–4.

---

## 4. Datos pendientes del cliente (`TODO:` — se reemplazan antes de `casharpitas.com`)

- Confirmar temario «Qué aprendes» de los 10 cursos con instructores y duraciones `DEMO:` de Q Grader, Sensory, CVA e Introduction.
- Confirmar dirección exacta (`Prol. Manuel del Águila S/N, Barrio Calvario, Moyobamba`), razón social y RUC.
- Apellidos de Jens y Tito (y confirmar *Keys Valdez*), retratos del equipo, años de los hitos de Nosotros y permisos de uso de imagen.
- Fotos reales de grano tostado y grano oro (para reemplazar ilustraciones SVG provisionales del *Exploded view* y par de *Before/after*), y vector original del logo **Perro Bravo**.
- Confirmar cuenta de recepción para formularios (`PUBLIC_FORM_ENDPOINT` en demo / `contacto.php` en Hostinger) y si se incluye Libro de Reclamaciones en etapa 1.
- Testimonios reales con permiso (si no hay, la sección sigue oculta).
