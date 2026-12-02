import type { Quality } from '../store/experience'
import { SHAPE_COUNT } from './shapes/generated'

export interface QualitySettings {
  count: number
  dpr: number | [number, number]
  ao: boolean
  aoHalfRes: boolean
  shadows: boolean
  lowPoly: boolean
}

export const QUALITY: Record<Quality, QualitySettings> = {
  high: { count: SHAPE_COUNT, dpr: [1, 2], ao: true, aoHalfRes: false, shadows: true, lowPoly: false },
  medium: { count: 4000, dpr: [1, 1.5], ao: true, aoHalfRes: true, shadows: true, lowPoly: true },
  low: { count: 1800, dpr: 1, ao: false, aoHalfRes: true, shadows: false, lowPoly: true },
}

/** Con menos bolitas, cada una crece un poco para que la forma siga leyéndose. */
export function beadSizeFor(count: number, base = 0.048): number {
  return base * Math.pow(SHAPE_COUNT / count, 0.35)
}
