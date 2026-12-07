# Recorridos por público — de la entrada a la acción

> A2 (Arquitecto UX), 2026-12-06. Usa `docs/ux/mapa-del-sitio.md` y `docs/contenido/mapa-de-mensajes.md` (A1, v2).
> **Cómo se cuentan los clics:** desde que la página de entrada termina de cargar hasta que el usuario está en la acción (WhatsApp abierto con el mensaje escrito, o formulario enviado). El scroll no cuenta como clic; el clic de "Enviar" en WhatsApp o en el formulario sí.
> **Meta:** ninguna acción principal a más de **3 clics** desde Inicio, y a **1 clic** desde una ficha.

## Resumen

| Público | Entrada típica | Acción | Camino más corto | Clics |
|---|---|---|---|---|
| B2C aprender (sabe qué curso quiere) | Google "curso barista Moyobamba" → ficha | WhatsApp de inscripción | Ficha → **Inscríbete por WhatsApp** → Enviar | **2** |
| B2C aprender (explora) | Instagram → Inicio | WhatsApp de inscripción | Inicio → Quiero aprender → Inscríbete (en la tarjeta del curso) → Enviar | **3** |
| B2C aprender (no sabe por dónde empezar) | Inicio | WhatsApp de orientación | Inicio → Quiero aprender → "¿No sabes por dónde empezar?" → Enviar | **3** |
| B2C comprar café | Instagram @perrobravofarm → Café | WhatsApp de pedido | Café → **Pedir Floral por WhatsApp** → Enviar | **2** |
| B2C comprar café | Inicio | WhatsApp de pedido | Inicio → Quiero café → Pedir (edición) → Enviar | **3** |
| B2B cooperativa / productor | Inicio | Formulario "Hablemos de tu lote" | Inicio → Soy organización → Hablemos de tu lote (ancla) → [llenar] → Enviar | **3** |
| B2B que prefiere WhatsApp | Laboratorio | WhatsApp B2B | Laboratorio → WhatsApp (barra o cabecera) → Enviar | **2** |
| B2B tostador / importador | Google "café San Martín laboratorio cata" → Laboratorio | Formulario | Laboratorio → Hablemos de tu lote → Enviar | **2** |
| Institución | Nosotros (busca respaldo) → Laboratorio | Formulario | Nosotros → Soy organización (banda CTA) → Hablemos → Enviar | **3** |
| Cualquiera | Contacto | Formulario o WhatsApp | Contacto → Enviar | **1–2** |

---

## 1. B2C aprender — baristas, aficionados, jóvenes del café

**Lo que necesita para actuar:** saber que el curso existe en Moyobamba, que certifica (SCA/CQI), cuánto dura y que no necesita experiencia previa. Precio y fechas: "Consultar" (se resuelve en el chat).

### 1A. Llega desde Google o un enlace directo a un curso (el caso más eficiente)
```
[Google: "curso barista Moyobamba"]
   ↓
/es/escuela/barista-skills/        Ve: nombre, SCA, 3 días, presencial, niveles, "Consultar"
   │ clic 1: "Inscríbete por WhatsApp"   (arriba, o barra fija en móvil)
   ↓
WhatsApp abierto con: "Hola, quiero inscribirme en el curso SCA Barista Skills (nivel: ___). ¿Cuál es la próxima fecha y el precio?"
   │ clic 2: Enviar
   ✓ Conversión
```
**2 clics.** Alternativa: "Prefiero un formulario" → `/es/contacto/?tipo=curso&curso=barista-skills` (formulario precargado) → Enviar = 3 clics.

