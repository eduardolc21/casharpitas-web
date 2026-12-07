# Entrega · Rediseño ronda 3 (7 dic 2026)

Pedido de Eduardo sobre el sitio publicado tras el PR #3.

## Cambios
1. **Laboratorio · servicios**: las 4 fichas ahora voltean. Frente de color con lo esencial (número, servicio, una línea, públicos, precio); al tocar «Ver detalle» gira y muestra qué incluye, muestra, plazo, precio, texto y botones de contacto. Foco al dorso, «Volver» o Esc regresa, cara oculta `inert`. Sin JS: ambas caras visibles.
2. **Café · «¿Cuál elijo?»**: sección eliminada (repetía el selector de ediciones). Se quitaron sus textos ES/EN y el JS asociado. «Envíos y pago» pasa a fondo papel para no repetir crema.
3. **Nosotros · certificaciones**: sellos circulares interactivos (`CertSellos.astro`) con ícono por disciplina y la entidad (SCA / CQI) en anillo; al tocar giran y muestran quién la otorga.
   - TODO: son ilustraciones propias, no los logos oficiales de SCA ni CQI. Si el equipo tiene las insignias digitales oficiales y permiso para usarlas, reemplazarlas.
4. **Verde lima de fondo**: el tema de sección `lima` usa ahora `--paleta-lima-suave` #EEF4D6 (contraste con tinta 13,06:1). El lima vivo queda solo para stickers y acentos. Afecta a las 5 secciones con ese tema (Inicio, Laboratorio «Lo que ya hicimos», Escuela ×2…).
5. Pie de foto duplicado «Moyobamba · Laboratorio de café · Moyobamba» corregido.

## Verificación
- `astro check`: 0 errores. Build: 58 páginas.
- axe: 0 violaciones en /es/, /es/laboratorio/, /es/nosotros/, /es/cafe/, /es/escuela/, /en/lab/, /en/about/ (1440 y 360 px).
- Lighthouse móvil: Laboratorio 94/100/100/100, Nosotros 93/100/100/100; CLS 0.
- Playwright: al voltear, el foco va al dorso y el frente queda inert; Esc vuelve (aria-expanded=false).
