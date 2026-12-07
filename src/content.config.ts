/**
 * Colecciones de contenido (Astro 7: este archivo va en src/content.config.ts;
 * los datos van en src/content/<colección>/<idioma>/…, carpeta de A1).
 *
 * ESQUEMAS PROVISIONALES de A5 (fase 1) para que el proyecto compile.
 * TODO(A1): ajustar campos cuando A1 entregue su modelo de contenido. Se basan en
 * docs/brief.md (respuestas de Eduardo del 2026-12-06).
 *
 * Convención bilingüe: cada entrada lleva `lang` y `key` (igual en es y en) para
 * enlazar la traducción; el slug de la URL puede traducirse.
 */
import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const lang = z.enum(['es', 'en']);
const base = {
  lang,
  /** Identificador común a ambas traducciones (p. ej. 'barista-skills'). */
  key: z.string(),
  slug: z.string(),
  title: z.string(),
  description: z.string(),
  draft: z.boolean().default(false),
};

const md = (dir: string) => glob({ pattern: '**/*.{md,mdx}', base: `./src/content/${dir}` });

/** Páginas de texto (Nosotros, manifiesto, legales…). */
const paginas = defineCollection({
  loader: md('paginas'),
  schema: ({ image }) => z.object({ ...base, cover: image().optional(), coverAlt: z.string().optional() }),
});

/** Cursos: precio y fechas = "Consultar" (decisión de Eduardo). Inscripción por WhatsApp y formulario. */
const cursos = defineCollection({
  loader: md('cursos'),
  schema: ({ image }) =>
    z.object({
      ...base,
      certifier: z.enum(['SCA', 'CQI', 'propio']),
      level: z.string().optional(), // Foundation / Intermediate / Professional…
      duration: z.string().optional(), // "3 días"; vacío = TODO
      modality: z.enum(['presencial', 'virtual', 'mixto']).default('presencial'),
      order: z.number().default(0),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      /** Mensaje prellenado de WhatsApp. */
      whatsappMessage: z.string().optional(),
    }),
});

/** Servicios de laboratorio (B2B). */
const servicios = defineCollection({
  loader: md('servicios'),
  schema: ({ image }) =>
    z.object({
      ...base,
      order: z.number().default(0),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      whatsappMessage: z.string().optional(),
    }),
});

/**
 * Ediciones Perro Bravo. Preparada para la etapa 2 (marketplace): sku, precio en céntimos,
 * moneda, peso, stock y disponibilidad. En la etapa 1 solo se muestran y se piden por WhatsApp.
 */
const cafes = defineCollection({
  loader: md('cafes'),
  schema: ({ image }) =>
    z.object({
      ...base,
      sku: z.string(),
      variety: z.string(),
      process: z.string().optional(),
      notes: z.array(z.string()),
      body: z.string().optional(),
      finish: z.string().optional(),
      origin: z.string().default('San Martín, Perú'),
      weightGrams: z.number().int().positive().default(250),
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
    }),
});

/** Equipo. Sin apellido inventado: si falta, se deja vacío (TODO en el contenido). */
const equipo = defineCollection({
  loader: md('equipo'),
  schema: ({ image }) =>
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
    }),
});

export const collections = { paginas, cursos, servicios, cafes, equipo };
