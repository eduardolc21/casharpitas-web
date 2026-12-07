/**
 * Helpers puros y tipados de SEO, Open Graph y JSON-LD (A1, fase 3).
 *
 * Pensados para que A5 los importe en BaseLayout.astro y en las páginas sin lógica extra:
 *   import {
 *     organizationJsonLd,
 *     localBusinessJsonLd,
 *     courseJsonLd,
 *     productJsonLd,
 *     breadcrumbJsonLd,
 *     getPageOg,
 *     serializeJsonLd,
 *   } from '../i18n/seo';
 *
 * Reglas:
 * - Cero datos inventados: sin calificaciones, sin reseñas, sin coordenadas no confirmadas,
 *   sin fechas ni precios numéricos en cursos ("Consultar" / "Inquire").
 * - `ADDRESS.street` solo entra en JSON-LD cuando `ADDRESS.confirmed === true` (TODO: confirmar).
 * - `HOURS` proviene de `src/config.ts` y lleva marca `DEMO:` (docs/datos-demo.md §6).
 */
import {
  ADDRESS,
  CONTACT_EMAIL,
  HOURS,
  HTML_LANG,
  INSTAGRAM_URL,
  OG_LOCALE,
  SITE_NAME,
  WHATSAPP_NUMBER,
  type Locale,
} from '../config';

export type PageKey =
  | 'inicio'
  | 'escuela'
  | 'laboratorio'
  | 'cafe'
  | 'nosotros'
  | 'contacto'
  | 'gracias'
  | 'privacidad'
  | '404';

export type JsonLdObject = Record<string, unknown>;

export interface OgMeta {
  title: string;
  description: string;
  type: 'website' | 'product';
  locale: string;
  alternateLocale: string;
  siteName: string;
  imageAlt: string;
}

export interface SiteContext {
  /** URL base absoluta del sitio, p. ej. `https://eduardolc21.github.io/casharpitas-web` o `https://casharpitas.com`. */
  siteUrl: string;
  lang: Locale;
}

export interface OrganizationOptions extends SiteContext {
  /** URL absoluta del logo optimizado (opcional hasta que A5 publique la ruta definitiva). */
  logoUrl?: string;
}

export interface LocalBusinessOptions extends SiteContext {
  /** URL absoluta de la foto representativa del local/laboratorio (opcional). */
  imageUrl?: string;
  /** Incluir el horario simulado de `HOURS` (DEMO: datos-demo §6). Por defecto true en la demo. */
  includeDemoHours?: boolean;
}

export interface CourseSeoInput {
  program: string;
  title: string;
  description: string;
  certifier: 'SCA' | 'CQI' | 'propio';
  levels?: readonly string[];
  duration?: string;
  modality?: 'presencial' | 'virtual' | 'mixto';
  prerequisite?: string;
}

export interface CourseJsonLdOptions extends SiteContext {
  /** URL canónica absoluta de la ficha del curso. */
  pageUrl: string;
  imageUrl?: string;
}

export interface ProductSeoInput {
  edition: string;
  title: string;
  description: string;
  sku: string;
  variety: string;
  process?: string;
  notes: readonly string[];
  origin?: string;
  weightGrams: number;
  priceCents: number;
  currency: 'PEN';
  available: boolean;
  packer?: string;
}

export interface ProductJsonLdOptions extends SiteContext {
  /** URL canónica absoluta de la ficha de la edición. */
  pageUrl: string;
  imageUrl?: string;
}

export interface BreadcrumbItem {
  name: string;
  url: string;
}

function stripTrailingSlash(url: string): string {
  return url.replace(/\/+$/, '');
}

function otherLocale(lang: Locale): Locale {
  return lang === 'es' ? 'en' : 'es';
}

function buildPostalAddress(): JsonLdObject {
  const address: JsonLdObject = {
    '@type': 'PostalAddress',
    addressLocality: ADDRESS.city,
    addressRegion: ADDRESS.region,
    addressCountry: ADDRESS.country,
  };
  // TODO: cuando Eduardo confirme la dirección exacta, ADDRESS.confirmed pasará a true en src/config.ts
  if (ADDRESS.confirmed) {
    address.streetAddress = ADDRESS.street;
  }
  return address;
}

/**
 * Evita duplicar "· Casharpitas" cuando una entrada ya incluye el nombre de marca en su `title`.
 * Útil para BaseLayout.astro si recibe `entry.data.title`.
 */
