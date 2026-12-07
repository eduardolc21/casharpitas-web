/**
 * Datos de PRUEBA para /lab/liquid-transition (A4). Fuente: brief §5 (catálogo PDF).
 * El contenido final de las ediciones lo mantiene A1 en src/content/cafes/.
 */
import type { Edicion } from '../../components/motion/LiquidEditions.astro';

export const ediciones: Edicion[] = [
  { id: 'old-times', nombre: 'Old Times', variedad: 'Blend Caturra y Timor', notas: ['chocolate', 'panela', 'toffee'], precio: '25.00' },
  { id: 'floral', nombre: 'Floral', variedad: 'Geisha', notas: ['jazmín', 'hierba luisa', 'miel silvestre', 'bayas'], extra: 'Acidez a pomarrosa.', precio: '50.00' },
  { id: 'funky', nombre: 'Funky', variedad: 'Marshell', notas: ['aguaymanto', 'mandarina', 'frutos rojos', 'piña', 'nibs de cacao'], precio: '40.00' },
  { id: 'mieles-negras', nombre: 'Mieles Negras', variedad: 'Pache · proceso Honey', notas: ['taperibá', 'algarrobina', 'dátiles', 'té negro'], precio: '40.00' },
  { id: 'robusta', nombre: 'Robusta', variedad: 'Café robusta', notas: ['notas tostadas', 'chocolate negro', 'malta', 'madera'], extra: 'Cuerpo denso, posgusto largo.', precio: '35.00' },
];
