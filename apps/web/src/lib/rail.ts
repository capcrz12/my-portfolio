import { TRANSITION_WINDOW } from '../scene/director'

const smoothstep = (x: number) => x * x * (3 - 2 * x)
const clamp01 = (x: number) => Math.min(1, Math.max(0, x))

/**
 * Posición del carrusel (de 0 a n-1) a partir de cuánto le falta a cada marcador para quedar
 * centrado en la ventana (en px: positivo si aún está por debajo).
 * Usa la misma ventana de transición que el morphing (director.ts): mientras una forma está
 * completa su tarjeta se queda quieta, y se desliza a la vez que las bolitas cambian de forma.
 */
export function railPosition(offsets: readonly number[]): number {
  for (let i = 0; i < offsets.length - 1; i++) {
    const a = offsets[i]!
    const b = offsets[i + 1]!
    if (b > 0) {
      const f = a >= 0 ? 0 : -a / (b - a)
      const [w0, w1] = TRANSITION_WINDOW
      return i + smoothstep(clamp01((f - w0) / (w1 - w0)))
    }
  }
  return offsets.length - 1
}