export function formatDocumentTitle(title: string): string {
  if (title === SITE_NAME || title.includes(SITE_NAME)) return title;
  // R2-5: el sufijo de marca solo se agrega si el <title> final cabe en 60 caracteres
  // (la marca sigue en og:site_name y en los datos estructurados).
  const conMarca = `${title} · ${SITE_NAME}`;
  return conMarca.length <= 60 ? conMarca : title;
}

/**
 * Textos Open Graph por página e idioma (títulos <= 60 caracteres, descripciones <= 155).
 * Las rutas de `og:image` las define A5 cuando optimice los activos.
 */
export const OG_PAGES: Record<Locale, Record<PageKey, { title: string; description: string; imageAlt: string }>> = {
  es: {
    inicio: {
      title: 'Casharpitas · Escuela y laboratorio de café de San Martín',
      description: 'Cursos SCA y CQI en Moyobamba, laboratorio de catación y postcosecha, y el café Perro Bravo. Poco floro, más acción, más café.',
      imageAlt: 'Casharpitas: café de especialidad de San Martín, de la finca a la taza',
    },
    escuela: {
      title: 'Escuela Café del Huerto · Cursos SCA y CQI en Moyobamba',
      description: 'Diez cursos presenciales de barista, catación, tueste y café verde con certificación oficial SCA y CQI en Moyobamba.',
      imageAlt: 'Alumnos y docentes practicando en la escuela de café Café del Huerto en Moyobamba',
    },
    laboratorio: {
      title: 'Laboratorio de café en Moyobamba · Casharpitas',
      description: 'Catación, análisis físico y sensorial de lotes, perfilamiento de tueste y asesoría en postcosecha para todo el Perú.',
      imageAlt: 'Mesa de catación y evaluación de muestras de café en San Martín',
    },
    cafe: {
      title: 'Perro Bravo · Cinco ediciones de café de San Martín',
      description: 'Old Times, Floral, Funky, Mieles Negras y Robusta. Café tostado de especialidad, 250 g desde S/ 25.00. Envíos a todo el Perú.',
      imageAlt: 'Las cinco ediciones de café tostado Perro Bravo de San Martín',
    },
    nosotros: {
      title: 'Somos hijos de productores de café · Casharpitas',
      description: 'Estudiamos café con estándares internacionales y volvimos a la finca en San Martín. Conoce nuestra historia y al equipo.',
      imageAlt: 'Equipo de Casharpitas en una finca de café de San Martín',
    },
    contacto: {
      title: 'Hablemos de café · Contacto Casharpitas Moyobamba',
      description: 'Escríbenos por WhatsApp al 986 429 960 o por correo para cursos, análisis de lotes o pedidos de café Perro Bravo.',
      imageAlt: 'Casharpitas en Moyobamba, San Martín, Perú',
    },
    gracias: {
      title: 'Recibimos tu mensaje · Casharpitas',
      description: 'Gracias por escribirnos. Te respondemos pronto desde Moyobamba.',
      imageAlt: 'Casharpitas, escuela y laboratorio de café en Moyobamba',
    },
    privacidad: {
      title: 'Política de privacidad · Casharpitas',
      description: 'Cómo cuidamos los datos que nos envías desde los formularios de Casharpitas.',
      imageAlt: 'Casharpitas, Moyobamba, San Martín',
    },
    '404': {
      title: 'Página no encontrada · Casharpitas',
      description: 'Esta página no existe. Vuelve al inicio para explorar la escuela, el laboratorio o el café Perro Bravo.',
      imageAlt: 'Casharpitas, café de San Martín',
    },
  },
  en: {
    inicio: {
      title: 'Casharpitas · Specialty Coffee School & Lab in Peru',
      description: 'SCA and CQI courses in Moyobamba, coffee cupping and post-harvest lab, and Perro Bravo roasted coffee. Less talk, more action.',
      imageAlt: 'Casharpitas: specialty coffee from San Martín, Peru, from farm to cup',
    },
    escuela: {
      title: 'Café del Huerto School · SCA & CQI Courses in Peru',
      description: 'Ten in-person barista, cupping, roasting, and green coffee courses with official SCA and CQI certification in Moyobamba.',
      imageAlt: 'Students and instructors practicing at Café del Huerto coffee school in Moyobamba',
    },
    laboratorio: {
      title: 'Coffee Cupping Lab in Moyobamba, Peru · Casharpitas',
      description: 'Lot analysis, SCA cupping, roast profiling, and on-farm post-harvest advisory for cooperatives, producers, and roasters across Peru.',
      imageAlt: 'Coffee cupping table and green coffee sample evaluation in San Martín, Peru',
    },
    cafe: {
      title: 'Perro Bravo · Five Coffee Editions from San Martín',
      description: 'Old Times, Floral, Funky, Mieles Negras, and Robusta. Roasted specialty coffee from Peru, 250 g from S/ 25.00. Ships across Peru.',
      imageAlt: 'The five Perro Bravo roasted coffee editions from San Martín, Peru',
    },
    nosotros: {
      title: 'We’re Children of Coffee Farmers · Casharpitas',
      description: 'We trained to international coffee standards and returned to the farm in San Martín, Peru. Read our story and meet the team.',
      imageAlt: 'The Casharpitas team on a coffee farm in San Martín, Peru',
    },
    contacto: {
      title: 'Let’s Talk Coffee · Contact Casharpitas in Peru',
      description: 'Reach us on WhatsApp at +51 986 429 960 or by email for SCA courses, lot analysis, or Perro Bravo coffee orders.',
      imageAlt: 'Casharpitas in Moyobamba, San Martín, Peru',
    },
    gracias: {
      title: 'We Got Your Message · Casharpitas',
      description: 'Thank you for reaching out. Our team in Moyobamba will reply soon.',
      imageAlt: 'Casharpitas specialty coffee school and lab in Moyobamba',
    },
    privacidad: {
      title: 'Privacy Policy · Casharpitas',
      description: 'How Casharpitas handles personal data submitted through our website contact forms.',
      imageAlt: 'Casharpitas, Moyobamba, San Martín, Peru',
    },
    '404': {
      title: 'Page Not Found · Casharpitas',
      description: 'This page does not exist. Return home to explore our coffee school, lab, or Perro Bravo editions.',
      imageAlt: 'Casharpitas, San Martín coffee',
    },
  },
};

