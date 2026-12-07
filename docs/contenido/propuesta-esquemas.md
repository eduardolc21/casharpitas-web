# Propuesta de A1 para `src/content.config.ts` (lo mantiene A5)

> A1, 2026-12-06. Sale de los esquemas provisionales de A5 (main `c6dab00`), de `docs/datos-demo.md` y del mapa de mensajes v3.
> A1 no toca `src/content.config.ts`. A5 decide y aplica.

## 1. Marcar datos de demo (lo pide el Líder)

**Dos niveles:** una bandera por entrada y la lista de campos simulados. Así se sabe *qué* reemplazar, no solo *dónde*.

```ts
const demo = {
  /** true si la entrada contiene algún dato simulado (docs/datos-demo.md). */
  demo: z.boolean().default(false),
  /** Campos del frontmatter que son simulados, p. ej. ['duration', 'level']. */
  demoFields: z.array(z.string()).default([]),
};

const base = { lang, key, slug, title, description, draft, ...demo };
// `equipo` no usa `base`: añadirle `...demo` también.
```

Validación sugerida (opcional): `.refine(d => !d.demoFields.length || d.demo, 'demoFields sin demo: true')`.

**En el cuerpo Markdown**, el texto simulado va entre comentarios:
```md
<!-- DEMO: datos-demo §2 -->
Tostamos cada semana y la fecha de tueste va en cada bolsa.
<!-- /DEMO -->
```
Con eso, `grep -rn "DEMO" src/content` encuentra todo, en el frontmatter y en el cuerpo.

**Uso en el sitio (opcional, para A5):** en `import.meta.env.DEV` o con `?demo=1`, resaltar las entradas `demo: true`. En la build de casharpitas.com, avisar en consola si queda alguna con `demo: true`.

## 2. Campos que necesito para los textos de la fase 2

### `cursos`
| Campo | Tipo | Por qué |
|---|---|---|
| `certifier` | ya existe: `'SCA' \| 'CQI' \| 'propio'` | Q Arabica Grader = CQI |
| `program` | `z.string()` | Nombre oficial ("Q Arabica Grader", "Barista Skills"), aparte de `title` |
| `levels` | `z.array(z.string())` | Los SCA tienen varios niveles (Foundation · Intermediate · Professional). Reemplaza `level` |
| `prerequisite` | `z.string().optional()` | "Requiere experiencia en cata" (Q Grader) |
| `price` / `dates` | `z.string().default('Consultar')` | Decisión de Eduardo; así nadie lo olvida |
| `group` | `z.enum(['sca', 'programa', 'personalizado'])` | Para agrupar en la página de Escuela |

### `servicios`
| Campo | Tipo | Por qué |
|---|---|---|
| `includes` | `z.array(z.string())` | Qué incluye (ficha) |
| `sample` | `z.string().optional()` | "1 kg de pergamino o 350 g de café oro" |
| `turnaround` | `z.string().optional()` | "5 días hábiles" |
| `price` | `z.string().default('Consultar')` | |
| `audience` | `z.array(z.enum(['cooperativa','productor','tostador','cafeteria','institucion']))` | Recorridos B2B de A2 |

### `cafes`
| Campo | Tipo | Por qué |
|---|---|---|
| `edition` | `z.string()` | "Old Times", "Mieles Negras" (aparte de `title`) |
| `grind` | `z.array(z.enum(['grano','filtro','espresso','prensa','moka']))` | `DEMO:` molienda a pedido |
| `roastDate` | `z.boolean().default(true)` | "Fecha de tueste en cada bolsa" (`DEMO:`) |
| `packer` | `z.string().optional()` | "Línea Verde Remasa S.A.C." (sale de la etiqueta) |
| `sku`, `stock`, `weightGrams` | ya existen | Etapa 2 (el plan pide `peso_g`: vale `weightGrams`) |

### `equipo`
Sin cambios, salvo `...demo`. Regla: no hay apellidos ni cargos simulados (Jens, Tito: solo el nombre).

### Global (`src/i18n/` o `src/content/paginas/`)
Los contactos ya están centralizados en `src/config.ts` (A5: `WHATSAPP_NUMBER`, `CONTACT_EMAIL`, `INSTAGRAM_*`, `whatsappUrl()`). Propongo añadir ahí `ADDRESS` (con comentario `TODO: confirmar`) y `HOURS` (con comentario `DEMO:` lunes a sábado, 8:00–18:00), para que el pie, Contacto y el JSON-LD usen la misma fuente.
