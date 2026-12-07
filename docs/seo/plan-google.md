# Plan de Google para Eduardo — Search Console, GA4 y Google Business Profile

> A1 (Estratega de contenido y SEO), 2026-12-06.
> Guía práctica paso a paso para activar la medición y la presencia local de **Casharpitas** (Moyobamba, San Martín, Perú).
> **Importante:** haz la configuración definitiva sobre el dominio **`https://casharpitas.com`** al migrar a Hostinger. La vista previa en GitHub Pages (`https://eduardolc21.github.io/casharpitas-web/`) es una demo; no conviene indexarla en Google ni vincularla al perfil de negocio.

---

## Antes de empezar: lista rápida de accesos

- Una cuenta de Google de administración del negocio (puede ser `infoperrobravo@gmail.com` o una cuenta corporativa de Casharpitas; evita usar un Gmail personal irrecuperable).
- Acceso al panel de **Hostinger** (DNS de `casharpitas.com`) para verificar el dominio y publicar el sitio.
- Confirmar los `TODO:` abiertos que afectan directamente a Google:
  - [ ] Dirección física exacta en Moyobamba (hoy figura *Prol. Manuel del Águila S/N, Barrio Calvario*, marcada `TODO: confirmar`).
  - [ ] Horario real de atención (hoy `DEMO`: lunes a sábado, 8:00–18:00).
  - [ ] Razón social y RUC (para Privacidad y pie de página).
  - [ ] Actualizar la sección **Cookies** de `/es/privacidad/` y `/en/privacy/` en cuanto se active GA4.

---

## Parte 1 — Google Search Console (indexación y palabras clave reales)

Objetivo: comprobar que Google indexa las 47 URLs (`/es/` y `/en/`), revisar el `hreflang`, detectar errores 404 al migrar desde WordPress y validar con datos reales las palabras clave de `docs/seo/palabras-clave.md`.

### Paso 1: Crear la propiedad de dominio
1. Entra a https://search.google.com/search-console con la cuenta del negocio.
2. Haz clic en **Añadir propiedad** y elige **Dominio** (opción izquierda).
3. Escribe `casharpitas.com` (sin `https://` ni `www`).
4. Search Console te dará un registro **TXT** (`google-site-verification=...`).

### Paso 2: Verificar en Hostinger
1. Entra a **hPanel de Hostinger → Dominios → `casharpitas.com` → DNS / Nameservers**.
2. Agrega un registro **TXT**:
   - **Nombre / Host:** `@`
   - **Valor:** el código `google-site-verification=...`
   - **TTL:** 3600 (o valor por defecto)
3. Espera 5–15 minutos y vuelve a Search Console → **Verificar**.

### Paso 3: Enviar el sitemap
1. En el menú izquierdo de Search Console, ve a **Sitemaps**.
2. Envía la ruta: `sitemap-index.xml` (Astro genera automáticamente `https://casharpitas.com/sitemap-index.xml` con las rutas `/es/` y `/en/` y sus equivalencias `xhtml:link`).
3. Verifica que el estado pase a **Correcto** y que aparezcan las páginas esperadas (excluyendo `/` que redirige y `/contacto/gracias/` que lleva `noindex`).

### Paso 4: Redirecciones desde el WordPress anterior (clave al migrar)
Antes de borrar el WordPress actual, revisa en Search Console qué URLs antiguas reciben visitas y añade redirecciones `301` en `.htaccess` de Hostinger para no perder posicionamiento:
- `/nosotros/` → `/es/nosotros/`
- `/servicios/` → `/es/laboratorio/`
- `/contacto/` → `/es/contacto/`
- `/contactanos/` → `/es/contacto/` (ya daba 404 en la web actual; conviene redirigirla igual)

### Paso 5: Revisión a los 30 y 60–90 días
- **Día 7–14:** revisar **Indexación → Páginas** (0 errores 5xx, 0 redirecciones rotas) y **Mejoras** (productos Perro Bravo, cursos, migas de pan).
- **Día 60–90:** entrar a **Rendimiento → Resultados de búsqueda**, filtrar por país **Perú** y comparar las consultas reales con nuestras estimaciones en `docs/seo/palabras-clave.md` (por ejemplo: *cursos SCA en Perú*, *curso de barista Moyobamba*, *catación de café San Martín*, *café de especialidad San Martín*). Ajustar `title` y `description` en las páginas con muchas impresiones y pocos clics (CTR bajo).

---

## Parte 2 — Google Analytics 4 (GA4) y medición de eventos clave

Objetivo: medir las acciones que importan en etapa 1 (sin carrito todavía): clics en WhatsApp, envíos de formulario, vistas de cursos y vistas de ediciones Perro Bravo.