export function getPageOg(key: PageKey, lang: Locale): OgMeta {
  const entry = OG_PAGES[lang][key];
  return {
    title: entry.title,
    description: entry.description,
    type: 'website',
    locale: OG_LOCALE[lang],
    alternateLocale: OG_LOCALE[otherLocale(lang)],
    siteName: SITE_NAME,
    imageAlt: entry.imageAlt,
  };
}

export function getCourseOg(course: Pick<CourseSeoInput, 'program' | 'title' | 'description'>, lang: Locale): OgMeta {
  return {
    title: course.title,
    description: course.description,
    type: 'website',
    locale: OG_LOCALE[lang],
    alternateLocale: OG_LOCALE[otherLocale(lang)],
    siteName: SITE_NAME,
    imageAlt:
      lang === 'es'
        ? `Curso ${course.program} en la escuela Café del Huerto, Moyobamba`
        : `${course.program} course at Café del Huerto school in Moyobamba, Peru`,
  };
}

export function getProductOg(cafe: Pick<ProductSeoInput, 'edition' | 'title' | 'description' | 'weightGrams'>, lang: Locale): OgMeta {
  return {
    title: cafe.title,
    description: cafe.description,
    type: 'product',
    locale: OG_LOCALE[lang],
    alternateLocale: OG_LOCALE[otherLocale(lang)],
    siteName: SITE_NAME,
    imageAlt:
      lang === 'es'
        ? `Bolsa de café tostado Perro Bravo ${cafe.edition}, ${cafe.weightGrams} g`
        : `Perro Bravo ${cafe.edition} roasted coffee bag, ${cafe.weightGrams} g`,
  };
}

/**
 * JSON-LD de `Organization` (Casharpitas + marca Perro Bravo + Escuela Café del Huerto).
 * Recomendado incluirlo en Inicio y Nosotros (o en BaseLayout).
 */
