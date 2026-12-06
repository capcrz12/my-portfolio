/**
 * Ambiente según la hora local del visitante: mañana, tarde, atardecer y noche.
 * Matiza las luces y el fondo de la escena; el tema claro/oscuro sigue mandando.
 */
import type { Theme } from './palette'

export const DAY_PARTS = ['morning', 'afternoon', 'sunset', 'night'] as const
export type DayPart = (typeof DAY_PARTS)[number]

/** Franja de una hora del día (0–23). */
export function dayPartAt(hour: number): DayPart {
  if (hour >= 6 && hour < 12) return 'morning'
  if (hour >= 12 && hour < 18) return 'afternoon'
  if (hour >= 18 && hour < 21) return 'sunset'
  return 'night'
}

/** Nombres aceptados en `?hora=` (o `?time=`) y en la terminal, en español e inglés. */
const ALIASES: Record<string, DayPart> = {
  morning: 'morning',
  manana: 'morning',
  afternoon: 'afternoon',
  tarde: 'afternoon',
  sunset: 'sunset',
  atardecer: 'sunset',
  night: 'night',
  noche: 'night',
}

/** Franja escrita por el visitante, o null si no es ninguna. */
export function parseDayPart(value: string | null | undefined): DayPart | null {
  if (!value) return null
  const key = value.trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
  return ALIASES[key] ?? null
}

/** Franja forzada en la URL (`?hora=noche`, `?time=night`). */
export function dayPartFromSearch(search: string): DayPart | null {
  const params = new URLSearchParams(search)
  return parseDayPart(params.get('hora') ?? params.get('time'))
}

export interface DayLight {
  /** Luz de cielo y de suelo (hemisphereLight) e intensidad. */
  sky: string
  ground: string
  ambient: number
  /** Luz principal. */
  key: string
  keyIntensity: number
  /** Posición de la luz principal: se mueve como el sol, y con ella las sombras. */
  keyPosition: readonly [number, number, number]
  /** Opacidad de la sombra en el suelo. */
  shadow: number
  /** Tono hacia el que se matiza el fondo de la sección y cuánto (0–1). */
  tint: string
  tintAmount: number
}

/**
 * La tarde es la luz de siempre. La mañana entra fría por la izquierda; el atardecer, baja y
 * naranja por la derecha, con sombras largas; la noche es luz de luna, azul, alta y suave.
 */
export const dayLight: Record<Theme, Record<DayPart, DayLight>> = {
  light: {
    morning: {
      sky: '#e4eeff',
      ground: '#c4c2b6',
      ambient: 0.85,
      key: '#f2f6ff',
      keyIntensity: 2.1,
      keyPosition: [-6, 4, 3],
      shadow: 0.16,
      tint: '#e2ebf1',
      tintAmount: 0.75,
    },
    afternoon: {
      sky: '#fff6ee',
      ground: '#c9b8a8',
      ambient: 0.8,
      key: '#fff2e6',
      keyIntensity: 1.9,
      keyPosition: [-3, 6, 4],
      shadow: 0.14,
      tint: '#f3ede4',
      tintAmount: 0,
    },
    sunset: {
      sky: '#ffc29a',
      ground: '#a88aa6',
      ambient: 0.7,
      key: '#ff9457',
      keyIntensity: 2.4,
      keyPosition: [4.5, 5, 4],
      shadow: 0.24,
      tint: '#f9d6bf',
      tintAmount: 0.85,
    },
    night: {
      sky: '#b3c2f0',
      ground: '#746d9a',
      ambient: 0.55,
      key: '#aebfff',
      keyIntensity: 1.4,
      keyPosition: [1, 7, 3],
      shadow: 0.08,
      tint: '#d9dbea',
      tintAmount: 0.85,
    },
  },
  dark: {
    morning: {
      sky: '#dfe8ff',
      ground: '#2c2d30',
      ambient: 0.55,
      key: '#eef3ff',
      keyIntensity: 1.8,
      keyPosition: [-6, 4, 3],
      shadow: 0.38,
      tint: '#181d24',
      tintAmount: 0.75,
    },
    afternoon: {
      sky: '#f5d9c4',
      ground: '#3a2b24',
      ambient: 0.5,
      key: '#ffd9b8',
      keyIntensity: 1.6,
      keyPosition: [-3, 6, 4],
      shadow: 0.35,
      tint: '#1f1b18',
      tintAmount: 0,
    },
    sunset: {
      sky: '#ffb98c',
      ground: '#40232c',
      ambient: 0.5,
      key: '#ff8a4c',
      keyIntensity: 2,
      keyPosition: [4.5, 5, 4],
      shadow: 0.48,
      tint: '#2c1917',
      tintAmount: 0.85,
    },
    night: {
      sky: '#9fb2e8',
      ground: '#1a1830',
      ambient: 0.38,
      key: '#9db2ff',
      keyIntensity: 1.2,
      keyPosition: [1, 7, 3],
      shadow: 0.22,
      tint: '#111522',
      tintAmount: 0.85,
    },
  },
}