### Paso 1: Crear la propiedad GA4
1. Entra a https://analytics.google.com con la misma cuenta del negocio.
2. Ve a **Administrar → Crear → Propiedad**.
   - **Nombre:** `Casharpitas Web`
   - **Zona horaria:** `(GMT-05:00) Perú`
   - **Moneda:** `Sol peruano (PEN)`
3. Crea un **Flujo de datos web**:
   - **URL:** `https://casharpitas.com`
   - **Nombre del flujo:** `casharpitas.com`
   - Deja activa la **Medición mejorada** (vistas de página, scroll, clics salientes).
4. Copia el **ID de medición** con formato `G-XXXXXXXXXX`.

### Paso 2: Instalar GA4 en Astro (coordinación con A5)
- A5 inserta el snippet oficial de `gtag.js` en `BaseLayout.astro` controlado por una variable de entorno (`PUBLIC_GA_ID`), de modo que **solo se cargue en `casharpitas.com`** y no ensucie datos desde pruebas locales o la demo de GitHub Pages.
- Recuerda actualizar la sección **Cookies** en `src/content/paginas/es/privacidad.md` y `src/content/paginas/en/privacidad.md` indicando que el sitio usa Google Analytics 4 para estadísticas anónimas de visitas.

### Paso 3: Los 4 eventos personalizados a medir

| Acción del usuario | Nombre del evento GA4 | Parámetros recomendados | Marcar como evento clave (conversión) |
|---|---|---|---|
| **1. Clic en WhatsApp** (cualquier botón `wa.me`) | `whatsapp_click` | `page_section` (`inicio` \| `escuela` \| `curso` \| `laboratorio` \| `cafe` \| `edicion` \| `contacto`), `item_name` (nombre del curso, servicio o edición, si aplica), `language` (`es` \| `en`) | **Sí** (conversión principal en etapa 1) |
| **2. Envío de formulario** (Contacto o `#hablemos` de Laboratorio) | `generate_lead` | `form_location` (`contacto` \| `laboratorio`), `inquiry_type` (`curso` \| `organizacion` \| `cafe` \| `otra`), `language` (`es` \| `en`) | **Sí** (se puede disparar al enviar con éxito o al cargar `/es/contacto/gracias/` y `/en/contact/thanks/`) |
| **3. Vista de ficha de curso** (`/es/escuela/<slug>/` o `/en/school/<slug>/`) | `view_course` | `course_key` (p. ej. `barista-skills`), `course_name`, `course_route` (`barra`, `cata`…), `certifier` (`SCA` \| `CQI` \| `propio`), `language` (`es` \| `en`) | No (evento de interés / embudo) |
| **4. Vista de ficha de edición Perro Bravo** (`/es/cafe/<slug>/` o `/en/coffee/<slug>/`) | `view_item` *(estándar e-commerce GA4, listo para etapa 2)* | `currency: 'PEN'`, `value` (p. ej. `50.00`), `items: [{ item_id: sku, item_name: 'Perro Bravo Floral', item_brand: 'Perro Bravo', price: 50.00 }]`, `language` (`es` \| `en`) | No (prepara el embudo de tienda para etapa 2) |

#### Ejemplo de llamada que A5 puede usar (solo si `window.gtag` existe)

```js
// 1. Clic en WhatsApp (delegado en enlaces a[href^="https://wa.me/"])
window.gtag?.('event', 'whatsapp_click', {
  page_section: el.dataset.waSection || 'general',
  item_name: el.dataset.waItem || '',
  language: document.documentElement.lang,
});

// 2. Envío de formulario (al confirmar envío o en la página /gracias/)
window.gtag?.('event', 'generate_lead', {
  form_location: formLocation, // 'contacto' | 'laboratorio'
  inquiry_type: inquiryType,
  language: document.documentElement.lang,
});

// 3. Vista de ficha de curso (al cargar la ficha)
window.gtag?.('event', 'view_course', {
  course_key: courseKey,
  course_name: courseProgram,
  course_route: courseRoute,
  certifier: courseCertifier,
  language: document.documentElement.lang,
});

// 4. Vista de ficha de edición (estándar GA4 e-commerce)
window.gtag?.('event', 'view_item', {
  currency: 'PEN',
  value: priceCents / 100,
  items: [{ item_id: sku, item_name: `Perro Bravo ${edition}`, item_brand: 'Perro Bravo', price: priceCents / 100 }],
  language: document.documentElement.lang,
});
```

### Paso 4: Registrar dimensiones y eventos clave en GA4
1. En GA4 ve a **Administrar → Visualización de datos → Eventos** (espera 24 h tras el primer envío o prueba con **DebugView**).
2. Activa **Marcar como evento clave** para `whatsapp_click` y `generate_lead`.
3. En **Definiciones personalizadas → Crear dimensión personalizada** (ámbito: *Evento*), registra: `page_section`, `item_name`, `form_location`, `inquiry_type`, `course_key`, `course_route`, `language`.
4. En **Administrar → Vinculaciones de productos → Search Console**, vincula la propiedad de Search Console con GA4 para ver consultas y conversiones en un solo panel.