### 1B. Llega a Inicio (Instagram, boca a boca)
```
/es/   Ve en el primer scroll: H1 + 3 puertas
   │ clic 1: "Quiero aprender"
   ↓
/es/escuela/   Ve: H1 "Certifícate en café sin salir de San Martín" + 3 pruebas + 5 rutas
   │ (scroll) abre la ruta "Barra" en el acordeón (en móvil: tarjeta de ruta ya abierta, sin clic)
   │ clic 2: "Inscríbete" en la tarjeta de Barista Skills
   ↓
WhatsApp con mensaje del curso
   │ clic 3: Enviar
   ✓
```
**3 clics.** En escritorio, abrir un panel del acordeón es *hover*: no cuenta como clic. En táctil el primer toque abre el panel: puede sumar 1 (4 en el peor caso). Por eso **en móvil el acordeón es una lista de tarjetas ya abiertas** (ver `wireframes/escuela.md`).
Si quiere detalle antes de decidir: tarjeta → ficha (clic 2) → Inscríbete (clic 3) → Enviar (clic 4). Es el camino "informado"; se acepta 4 porque el usuario eligió leer.

### 1C. No sabe por dónde empezar
```
/es/escuela/   Ve el bloque "¿Por dónde empiezo?" (justo después de las rutas):
               "Nunca estudiaste café → Introduction to Coffee o un Foundation" (respuesta de A1)
   │ clic 2: "Te orientamos por WhatsApp"
   ↓
WhatsApp: "Hola, quiero estudiar café y no sé por qué curso empezar. Mi experiencia: ___"
   │ clic 3: Enviar
```
**3 clics** desde Inicio.

### Fricciones previstas y cómo se resuelven
| Fricción | Solución en la estructura |
|---|---|
| "¿Es oficial?" | Sello de entidad (SCA / CQI) en cada tarjeta y ficha + prueba "primeras certificaciones oficiales SCA en Moyobamba" en el hero de Escuela. |
| "¿Cuánto cuesta?" | "Consultar" explícito junto al CTA, con la promesa "te respondemos con la próxima fecha y el precio". Nunca un botón que no lleve a nada. |
| "No tengo experiencia" | Ruta "Empieza aquí" primera en el acordeón + bloque "¿Por dónde empiezo?". |
| Datos TODO (duración de 4 programas) | La tarjeta muestra "Duración: consultar" hasta que haya dato; no se deja vacío ni con "—". |

---

## 2. B2C comprar café — consumidor de especialidad

**Lo que necesita:** ver las 5 ediciones con precio, saber a qué sabe cada una, y pedir sin fricción. Envío: Moyobamba sin costo; resto del Perú por agencia, 2 a 5 días hábiles, costo según destino informado por WhatsApp (DEMO, `datos-demo.md` §2). Grano entero o molido a pedido (DEMO).

### 2A. Llega desde Instagram a Café
```
/es/cafe/   Ve en el primer scroll: H1 "Cinco ediciones. Un origen: San Martín." + las 5 bolsas con precio
   │ (scroll o clic en la bolsa) la edición se abre en la página (liquid transition; sin cambiar de URL obligatoriamente)
   │ clic 1: "Pedir Floral por WhatsApp — S/ 50.00"
   ↓
WhatsApp: "Hola, quiero pedir Perro Bravo Floral (250 g, S/ 50.00). Cantidad: ___. Ciudad de envío: ___."
   │ clic 2: Enviar
   ✓
```
**2 clics.** El botón de pedido está en cada edición dentro de `/es/cafe/`: no hace falta entrar a la ficha.

### 2B. Llega a Inicio
Inicio → "Quiero café" (1) → "Pedir [edición] por WhatsApp" (2) → Enviar (3). **3 clics.**
Atajo: el bloque Café de Inicio ya muestra las 5 bolsas; tocar una lleva a su ficha (1) → Pedir (2) → Enviar (3). También 3.

### 2C. No sabe cuál elegir
`/es/cafe/` tiene la guía "¿Cuál elijo?" (5 líneas de A1: dulce y chocolatoso → Old Times; floral → Floral; frutal → Funky; dulce profundo → Mieles Negras; intenso → Robusta). Cada línea es un enlace que **salta a la edición en la misma página** (ancla `#floral`), con su botón de pedido. Sigue en 2 clics + 1 de elección = **3**.