export function organizationJsonLd({ siteUrl, lang, logoUrl }: OrganizationOptions): JsonLdObject {
  const base = stripTrailingSlash(siteUrl);
  const org: JsonLdObject = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${base}/#organization`,
    name: SITE_NAME,
    url: `${base}/`,
    description:
      lang === 'es'
        ? 'Escuela y laboratorio de café especial en Moyobamba, San Martín, Perú. Cursos SCA y CQI, catación y mejora de postcosecha, y café tostado Perro Bravo.'
        : 'Specialty coffee school and lab in Moyobamba, San Martín, Peru. SCA and CQI courses, cupping and post-harvest lab, and Perro Bravo roasted coffee.',
    slogan:
      lang === 'es'
        ? 'Poco floro, más acción, más café.'
        : 'Less talk, more action, more coffee.',
    email: CONTACT_EMAIL,
    telephone: `+${WHATSAPP_NUMBER}`,
    sameAs: [INSTAGRAM_URL],
    address: buildPostalAddress(),
    areaServed: {
      '@type': 'Country',
      name: 'Peru',
    },
    brand: {
      '@type': 'Brand',
      name: 'Perro Bravo',
      description:
        lang === 'es'
          ? 'Marca de café tostado de especialidad de Casharpitas, origen San Martín.'
          : 'Casharpitas’s specialty roasted coffee brand from San Martín, Peru.',
    },
    subOrganization: {
      '@type': 'EducationalOrganization',
      '@id': `${base}/#school`,
      name: 'Escuela Café del Huerto',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      telephone: `+${WHATSAPP_NUMBER}`,
      email: CONTACT_EMAIL,
      availableLanguage: ['Spanish', 'English'],
      areaServed: 'PE',
    },
  };

  if (logoUrl) {
    org.logo = logoUrl;
  }

  return org;
}

/**
 * JSON-LD de `LocalBusiness` (Moyobamba, San Martín, Perú).
 * Recomendado en Inicio y Contacto.
 * Nota: `openingHoursSpecification` usa `HOURS` (DEMO: datos-demo §6) y `streetAddress`
 * solo se incluye si `ADDRESS.confirmed === true` (TODO: confirmar dirección).
 */
export function localBusinessJsonLd({
  siteUrl,
  lang,
  imageUrl,
  includeDemoHours = true,
}: LocalBusinessOptions): JsonLdObject {
  const base = stripTrailingSlash(siteUrl);
  const business: JsonLdObject = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${base}/#local-business`,
    name: SITE_NAME,
    url: `${base}/`,
    description:
      lang === 'es'
        ? 'Escuela Café del Huerto y laboratorio de catación y procesamiento de café especial en Moyobamba, San Martín.'
        : 'Café del Huerto coffee school and specialty coffee cupping and processing lab in Moyobamba, San Martín, Peru.',
    telephone: `+${WHATSAPP_NUMBER}`,
    email: CONTACT_EMAIL,
    sameAs: [INSTAGRAM_URL],
    address: buildPostalAddress(),
    areaServed: {
      '@type': 'AdministrativeArea',
      name: `${ADDRESS.region}, Peru`,
    },
    parentOrganization: {
      '@id': `${base}/#organization`,
    },
  };

  if (imageUrl) {
    business.image = imageUrl;
  }

  if (includeDemoHours) {
    // DEMO: datos-demo §6 (HOURS.demo === true en src/config.ts)
    business.openingHoursSpecification = [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [...HOURS.days],
        opens: HOURS.opens,
        closes: HOURS.closes,
      },
    ];
  }

  return business;
}

const COURSE_MODE_MAP: Record<'presencial' | 'virtual' | 'mixto', string> = {
  presencial: 'onsite',
  virtual: 'online',
  mixto: 'blended',
};

/**
 * JSON-LD de `Course` para cada ficha de curso (`/es/escuela/<slug>/` y `/en/school/<slug>/`).
 * No incluye `offers.price` ni fechas fijas porque precio y fechas son "Consultar" / "Inquire".
 */
