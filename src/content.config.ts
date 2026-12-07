/**
 * Colecciones de contenido (Astro 7: este archivo va en src/content.config.ts;
 * los datos van en src/content/<colección>/<idioma>/…, carpeta de A1).
 *
 * Lo mantiene A5; los CAMPOS los decide A1 (docs/contenido/propuesta-esquemas.md, 2026-12-06).
 *
 * Convención bilingüe: cada entrada lleva `lang` y `key` (igual en es y en) para
 * enlazar la traducción; el slug de la URL puede traducirse.
 *
 * Datos simulados (docs/datos-demo.md): `demo: true` + `demoFields` con los campos simulados.
 * En el cuerpo Markdown, el texto simulado va entre <!-- DEMO: … --> y <!-- /DEMO -->.
 * Todo se encuentra con: grep -rn "DEMO" src/content
 */
import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const CONSULTAR = 'Consultar';
const lang = z.enum(['es', 'en']);

const demo = {
  /** true si la entrada contiene algún dato simulado (docs/datos-demo.md). */
  demo: z.boolean().default(false),
  /** Campos del frontmatter que son simulados, p. ej. ['duration', 'levels']. */
  demoFields: z.array(z.string()).default([]),
};

const base = {
  lang,
  /** Identificador común a ambas traducciones (p. ej. 'barista-skills'). */
  key: z.string(),
  slug: z.string(),
  title: z.string(),
  description: z.string(),
  draft: z.boolean().default(false),
  ...demo,
};

/** `demoFields` exige `demo: true` y solo admite nombres de campos que existan en el esquema. */
function checkDemo<T extends z.ZodObject>(schema: T) {
  const keys = Object.keys(schema.shape);
  return schema.superRefine((d: any, ctx) => {
    if (d.demoFields.length && !d.demo) {
      ctx.addIssue({ code: 'custom', path: ['demo'], message: 'demoFields sin demo: true' });
    }
    for (const f of d.demoFields) {
      if (!keys.includes(f)) {
        ctx.addIssue({ code: 'custom', path: ['demoFields'], message: `demoFields: "${f}" no es un campo de esta colección` });
      }
    }
  });
}

const md = (dir: string) =>
  glob({
    pattern: '**/*.{md,mdx}',
    base: `./src/content/${dir}`,
    // Evita colisiones de slug/ID entre /es/ y /en/ en Astro 7 glob-loader (QA #2).
    generateId: ({ entry }) => entry.replace(/\.mdx?$/, ''),
  });

/** Páginas de texto (Nosotros, manifiesto, legales…). */
const paginas = defineCollection({
  loader: md('paginas'),
  schema: ({ image }) =>
    checkDemo(z.object({ ...base, cover: image().optional(), coverAlt: z.string().optional() })),
});

/** Cursos: precio y fechas = "Consultar" (decisión de Eduardo). Inscripción por WhatsApp y formulario. */
const cursos = defineCollection({
  loader: md('cursos'),
  schema: ({ image }) =>
    checkDemo(
      z.object({
        ...base,
        /** Bajada corta (1 línea) bajo el H1 de la ficha del curso. */
        tagline: z.string().optional(),
        /** Nombre oficial del programa ("Q Arabica Grader", "Barista Skills"), aparte de `title`. */
        program: z.string(),
        certifier: z.enum(['SCA', 'CQI', 'propio']),
        /** Para agrupar en Escuela. */
        group: z.enum(['sca', 'programa', 'personalizado']),
        /** Ruta de aprendizaje: agrupación de Escuela aprobada en la Puerta 1. */
        route: z.enum(['empieza-aqui', 'barra', 'cata', 'tueste-y-cafe-verde', 'a-tu-medida']),
        /** Líneas del reverso de la tarjeta (flip). */
        highlights: z.array(z.string()).default([]),
        /** `key` de los cursos que siguen ("Qué sigue después"); valen en ES y EN. */
        next: z.array(z.string()).default([]),
        /** Foundation · Intermediate · Professional… (los SCA tienen varios). */
        levels: z.array(z.string()).default([]),
        prerequisite: z.string().optional(),
        duration: z.string().optional(), // "3 días"; vacío = TODO
        modality: z.enum(['presencial', 'virtual', 'mixto']).default('presencial'),
        price: z.string().default(CONSULTAR),
        dates: z.string().default(CONSULTAR),
        order: z.number().default(0),
        cover: image().optional(),
        coverAlt: z.string().optional(),
        /** Mensaje prellenado de WhatsApp. */
        whatsappMessage: z.string().optional(),
      }),
    ),
});

