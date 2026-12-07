/**
 * Datos de PRUEBA para /lab/image-accordion (A4). No son el contenido final:
 * los textos de las rutas y los cursos los escribe A1 en src/content/.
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
    id: 'empieza-aqui', nombre: 'Empieza aquí', linea: 'Para quien nunca estudió café.',
    foto: empieza, alt: 'Clase teórica con proyector en la escuela',
    cursos: [{ slug: 'introduction-to-coffee', nombre: 'Introduction to Coffee', entidad: 'SCA', duracion: '1 día', demo: true }],
  },
  {
    id: 'barra', nombre: 'Barra', linea: 'Para quien trabaja o quiere trabajar en barra.',
    foto: barra, alt: 'Barista sirviendo un filtrado en V60',
    cursos: [
      { slug: 'barista-skills', nombre: 'Barista Skills', entidad: 'SCA', duracion: '3 días' },
      { slug: 'brewing', nombre: 'Brewing', entidad: 'SCA', duracion: '2 días' },
    ],
  },
  {
    id: 'cata', nombre: 'Cata', linea: 'Para quien quiere catar con protocolo.',
    foto: cata, alt: 'Jóvenes catando café en la mesa de cata',
    cursos: [
      { slug: 'coffee-cupping', nombre: 'Coffee Cupping', entidad: 'SCA', duracion: '2–3 días' },
      { slug: 'sensory-professional', nombre: 'Sensory Professional', entidad: 'SCA', duracion: '3 días', demo: true },
      { slug: 'cva-for-cuppers', nombre: 'CVA for Cuppers', entidad: 'SCA', duracion: '2 días', demo: true },
      { slug: 'q-arabica-grader', nombre: 'Q Arabica Grader', entidad: 'CQI', duracion: '6 días', demo: true },
    ],
  },
  {
    id: 'tueste-y-cafe-verde', nombre: 'Tueste y café verde', linea: 'Para quien tuesta o compra café.',
    foto: tueste, alt: 'Alumnos junto a la tostadora',
    cursos: [
      { slug: 'roasting', nombre: 'Roasting', entidad: 'SCA', duracion: '3 días' },
      { slug: 'green-coffee', nombre: 'Green Coffee', entidad: 'SCA', duracion: '3 días' },
    ],
  },
  {
    id: 'a-tu-medida', nombre: 'A tu medida', linea: 'Para equipos, cafeterías y cooperativas.',
    foto: medida, alt: 'Grupo de productores en una capacitación al aire libre',
    cursos: [{ slug: 'cursos-personalizados', nombre: 'Cursos personalizados', entidad: 'Casharpitas', duracion: 'Variable' }],
  },
];