export function courseJsonLd(
  course: CourseSeoInput,
  { siteUrl, pageUrl, lang, imageUrl }: CourseJsonLdOptions,
): JsonLdObject {
  const base = stripTrailingSlash(siteUrl);
  const mode = COURSE_MODE_MAP[course.modality ?? 'presencial'];

  const credential =
    course.certifier === 'SCA'
      ? lang === 'es'
        ? 'Certificación oficial Specialty Coffee Association (SCA)'
        : 'Official Specialty Coffee Association (SCA) Certificate'
      : course.certifier === 'CQI'
        ? lang === 'es'
          ? 'Licencia Q Arabica Grader del Coffee Quality Institute (CQI)'
          : 'Coffee Quality Institute (CQI) Q Arabica Grader License'
        : undefined;

  const instance: JsonLdObject = {
    '@type': 'CourseInstance',
    courseMode: mode,
    inLanguage: HTML_LANG[lang],
    location: {
      '@type': 'Place',
      name:
        lang === 'es'
          ? 'Escuela Café del Huerto, Moyobamba'
          : 'Café del Huerto School, Moyobamba',
      address: buildPostalAddress(),
    },
  };

  const schema: JsonLdObject = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    '@id': `${pageUrl}#course`,
    name: course.program,
    description: course.description,
    url: pageUrl,
    inLanguage: HTML_LANG[lang],
    provider: {
      '@type': 'Organization',
      '@id': `${base}/#organization`,
      name: SITE_NAME,
      sameAs: `${base}/`,
    },
    hasCourseInstance: [instance],
  };

  if (course.title && course.title !== course.program) {
    schema.alternateName = course.title;
  }

  if (course.levels && course.levels.length > 0) {
    schema.educationalLevel = course.levels.join(', ');
  }

  if (course.prerequisite) {
    schema.coursePrerequisites = course.prerequisite;
  }

  if (credential) {
    schema.educationalCredentialAwarded = credential;
  }

  if (imageUrl) {
    schema.image = imageUrl;
  }

  return schema;
}

/**
 * JSON-LD de `Product` para cada edición Perro Bravo (`/es/cafe/<slug>/` y `/en/coffee/<slug>/`).
 * Precio en `PEN` formateado desde `priceCents` (p. ej. 2500 -> "25.00").
 */
export function productJsonLd(
  cafe: ProductSeoInput,
  { siteUrl, pageUrl, lang, imageUrl }: ProductJsonLdOptions,
): JsonLdObject {
  const base = stripTrailingSlash(siteUrl);
  const price = (cafe.priceCents / 100).toFixed(2);

  const additionalProperty: JsonLdObject[] = [
    {
      '@type': 'PropertyValue',
      name: lang === 'es' ? 'Variedad' : 'Variety',
      value: cafe.variety,
    },
    {
      '@type': 'PropertyValue',
      name: lang === 'es' ? 'Origen' : 'Origin',
      value: cafe.origin ?? (lang === 'es' ? 'San Martín, Perú' : 'San Martín, Peru'),
    },
    {
      '@type': 'PropertyValue',
      name: lang === 'es' ? 'Notas en taza' : 'Tasting notes',
      value: cafe.notes.join(', '),
    },
  ];

  if (cafe.process) {
    additionalProperty.push({
      '@type': 'PropertyValue',
      name: lang === 'es' ? 'Proceso' : 'Process',
      value: cafe.process,
    });
  }

  if (cafe.packer) {
    additionalProperty.push({
      '@type': 'PropertyValue',
      name: lang === 'es' ? 'Envasado por' : 'Packed by',
      value: cafe.packer,
    });
  }

  const schema: JsonLdObject = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${pageUrl}#product`,
    name: `Perro Bravo ${cafe.edition}`,
    description: cafe.description,
    sku: cafe.sku,
    url: pageUrl,
    category: lang === 'es' ? 'Café tostado de especialidad' : 'Specialty roasted coffee',
    brand: {
      '@type': 'Brand',
      name: 'Perro Bravo',
    },
    manufacturer: {
      '@type': 'Organization',
      '@id': `${base}/#organization`,
      name: SITE_NAME,
    },
    countryOfOrigin: {
      '@type': 'Country',
      name: 'PE',
    },
    weight: {
      '@type': 'QuantitativeValue',
      value: cafe.weightGrams,
      unitCode: 'GRM',
    },
    additionalProperty,
    offers: {
      '@type': 'Offer',
      url: pageUrl,
      price,
      priceCurrency: cafe.currency,
      availability: cafe.available
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
      itemCondition: 'https://schema.org/NewCondition',
      seller: {
        '@type': 'Organization',
        '@id': `${base}/#organization`,
        name: SITE_NAME,
      },
    },
  };

  if (imageUrl) {
    schema.image = imageUrl;
  }

  return schema;
}

/**
 * JSON-LD de `BreadcrumbList` para fichas de curso y de edición.
 */
export function breadcrumbJsonLd(items: readonly BreadcrumbItem[]): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

/**
 * Serializa un objeto o arreglo JSON-LD de forma segura para `<script type="application/ld+json">`.
 * Escapa `<` para evitar rupturas de etiqueta si algún texto llegara a contener `</script>`.
 */
export function serializeJsonLd(data: JsonLdObject | readonly JsonLdObject[]): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