/** Servicios de laboratorio (B2B). */
const servicios = defineCollection({
  loader: md('servicios'),
  schema: ({ image }) =>
    checkDemo(
      z.object({
        ...base,
        includes: z.array(z.string()).default([]),
        /** Muestra requerida: "1 kg de pergamino o 350 g de café oro". */
        sample: z.string().optional(),
        /** Plazo de entrega de resultados: "5 días hábiles". */
        turnaround: z.string().optional(),
        price: z.string().default(CONSULTAR),
        audience: z.array(z.enum(['cooperativa', 'productor', 'tostador', 'cafeteria', 'institucion'])).default([]),
        order: z.number().default(0),
        cover: image().optional(),
        coverAlt: z.string().optional(),
        whatsappMessage: z.string().optional(),
      }),
    ),
});

/**
 * Ediciones Perro Bravo. Preparada para la etapa 2 (marketplace): sku, precio en céntimos,
 * moneda, peso, stock y disponibilidad. En la etapa 1 solo se muestran y se piden por WhatsApp.
 */
const cafes = defineCollection({
  loader: md('cafes'),
  schema: ({ image }) =>
    checkDemo(
      z.object({
        ...base,
        /** Nombre de la edición ("Old Times", "Mieles Negras"), aparte de `title`. */
        edition: z.string(),
        sku: z.string(),
        variety: z.string(),
        process: z.string().optional(),
        notes: z.array(z.string()),
        body: z.string().optional(),
        finish: z.string().optional(),
        origin: z.string().default('San Martín, Perú'),
        weightGrams: z.number().int().positive().default(250),
        /** Presentaciones disponibles (molienda a pedido). */
        grind: z.array(z.enum(['grano', 'filtro', 'espresso', 'prensa', 'moka'])).default([]),
        /** La bolsa lleva la fecha de tueste. */
        roastDateOnBag: z.boolean().default(false),
        /** Quién envasa, tal como dice la etiqueta. */
        packer: z.string().optional(),
        priceCents: z.number().int().nonnegative(), // S/ 25.00 → 2500
        currency: z.literal('PEN').default('PEN'),
        available: z.boolean().default(true),
        stock: z.number().int().nonnegative().optional(), // etapa 2
        color: z.object({ band: z.string(), card: z.string(), text: z.string().optional() }),
        order: z.number().default(0),
        image: image().optional(),
        imageAlt: z.string().optional(),
        /** true si la imagen es un mockup IA (aprobado para la demo; cambiar antes de casharpitas.com). */
        imageIsAI: z.boolean().default(false),
        /** Mensaje prellenado de WhatsApp para pedir esta edición. */
        whatsappMessage: z.string().optional(),
      }),
    ),
});

/** Equipo. Sin apellidos ni cargos simulados: si falta, solo el nombre. */
const equipo = defineCollection({
  loader: md('equipo'),
  schema: ({ image }) =>
    checkDemo(
      z.object({
        lang,
        key: z.string(),
        name: z.string(),
        role: z.string(),
        certifications: z.array(z.string()).default([]),
        order: z.number().default(0),
        photo: image().optional(),
        photoAlt: z.string().optional(),
        photoIsAI: z.boolean().default(false),
        related: z.array(reference('cursos')).optional(),
        ...demo,
      }),
    ),
});

export const collections = { paginas, cursos, servicios, cafes, equipo };
