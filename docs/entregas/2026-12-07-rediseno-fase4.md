# Entrega — Rediseño y pulido (Fase 4) · 7 dic 2026

## 1. Qué hice
Auditoría visual y técnica del sitio publicado, `DESIGN.md` en la raíz, corrección de la causa raíz
de los titulares partidos palabra por palabra, rediseño de la portada de Café, servicios y cifras en
formato editorial, carga de fuentes sin saltos y cierre de R2-1 a R2-6. Lighthouse móvil ≥ 91 en
rendimiento y 100 en accesibilidad, buenas prácticas y SEO en las 6 páginas principales.

## 2. Problemas detectados en la versión publicada
1. **Titulares y bajadas en una columna de ~160 px** (Café, Escuela, Laboratorio, Nosotros,
   Contacto, bloques de Inicio): `max-w-3xl` resolvía a `--espacio-3xl` (160 px) porque los tokens
   de espaciado de Tailwind v4 alimentan también `max-w-*`. Media pantalla vacía y una palabra por
   línea («CINCO / EDICIONES. / UN / ORIGEN:…»).
2. CLS 0,24 en Laboratorio (BeforeAfter) y 0,06 en Café móvil (LiquidEditions) al hidratarse.
3. Imágenes servidas como JPG/PNG originales en BeforeAfter, LiquidEditions, ParallaxDepth e
   ImageAccordion (LCP de 7–9 s en móvil simulado).
4. Contraste: ceja del hero sobre cielo (3,4:1), números `02`/`04` de Laboratorio (4,35:1),
   palabras atenuadas de KineticText y LineDraw, bordes de campos (≈ 1,8:1) y anillo de foco al 30 %.
5. Tablet (768–1023 px): menú y navegación a la vez; el botón «Menú» quedaba cortado.
6. Aspecto de plantilla: servicios, pasos y cifras como tarjetas redondeadas repetidas.
7. Accesibilidad: landmarks de idioma duplicados, `tabpanel` sobre `<article>`, salto de h1 a h3
   en Café, carruseles con scroll sin foco, nombres accesibles que no coinciden con el texto visible.
8. 13 `<title>` de más de 60 caracteres (R2-5) y enlaces táctiles de 20 px (R2-4).

## 3. Archivos creados o cambiados
- `DESIGN.md` (nuevo), `src/lib/titulos.ts` (nuevo), `docs/diseno/sistema.md` (nota).
- `src/styles/tokens.css`, `src/layouts/global.css`, `src/layouts/BaseLayout.astro`.
- `src/components/ui/`: HomePage, CoffeePage, CoffeeEditionPage, LabPage, AboutPage,
  CourseDetailPage, ContactPage, ContactForm, Footer, Header, LanguageSwitcher, MobileActionBar,
  ThanksPage, PrivacyPage, SchoolPage, EnConstruccion (anchos `max-w-[48rem]`).
- `src/components/motion/`: BeforeAfter, LiquidEditions, ParallaxDepth, ImageAccordion,
  KineticText, LineDraw.
- `src/i18n/seo.ts` (sufijo de marca solo si el título cabe en 60).

## 4. Decisiones y por qué
- **Se mantienen Archivo + Instrument Serif + Martian Mono** (aprobadas en Puerta 1): ya cumplen
  «display con carácter + sans técnica» y no son fuentes sobreusadas. Cambiarlas rompería la
  dirección aprobada; se pulió su uso (balance, cifras tabulares, respaldos con `size-adjust`).
- Portada de Café: titular en 2 frases (`CINCO EDICIONES.` / *Un origen:* `SAN MARTÍN.`) a la
  izquierda y la letra chica de envío a la derecha, para que pestañas y bolsa asomen sin scroll.
  No se agregó texto nuevo: se reutilizó `edicion.letraChica`.
- Servicios, pasos y cifras pasan de tarjetas a índice editorial con regla fina (menos «SaaS»).
- Radios reducidos (tarjetas 6–10 px, fotos 10–14 px).
- Rutas `/es/` y `/en/`, `astro.config.mjs` y el despliegue no se tocaron.

## 5. Verificación
- `astro check`: 0 errores. Build: 58 páginas.
- axe-core (WCAG 2 A/AA + 2.2 AA + buenas prácticas) en 1440 y 360 px: sin violaciones en Inicio,
  Café, Laboratorio, Escuela, Nosotros, Contacto, ficha de edición y ficha de curso.
- Lighthouse móvil (servidor local con gzip): Inicio 91/100/100/100 · Laboratorio 93/100/100/100 ·
  Café 97/100/100/100 · Escuela 92/100/100/100 · Nosotros 95/100/100/100 · Contacto 99/100/100/100.
- CLS medido con `PerformanceObserver`: 0,00 en Café, Laboratorio e Inicio (1440 y 412 px).

## 6. Pendientes y `TODO:`
- Repetir Lighthouse sobre la URL pública tras fusionar (GitHub Pages añade su propia caché/gzip).
- Contraste del hero medido sobre la primera foto del carrusel; revisar a ojo las otras dos.
- Sin cambios de contenido: los `TODO:` y `DEMO:` existentes siguen igual.
