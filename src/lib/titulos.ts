/**
 * Utilidades de titulares (ver DESIGN.md §3).
 * Un titular lleva como máximo un Acento (Instrument Serif itálica) y se parte por frases,
 * nunca palabra por palabra.
 */

/** Divide un texto para resaltar en Instrument Serif itálica una sola frase corta. */
export function splitAccent(text: string, targets: string[]): [string, string, string] {
  for (const target of targets) {
    const idx = text.toLowerCase().indexOf(target.toLowerCase());
    if (idx !== -1) {
      return [text.slice(0, idx), text.slice(idx, idx + target.length), text.slice(idx + target.length)];
    }
  }
  return [text, '', ''];
}

/** Separa la primera frase del resto («Cinco ediciones.» | «Un origen: San Martín.»). */
export function splitFirstSentence(text: string): [string, string] {
  const m = text.match(/^(.+?[.!?])\s+(.+)$/);
  return m ? [m[1], m[2]] : [text, ''];
}