### 2D. Etapa 2 (para A7)
Mismo recorrido, el botón cambia: "Agregar al carrito" (1) → Carrito (2) → Pagar (3) → [datos y pago]. La ranura del botón ya existe en la etapa 1 (ver `wireframes/cafe.md` y `cafe-edicion.md`).

---

## 3. B2B — cooperativas, productores, tostadores, cafeterías, instituciones

**Lo que necesita:** entender rápido qué hacen con su lote, ver pruebas de resultados, y dejar su caso. El formulario B2B pide los datos que hacen falta para responder bien (organización, tipo, servicio, volumen aprox.).

### 3A. Cooperativa o productor desde Inicio
```
/es/   clic 1: "Soy organización"
   ↓
/es/laboratorio/   Ve: H1 "Del lote a la taza, y de vuelta a la finca." + CTA "Hablemos de tu lote" arriba
                   + before/after (lote antes / después) + 6 servicios + método en 4 pasos + pruebas (150 productores, Taza de Excelencia)
   │ clic 2: "Hablemos de tu lote" (salta a #hablemos, formulario al pie de la misma página)
   │ [llena: nombre, organización, tipo (cooperativa / productor / tostador / cafetería / institución / otro), servicio, volumen aprox., WhatsApp o correo, mensaje]
   │ clic 3: Enviar
   ↓
/es/contacto/gracias/  "Te respondemos en el día" (DEMO: `datos-demo.md` §6; horario lun–sáb 8:00–18:00, DEMO)
```
**3 clics.** Si en la tarjeta de un servicio toca "Consultar este servicio", el formulario se abre con ese servicio ya marcado (mismo número de clics, un campo menos).

### 3B. Prefiere WhatsApp (muy probable en productores)
Laboratorio → botón WhatsApp (cabecera, o barra fija en móvil) (1) → Enviar (2).
Mensaje: "Hola, somos [organización] y queremos hablar de nuestro lote / de un servicio del laboratorio."
**2 clics.** Por eso en Laboratorio el CTA principal del hero es doble: **Hablemos de tu lote** (formulario) y **WhatsApp** al lado.

> Nota de regla: el prompt de rol dice que en servicios "Consultar" el CTA principal es WhatsApp y el secundario el formulario. A1 propone el formulario como principal en B2B (necesita volumen y tipo de organización). **Propuesta A2:** en Laboratorio, **WhatsApp principal** (regla del rol, y es el canal real de productores) con el texto de A1 "Hablemos de tu lote", y formulario como secundario "Prefiero dejar mis datos". Así se cumplen las dos cosas. Decide Eduardo en la puerta 1.

### 3C. Tostador o importador desde Google
Llega a `/es/laboratorio/` o `/en/lab/` → "Hablemos de tu lote" (1) → Enviar (2). **2 clics.**
Si busca comprar café verde: Laboratorio `#cafe-verde` → "Consulte lotes disponibles" (WhatsApp, 1) → Enviar (2). **2 clics.** (DEMO: por consulta; sin volúmenes ni puntajes prometidos.)
En EN el formulario es el mismo; el selector de idioma conserva el ancla.

### 3D. Institución que busca respaldo
Entra por Nosotros (historia, equipo, logros) → banda CTA "¿Trabajas con productores? Hablemos" (1) → Laboratorio #hablemos → Enviar (2–3). **3 clics.**

### 3E. Cafetería que quiere capacitar a su equipo
Puede entrar por Escuela o por Laboratorio. Las dos tienen la salida:
- Escuela → ruta "A tu medida" → "Capacitación para tu equipo" → WhatsApp (3 clics desde Inicio).
- Laboratorio → servicio "Capacitación de equipos" → Consultar → Enviar (3).
Confirmado como servicio "Capacitación de equipos" (cooperativas, cafeterías, instituciones) en `datos-demo.md` §3 (DEMO).

---

## 4. Recorridos secundarios