---

## Parte 3 — Google Business Profile en Moyobamba (SEO local)

Objetivo: aparecer en Google Maps y en el bloque local cuando alguien busque *"escuela de café Moyobamba"*, *"curso de barista San Martín"*, *"catación de café Moyobamba"* o *"Perro Bravo café"*.

### Paso 1: Verificar si ya existe una ficha
1. Busca `Casharpitas Moyobamba` y `Café del Huerto Moyobamba` en Google Maps.
2. Si ya existe una ficha creada por alguien del equipo o generada automáticamente, usa **Reclamar esta empresa** en lugar de crear una duplicada.
3. Si no existe, entra a https://business.google.com con la cuenta del negocio y crea el perfil.

### Paso 2: Datos NAP exactamente iguales al sitio web
La consistencia **NAP** (*Name, Address, Phone*) entre la web, el JSON-LD y Google Business Profile es clave para SEO local:
- **Nombre del negocio:** `Casharpitas` (no rellenar con palabras clave artificiales como *"Casharpitas Mejor Escuela Barista"* porque Google suspende fichas por keyword stuffing).
- **Categoría principal:** `Escuela de formación` o `Centro de formación` (en inglés: *Training centre*; revisar si Google ofrece categoría más específica en Perú al momento del alta).
- **Categorías secundarias sugeridas:** `Tostador de café` (*Coffee roasters*) y `Laboratorio` o `Consultora agrícola` (según disponibilidad real en el selector de Google Perú).
- **Teléfono / WhatsApp:** `+51 986 429 960` (mismo número que en toda la web).
- **Sitio web:** `https://casharpitas.com/es/` (con parámetro UTM opcional para medir tráfico local: `https://casharpitas.com/es/?utm_source=google&utm_medium=organic&utm_campaign=gbp`).
- **Dirección:** usar la dirección exacta de Moyobamba **solo cuando esté confirmada** (`TODO: confirmar` *Prol. Manuel del Águila S/N, Barrio Calvario, Moyobamba, San Martín*). Ajustar el pin exacto en Google Maps.
- **Área de servicio:** Moyobamba, San Martín y Perú (si atienden envíos y asesorías nacionales).
- **Horario:** colocar el horario real confirmado por el equipo (reemplazando el horario `DEMO` de lunes a sábado, 8:00–18:00 si cambia).

### Paso 3: Descripción del perfil (máx. 750 caracteres, basada solo en hechos reales)
Ejemplo listo para copiar y pegar (492 caracteres):
> Escuela y laboratorio de café especial en Moyobamba, San Martín. Somos hijos de productores formados con estándares internacionales. En nuestra escuela Café del Huerto dictamos cursos presenciales con certificación SCA y CQI (barismo, catación, tueste y café verde) y talleres a medida. En el laboratorio realizamos catación, análisis de lotes, perfilamiento de tueste y asesoría en postcosecha. También tostamos nuestro propio café de origen San Martín bajo la marca Perro Bravo.

### Paso 4: Productos, servicios y fotos reales
- **Servicios:** listar los cursos principales (Barista Skills, Coffee Cupping, Brewing, Roasting, Green Coffee, Q Arabica Grader, Cursos personalizados) y los servicios del laboratorio (Análisis de lote, Perfilamiento de tueste, Asesoría en postcosecha, Capacitación de equipos).
- **Productos:** cargar las 5 ediciones **Perro Bravo** (`Old Times` S/ 25.00, `Floral` S/ 50.00, `Funky` S/ 40.00, `Mieles Negras` S/ 40.00, `Robusta` S/ 35.00), cada una enlazando a `https://casharpitas.com/es/cafe/<slug>/`.
- **Fotos:** subir **solo fotos reales** (aula Café del Huerto, mesa de cata, fachada/entrada para ayudar a ubicar el local, equipo trabajando, finca). **No subir** mockups IA ni fotos con menores en primer plano sin permiso expreso.
- **Verificación del perfil:** Google suele pedir verificación por video del local (mostrando calle, fachada y espacio de trabajo) o código postal/telefónico.

### Paso 5: Reseñas reales (cuando empiecen a llegar)
- Nunca inventar reseñas ni comprarlas.
- Al cerrar cada curso o entrega de café en Moyobamba, compartir el **enlace corto de reseñas** del perfil de Google por WhatsApp para que los alumnos y clientes reales cuenten su experiencia. Esas mismas reseñas (con permiso de la persona) pueden alimentar en el futuro la sección de Testimonios de la web.
