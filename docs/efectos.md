# Catálogo de efectos — elegidos para Casharpitas

Los efectos salen de dos reels de Charles Liu: "10 website effects AI won't add unless you NAME them" y "20 Motion Design Effects You Should Know".
Se nombran tal cual en inglés para que los agentes y los componentes de 21st.dev los reconozcan.

**Regla de oro:** cada efecto explica algo del café. Máximo **2 efectos "protagonistas"** por página. El resto son microinteracciones.

## Protagonistas (uno o dos por página)

| # | Efecto | Página / sección | Qué cuenta | Versión móvil y `prefers-reduced-motion` |
|---|---|---|---|---|
| 1 | **Exploded view** | Inicio, hero | La bolsa Perro Bravo se despieza con el scroll: etiqueta, granos tostados, grano oro, cereza. Al bajar más, se vuelve a armar. | Secuencia de 3 imágenes con fundido / imagen estática |
| 2 | **Kinetic typography** | Inicio, manifiesto ("Mucha gente cree que el café es solo un cultivo más…") | El texto se ilumina palabra por palabra con el scroll | Texto completo visible |
| 3 | **Before/after hero** | Laboratorio | Deslizador: café verde ↔ tostado, o un lote antes y después de la asesoría | Mismo slider táctil / dos imágenes apiladas |
| 4 | **Image accordion** | Escuela | Los 6 cursos como paneles que se expanden al pasar el mouse o tocar | Lista vertical de tarjetas |
| 5 | **Liquid transition** | Café | Al pasar de una edición a otra, el nuevo color "se vierte" sobre la página como café; el fondo toma el color de la edición | Cambio de color con fundido |
| 6 | **3D parallax / depth map** | Nosotros y Laboratorio, fotos de finca y catación | Profundidad en las fotos de campo | Parallax leve o ninguno |
| 7 | **Line draw** | Nosotros (línea de tiempo), Laboratorio (método en 4 pasos), mapa de San Martín | La ruta del café se dibuja al hacer scroll | Línea ya dibujada |

## Microinteracciones (en todo el sitio)

| Efecto | Uso |
|---|---|
| **Mask transition** | Revelado de imágenes y transición entre páginas (máscara circular, como una taza vista desde arriba) |
| **Flip** | Tarjeta de curso: el frente muestra nivel y duración; el reverso, el temario y "Consultar" |
| **Light sweep** | Brillo que cruza la etiqueta de la bolsa al pasar el mouse |
| **Count-up** | Cifras de impacto (solo verificadas; el número real ya está en el HTML, la animación parte de él) |
| **Pop-in** | Chips de notas de taza (chocolate, panela, jazmín…) |
| **Overshoot** | Rebote leve en botones y CTA |
| **Parallax** | Capas suaves en fondos de sección |
| **Typewriter** | Ficha técnica en tipografía mono (origen, variedad, notas), corta y una sola vez |

## Opcionales (solo si el Líder lo aprueba y el presupuesto de peso lo permite)

- **Spiral gallery:** galería de eventos y promociones de cursos.
- **Shape morph:** íconos de proceso (cereza → grano → taza).
- **Zoom through:** entrada a Laboratorio, haciendo zoom en la taza de cata.

## Descartados (y por qué)

| Efecto | Motivo |
|---|---|
| Liquid distortion, Glitch, Impact shake, Burst | Agresivos: no van con una marca artesanal |
| Particle portrait, Particles, Dither explosion, ASCII animation | Estética tecnológica fría y peso alto en móvil |
| Venom button, Motion trail, Liquid motion | Ruido visual sin función |
| Zoom through como intro obligatoria | Retrasa el contenido (error de Grain & Grains) |
| Pop-in en todo | Cansa; solo para chips de notas |

## Presupuesto técnico

- Inicio ≤ 2,5 MB en la primera carga. Ningún efecto bloquea el scroll.
- GSAP + ScrollTrigger para escenas, Lenis para el scroll suave, Motion (framer-motion) para componentes React de 21st.dev.
- Todo efecto respeta `prefers-reduced-motion` y tiene versión táctil.
- 60 fps en un celular de gama media (probar con CPU ×4 más lenta en DevTools).
