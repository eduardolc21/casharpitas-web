/**
 * Datos de PRUEBA para /lab/image-accordion y /lab/course-flip (A4).
 * El contenido final de los cursos lo mantiene A1 en src/content/cursos/.
 * Cursos y duraciones: brief §3 (Eduardo, 6 dic). Los marcados demo: true son
 * DEMO: (docs/datos-demo.md §1).
 */
import empieza from '../../components/motion/img/ruta-empieza.webp';
import barra from '../../components/motion/img/ruta-barra.webp';
import cata from '../../components/motion/img/ruta-cata.webp';
import tueste from '../../components/motion/img/ruta-tueste.webp';
import medida from '../../components/motion/img/ruta-medida.webp';
import type { Ruta } from '../../components/motion/ImageAccordion.astro';

export const rutas: Ruta[] = [
  {
    id: 'empieza-aqui',
    nombre: 'Empieza aquí',
    linea: 'Para quien nunca estudió café.',
    tema: 'papel',
    foto: empieza,
    alt: 'Clase teórica con proyector en la escuela',
    cursos: [
      { slug: 'introduction-to-coffee', nombre: 'Introduction to Coffee', entidad: 'SCA', duracion: '1 día', niveles: ['Foundation'], demo: true },
    ],
  },
  {
    id: 'barra',
    nombre: 'Barra',
    linea: 'Para quien trabaja o quiere trabajar en barra.',
    tema: 'old-times',
    foto: barra,
    alt: 'Barista sirviendo un filtrado en V60',
    cursos: [
      { slug: 'barista-skills', nombre: 'Barista Skills', entidad: 'SCA', duracion: '3 días', niveles: ['Foundation', 'Intermediate'] },
      { slug: 'brewing', nombre: 'Brewing', entidad: 'SCA', duracion: '2 días', niveles: ['Foundation', 'Intermediate'] },
    ],
  },
  {
    id: 'cata',
    nombre: 'Cata',
    linea: 'Para quien quiere catar con protocolo.',
    tema: 'floral',
    foto: cata,
    alt: 'Jóvenes catando café en la mesa de cata',
    cursos: [
      { slug: 'coffee-cupping', nombre: 'Coffee Cupping', entidad: 'SCA', duracion: '2–3 días', niveles: ['Foundation', 'Intermediate'] },
      { slug: 'sensory-professional', nombre: 'Sensory Professional', entidad: 'SCA', duracion: '3 días', niveles: ['Professional'], demo: true },
      { slug: 'cva-for-cuppers', nombre: 'CVA for Cuppers', entidad: 'SCA', duracion: '2 días', niveles: ['Intermediate'], demo: true },
      { slug: 'q-arabica-grader', nombre: 'Q Arabica Grader', entidad: 'CQI', duracion: '6 días', niveles: ['Licencia CQI'], demo: true },
    ],
  },
  {
    id: 'tueste-y-cafe-verde',
    nombre: 'Tueste y café verde',
    linea: 'Para quien tuesta o compra café.',
    tema: 'funky',
    foto: tueste,
    alt: 'Alumnos junto a la tostadora',
    cursos: [
      { slug: 'roasting', nombre: 'Roasting', entidad: 'SCA', duracion: '3 días', niveles: ['Foundation', 'Intermediate'] },
      { slug: 'green-coffee', nombre: 'Green Coffee', entidad: 'SCA', duracion: '3 días', niveles: ['Foundation', 'Intermediate'] },
    ],
  },
  {
    id: 'a-tu-medida',
    nombre: 'A tu medida',
    linea: 'Para equipos, cafeterías y cooperativas.',
    tema: 'mieles-negras',
    foto: medida,
    alt: 'Grupo de productores en una capacitación al aire libre',
    cursos: [
      { slug: 'cursos-personalizados', nombre: 'Cursos personalizados', entidad: 'Casharpitas', duracion: 'Variable' },
    ],
  },
];
