import type { es } from './es';

/** Convierte los literales de `as const` en `string`, para que otro idioma pueda tener otros textos con la misma forma. */
type Widen<T> = T extends string
  ? string
  : T extends boolean
    ? boolean
    : T extends readonly (infer U)[]
      ? readonly Widen<U>[]
      : T extends object
        ? { -readonly [K in keyof T]: Widen<T[K]> }
        : T;

/** Forma del diccionario: la define el español. */
export type Dict = Widen<typeof es>;

/** Para un idioma en traducción: puede faltar cualquier clave (se usa el español). */
export type DeepPartial<T> = T extends readonly unknown[]
  ? T
  : T extends object
    ? { [K in keyof T]?: DeepPartial<T[K]> }
    : T;
