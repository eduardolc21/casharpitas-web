# Puerta 1 — Para que Eduardo elija

> A0 (Líder), 2026-12-06. Junta la fase 1 de A1 (mensajes y SEO), A2 (UX), A3 (dirección visual) y A5 (infraestructura). Todo está fusionado en `main`.
> **Nada de la fase 2 empieza hasta que respondas.** Responde con los números (ej.: "1 A+B, 2 sí, 3 WhatsApp…").

## 1. Dirección visual (A3) — elige una

| | **A — «Etiqueta»** (recomendada por A3) | **B — «Laboratorio editorial»** |
|---|---|---|
| Idea | Nace de las etiquetas Perro Bravo: titulares condensados enormes en mayúscula, una palabra en serif itálica de color, bandas de color planas | Foto protagonista, mucho aire, titulares condensados en minúscula con itálica, fichas tipo hoja de laboratorio |
| Tipografías | Archivo (display y texto) + Instrument Serif itálica + Martian Mono | Bricolage Grotesque + Newsreader + Geist Mono |
| Ediciones | 5 bandas de color a todo el ancho | 5 tarjetas con la bolsa sobre su color + ficha técnica grande |
| Escritorio | ![A escritorio](../diseno/capturas/direccion-A-desktop.webp) | ![B escritorio](../diseno/capturas/direccion-B-desktop.webp) |
| Móvil | ![A móvil](../diseno/capturas/direccion-A-movil.webp) | ![B móvil](../diseno/capturas/direccion-B-movil.webp) |
| Página viva | `docs/diseno/direccion-A.html` | `docs/diseno/direccion-B.html` |

Las dos: acento verde = verde de Funky (`#23644D`), los 5 temas de color salen de las etiquetas y todos los contrastes pasan AA (tabla en `docs/diseno/fuentes-y-color.md`). Fotos reales de `Selección/`; bolsas del catálogo.
**Recomendación del Líder:** A como base, con la foto a sangre y la alternancia papel/foto de B (lo mismo que propone A3). A tiene más marca; B se ve más "plantilla".

## 2. Mensajes (A1)

- **H1 de Inicio:** «Café de San Martín, de la finca a la taza.» Bajada: «Hijos de productores, formados con estándares internacionales, para transformar la caficultura de nuestra región.»
- **3 puertas:** Quiero aprender: «Certifícate en café sin salir de San Martín.» · Quiero café: «Cinco ediciones. Un origen: San Martín.» · Soy organización: «Del lote a la taza, y de vuelta a la finca.»
- **Cierre de marca:** «Poco floro, más acción, más café.» El nombre se explica en Nosotros: «ningún café merece llamarse malo».
- Pruebas: solo las de tu PDF de marca (150 productores de CAPISAM, 8 jóvenes formados, primera clasificación a Taza de Excelencia, primeras certificaciones SCA en Moyobamba). Datos simulados marcados **DEMO** (`docs/datos-demo.md`).
- Detalle: `docs/contenido/mapa-de-mensajes.md` · palabras clave: `docs/seo/palabras-clave.md`.

## 3. Estructura (A2)

- **47 URLs:** Inicio · Escuela (+10 fichas de curso) · Laboratorio (una página con anclas) · Café (+5 fichas de edición) · Nosotros · Contacto · Gracias · Privacidad · 404, en `/es/` y `/en/` (`school`, `lab`, `coffee`, `about`, `contact`).
- **Las 3 puertas se ven sin scroll**, también en un celular de 360 × 640 (probado en la maqueta en grises `docs/ux/wireframes/inicio.html`).
- **Acción:** WhatsApp 986 429 960 con mensaje prellenado; formulario como segunda vía. Máximo 3 clics desde Inicio hasta la acción, 2 desde la sección.
- Efectos protagonistas: Inicio, kinetic typography + exploded view · Escuela, image accordion · Laboratorio, before/after + line draw · Café, liquid transition · Nosotros, line draw + parallax. Sin intro ni popups.
- Detalle: `docs/ux/mapa-del-sitio.md`, `docs/ux/recorridos.md`, `docs/ux/wireframes/`.

## 4. Infraestructura (A5)

Astro 7 + Tailwind + React, rutas `/es/` y `/en/`, despliegue automático a GitHub Pages. Compila sin errores. **Falta tu OK para activar Pages y hacer push** (ver pregunta 10).

## 5. Lo que tienes que decidir

1. **Dirección visual:** ¿A, B o A con elementos de B (recomendado)?
2. **Exploded view fuera del hero:** pediste un hero con carrusel de 3 fotos, y las 3 puertas tienen que verse arriba. A2 propone llevar la bolsa que se despieza al bloque Café de Inicio. ¿De acuerdo?
3. **10 cursos en 5 rutas** para la Escuela: Empieza aquí · Barra · Cata · Tueste y café verde · A tu medida (en el celular, lista abierta). ¿Te gustan esos nombres?
4. **Acción principal de Laboratorio:** ¿WhatsApp («Hablemos de su lote», como el resto del sitio; recomendado por A2 y el Líder) o formulario (propuesta de A1)?
5. **Laboratorio en una sola página** con anclas (6 servicios + 4 fichas DEMO + muestras, café verde y visitas), ¿o una página por servicio?
6. **«Agregar al carrito»:** el espacio queda reservado para la etapa 2, pero el botón no se muestra ahora (uno deshabilitado confunde). ¿De acuerdo?
7. **Libro de reclamaciones** en el pie desde la etapa 1: ¿sí o no? (Si sí, hace falta razón social y RUC; para la demo se pueden simular.)
8. **H1 de Inicio:** «Café de San Martín, de la finca a la taza.» ¿Va, o prefieres tu frase de la maqueta «Formamos y asesoramos a caficultores y jóvenes…» (la usa B)?
9. **Efectos y stack:** ¿confirmas el catálogo de `docs/efectos.md` y el stack Astro + Tailwind + React + GSAP/Lenis (hoy "propuestos")?
10. **Publicar la vista previa:** ¿activo GitHub Pages y hago push de `main`? (Repo público: sube la documentación, las 4 fotos optimizadas de las direcciones y las capturas. No suben los originales.)

## 6. Pendientes que no se simulan
Testimonios (la sección no se muestra) · retratos del equipo y apellidos de Jens y Tito (Keys Valdez sin confirmar) · años de los logros para la línea de tiempo · fotos de grano tostado y grano oro · dirección exacta · ffmpeg (instálalo en una terminal: `sudo apt install -y ffmpeg`).
