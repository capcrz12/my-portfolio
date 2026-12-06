/**
 * Director de escena: convierte la posición de scroll en el estado de morphing
 * (forma de origen, forma de destino y progreso). Es una función pura para poder testearla.
 */

export interface Anchor {
  /** Scroll en el que el bloque queda en su sitio: centrado en la ventana, o arriba en móvil. */
  y: number
  shape: number
}

export interface MorphState {
  from: number
  to: number
  t: number
}

/** Tramo del recorrido entre dos anclas en el que ocurre la transición (el resto se mantiene la forma). */
export const TRANSITION_WINDOW: readonly [number, number] = [0.3, 0.75]

export function resolveMorph(
  scrollY: number,
  anchors: readonly Anchor[],
  window: readonly [number, number] = TRANSITION_WINDOW,
): MorphState {
  const first = anchors[0]
  if (!first) return { from: 0, to: 0, t: 0 }
  if (scrollY <= first.y) return { from: first.shape, to: first.shape, t: 0 }

  for (let i = 0; i < anchors.length - 1; i++) {
    const a = anchors[i]!
    const b = anchors[i + 1]!
    if (scrollY < b.y) {
      const span = b.y - a.y
      const f = span <= 0 ? 1 : (scrollY - a.y) / span
      const t = clamp01((f - window[0]) / (window[1] - window[0]))
      return { from: a.shape, to: b.shape, t }
    }
  }

  const last = anchors[anchors.length - 1]!
  return { from: last.shape, to: last.shape, t: 0 }
}

/**
 * Mide los bloques con `data-shape`. Las anclas se limitan al scroll máximo para que la última forma
 * sea alcanzable.
 * - `center`: el bloque queda centrado en la ventana (escritorio).
 * - `start`: el contenido del bloque (`top`) queda justo bajo la franja de la escena, a `offset`
 *   píxeles del borde de la ventana (móvil). Un `Step` encaja ahí, así cada deslizamiento termina
 *   con la forma completa; un elemento dentro de un bloque alto cambia la forma al llegar a la franja.
 */
export function measureAnchors(
  elements: readonly { top: number; height: number; shape: number }[],
  viewportHeight: number,
  maxScroll: number,
  align: 'center' | 'start' = 'center',
  offset = 0,
): Anchor[] {
  const anchors: Anchor[] = []
  let prev = -Infinity
  for (const el of elements) {
    const target = align === 'start' ? el.top - offset : el.top + el.height / 2 - viewportHeight / 2
    const y = Math.max(prev + 1, Math.min(Math.max(0, target), maxScroll))
    anchors.push({ y, shape: el.shape })
    prev = y
  }
  return anchors
}

/** Con movimiento reducido o en pausa, las formas cambian de golpe. */
export function snapMorph(state: MorphState): MorphState {
  return state.t >= 0.5
    ? { from: state.to, to: state.to, t: 0 }
    : { from: state.from, to: state.from, t: 0 }
}

/** Forma que está completamente formada ahora mismo (o null durante la transición). */
export function settledShape(state: MorphState): number | null {
  if (state.from === state.to || state.t <= 0.02) return state.from
  if (state.t >= 0.98) return state.to
  return null
}

/** Forma que domina ahora: la de destino a partir de la mitad de la transición. */
export function dominantShape(state: MorphState): number {
  return state.t >= 0.5 ? state.to : state.from
}

/**
 * Forma elegida a mano (al pulsar una tecnología del stack) que manda sobre el scroll.
 * `active` indica si sigue fijada; al soltarla, la transición vuelve a la forma del scroll.
 */
export interface Pin {
  from: number
  to: number
  start: number
  active: boolean
}

/** Duración de la transición al fijar o soltar una forma. */
export const PIN_MS = 1400

/** Combina el estado del scroll con la forma fijada. Sin forma fijada, manda el scroll. */
export function applyPin(
  scroll: MorphState,
  pin: Pin | null,
  now: number,
  durationMs = PIN_MS,
): MorphState {
  if (!pin) return scroll
  const k = clamp01((now - pin.start) / durationMs)
  if (k >= 1) return pin.active ? { from: pin.to, to: pin.to, t: 0 } : scroll
  return { from: pin.from, to: pin.to, t: k * k * k * (k * (k * 6 - 15) + 10) }
}

function clamp01(x: number): number {
  return x < 0 ? 0 : x > 1 ? 1 : x
}
