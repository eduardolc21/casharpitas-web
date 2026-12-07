# Wireframe — Contacto (`/es/contacto/` · `/en/contact/`)

**Objetivo de la página:** que cualquiera nos escriba por el canal que prefiera, y que el mensaje llegue clasificado. Corrige el error de la web actual: contacto sin formulario ni datos.
**Protagonistas:** ninguno. Microinteracción: Overshoot en botones.

```
ESCRITORIO                                               MÓVIL
┌──────────────────────────────────────────────┐         ┌──────────────────────┐
│ H1 Hablemos de café.                         │         │ H1 Hablemos de café. │
│ Respondemos en el día (DEMO)                 │         │ [WhatsApp 986 429 960]│
│ ┌────────────────────┐ ┌───────────────────┐ │         │ [Escribir correo]    │
│ │ WhatsApp           │ │ FORMULARIO        │ │         │ @perrobravofarm      │
│ │ 986 429 960 [Abrir]│ │ ¿En qué te        │ │         ├──────────────────────┤
│ │ Correo             │ │ ayudamos? (4)     │ │         │ FORMULARIO           │
│ │ infoperrobravo@…   │ │ Nombre            │ │         │ …                    │
│ │ Instagram          │ │ WhatsApp o correo │ │         ├──────────────────────┤
│ │ @perrobravofarm    │ │ [campos según tipo│ │         │ Dónde estamos + mapa │
│ │ Horario lun–sáb    │ │ Mensaje           │ │         └──────────────────────┘
│ │ 8:00–18:00 (DEMO)  │ │ [✓] Privacidad    │ │
│ └────────────────────┘ │ [Enviar]          │ │
│                        └───────────────────┘ │
│ Dónde estamos: Moyobamba + mapa              │
└──────────────────────────────────────────────┘
```

## 1. Cabecera + canales directos
- **Objetivo:** el canal más rápido a la vista.
- **Contenido:** H1 (A1) p. ej. "Hablemos de café." · "Te respondemos en el día" (DEMO). Canales: **WhatsApp 986 429 960** (botón que abre `wa.me` con el mensaje general) · **infoperrobravo@gmail.com** (`mailto:`) · **Instagram @perrobravofarm** · horario lun–sáb 8:00–18:00 (DEMO).
- **Efecto:** ninguno.
- **CTA:** "Escríbenos por WhatsApp" · "Enviar un correo".
- **Móvil:** canales primero, como botones a todo el ancho (en móvil WhatsApp gana al formulario).

## 2. Formulario
- **Objetivo:** recoger el caso clasificado (idea G&G: "¿en qué te ayudamos?").
- **Contenido:** ver `recorridos.md` §6. Selector "¿En qué te ayudamos?" con 4 opciones (curso · organización/lote · comprar café · otra), campos extra según la opción, precarga por URL (`?tipo=…`). Campos comunes: nombre, WhatsApp o correo (uno obligatorio), mensaje, consentimiento con enlace a Privacidad. Campo trampa oculto anti-spam.
  Validación en línea al salir del campo, mensajes de error junto al campo y en texto (no solo color). Sin JS: todos los campos visibles y envío normal.
- **Efecto:** ninguno.
- **CTA:** "Enviar" → `/es/contacto/gracias/`.
- **Móvil:** una columna, campos a todo el ancho, teclado adecuado (`type=tel`, `type=email`), botón a todo el ancho.

## 3. Dónde estamos
- **Objetivo:** ubicar a Casharpitas en Moyobamba (y para quien envía muestras).
- **Contenido:** "Prol. Manuel del Águila S/N, Barrio Calvario, Moyobamba, San Martín" `TODO: confirmar`. Mapa: **Moyobamba sin pin exacto** (brief: no prometer la ubicación). Recomendación: imagen estática del mapa (liviana, sin cookies) que abre Google Maps al tocar; no un iframe en la carga inicial.
  Bloque "Envío de muestras" con la misma dirección y el rotulado (enlace a `/es/laboratorio/#muestras`).
- **Efecto:** Mask transition (m) al revelar el mapa.
- **CTA:** "Abrir en Google Maps".
- **Móvil:** mapa a todo el ancho, alto 240 px.

## 4. Atajos por público
- **Contenido:** 3 líneas: "¿Quieres estudiar? → Escuela" · "¿Tienes un lote? → Laboratorio" · "¿Quieres café? → Café".
- Reemplaza a la banda CTA del pie en esta página.
