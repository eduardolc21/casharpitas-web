/**
 * Módulo compartido de movimiento (A4). Todos los efectos lo importan: así hay
 * UN solo listener de scroll, UN solo bucle rAF y UN solo media query de
 * reduced-motion para toda la página.
 *
 * Sin dependencias (0 KB extra). Si más adelante se suman GSAP/Lenis, se
 * cargan aquí y en ningún otro sitio (requisito de equipo/04-motion-designer.md).
 *
 * API
 *   reducedMotion()            → true si el usuario pide menos movimiento.
 *   onReducedMotionChange(fn)  → avisa si cambia la preferencia (fn(bool)).
 *   isCoarse()                 → true en pantallas táctiles sin hover.
 *   trackScroll(el, fn)        → llama fn(rect, vh) en cada frame de scroll
 *                                mientras `el` está cerca del viewport.
 *                                Devuelve una función para dejar de seguirlo.
 *   stickyProgress(rect, vh)   → 0→1 a lo largo de una escena fijada (sticky).
 *   passProgress(rect, vh, a, b) → 0→1 mientras el elemento cruza la pantalla
 *                                (a = punto de inicio y b = de fin, en fracciones
 *                                del alto del viewport, medidos desde el borde
 *                                superior del elemento).
 *   clamp, lerp, ease          → utilidades.
 */

const rmQuery =
  typeof window !== 'undefined' ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

export const reducedMotion = (): boolean => !!rmQuery?.matches;

export function onReducedMotionChange(fn: (reduce: boolean) => void): () => void {
  if (!rmQuery) return () => {};
  const h = (e: MediaQueryListEvent) => fn(e.matches);
  rmQuery.addEventListener('change', h);
  return () => rmQuery.removeEventListener('change', h);
}

export const isCoarse = (): boolean =>
  typeof window !== 'undefined' && window.matchMedia('(hover: none) and (pointer: coarse)').matches;

export const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** Curvas: misma intención que --ease-out (cubic-bezier(.22,1,.36,1)) de los tokens. */
export const ease = {
  outCubic: (t: number) => 1 - Math.pow(1 - t, 3),
  inOutCubic: (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
  outQuart: (t: number) => 1 - Math.pow(1 - t, 4),
};

/* ---------- bucle único ---------- */

type Sub = { el: Element; fn: (rect: DOMRect, vh: number) => void; visible: boolean };
const subs = new Set<Sub>();
let ticking = false;
let listening = false;
let io: IntersectionObserver | null = null;

function frame() {
  ticking = false;
  const vh = window.innerHeight;
  for (const s of subs) if (s.visible) s.fn(s.el.getBoundingClientRect(), vh);
}
function request() {
  if (!ticking) {
    ticking = true;
    requestAnimationFrame(frame);
  }
}
function ensureListeners() {
  if (listening) return;
  listening = true;
  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request, { passive: true });
  io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) for (const s of subs) if (s.el === e.target) s.visible = e.isIntersecting;
      request();
    },
    // Margen: empieza a calcular un poco antes de que entre, para que no "salte".
    { rootMargin: '25% 0px 25% 0px' },
  );
}

export function trackScroll(el: Element, fn: (rect: DOMRect, vh: number) => void): () => void {
  ensureListeners();
  const s: Sub = { el, fn, visible: false };
  subs.add(s);
  io!.observe(el);
  // Primer cálculo inmediato (por si la página carga con el elemento ya en pantalla).
  fn(el.getBoundingClientRect(), window.innerHeight);
  return () => {
    subs.delete(s);
    io?.unobserve(el);
  };
}

export function stickyProgress(rect: DOMRect, vh: number): number {
  const run = rect.height - vh;
  return run <= 0 ? (rect.top <= 0 ? 1 : 0) : clamp(-rect.top / run);
}

export function passProgress(rect: DOMRect, vh: number, start = 0.85, end = 0.25): number {
  // start: el borde superior del elemento está al 85 % del alto de pantalla → 0
  // end:   el borde inferior del elemento llega al 25 % → 1
  const from = vh * start;
  const to = vh * end - rect.height;
  return clamp((from - rect.top) / (from - to));
}