| Quién | Desde | Hacia | Clics |
|---|---|---|---|
| Cualquiera que cambia de idioma | cualquier página ES | misma página EN | 1 (mantiene página y ancla) |
| Alumno que terminó un curso | ficha de curso, bloque "Qué sigue" | siguiente curso de su ruta | 1 |
| Comprador de café curioso | ficha de edición, bloque "Quién lo hace" | Nosotros | 1 |
| Alumno que quiere ver el lugar | Contacto | mapa de Moyobamba (enlace a Google Maps) | 1 |
| Usuario en 404 | 404 | las 3 puertas + Contacto | 1 |

## 5. Mensajes prellenados de WhatsApp (estructura; A1 redacta el texto final)

Número: **51 986 429 960** (`https://wa.me/51986429960?text=…`, texto codificado).

| Dónde | Mensaje ES (borrador de estructura) | EN |
|---|---|---|
| Cabecera / Inicio / Nosotros | "Hola, vengo de la web de Casharpitas y quiero información." | "Hi, I found Casharpitas online and would like some information." |
| Escuela (general) | "Hola, quiero estudiar café y no sé por qué curso empezar." | "Hi, I want to study coffee and need help choosing a course." |
| Ficha de curso | "Hola, quiero inscribirme en {curso} (nivel: ___). ¿Próxima fecha, precio y cupos?" | "Hi, I'd like to enrol in {course} (level: ___). Next date and price?" |
| Cursos a medida | "Hola, quiero un curso a medida para ___ personas sobre ___." | — |
| Laboratorio (general) | "Hola, somos ___ y queremos hablar de nuestro lote." | "Hi, we are ___ and want to talk about our coffee lot." |
| Servicio | "Hola, nos interesa {servicio} para ___ (volumen aprox.: ___)." | "Hi, we're interested in {service} for ___ (approx. volume: ___)." |
| Edición | "Hola, quiero pedir Perro Bravo {edición} (250 g, S/ {precio}). ¿Grano o molido?: ___. Cantidad: ___. Ciudad: ___." | "Hi, I'd like to order Perro Bravo {edition} (250 g, S/ {price}). Qty: ___. City: ___." |
| Café (general) | "Hola, quiero pedir café Perro Bravo." | "Hi, I'd like to order Perro Bravo coffee." |

Reglas: siempre se dice de qué página viene; los huecos `___` invitan a completar sin obligar; nunca se promete precio o fecha que no esté en el sitio.

## 6. Formulario único con tipo de consulta (en `/es/contacto/` y en `#hablemos` de Laboratorio)

Un solo formulario, dos lugares. El campo **"¿En qué te ayudamos?"** cambia los campos visibles:

| Tipo | Campos extra |
|---|---|
| Quiero inscribirme en un curso | Curso (lista de 10), nivel (si aplica) |
| Soy organización / mi lote | Tipo de organización, servicio de interés (Análisis de lote · Perfilamiento de tueste · Asesoría en postcosecha · Capacitación de equipos · Café verde · Visita), volumen aproximado |
| Quiero comprar café | Edición(es), grano o molido (y método), cantidad, ciudad (en la etapa 2 esto pasa al carrito) |
| Otra consulta | — |

Siempre: nombre, WhatsApp o correo (uno de los dos obligatorio), mensaje, consentimiento con enlace a Privacidad.
Precarga por URL: `?tipo=curso&curso=barista-skills`, `?tipo=organizacion&servicio=postcosecha`, `?tipo=cafe&edicion=floral`.
Envío: `TODO:` A5 propone el servicio (GitHub Pages es estático: Formspree, Web3Forms o similar; en Hostinger, PHP). Sin JavaScript, el formulario sigue funcionando con todos los campos visibles.

## 7. Visitas (B2B y alumnos)
Visitas al laboratorio y a Casharpitas Farm con cita previa por WhatsApp (DEMO, `datos-demo.md` §3): Laboratorio `#visitas` → "Agendar visita por WhatsApp" (1) → Enviar (2). Responde la objeción de A1 del tostador que quiere conocer las fincas.
