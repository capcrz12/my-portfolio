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
  /** Tono hacia el que se matiza el fondo de la sección y cuánto (0–1). */
  tint: string
  tintAmount: number
}

/** La tarde es la luz de siempre; el resto la matizan sin perder contraste con el texto. */
export const dayLight: Record<Theme, Record<DayPart, DayLight>> = {
  light: {
    morning: {
      sky: '#eef3ff',
      ground: '#c8c2b4',
      ambient: 0.85,
      key: '#fff8ec',
      keyIntensity: 2,
      tint: '#e9eef0',
      tintAmount: 0.5,
    },
    afternoon: {
      sky: '#fff6ee',
      ground: '#c9b8a8',
      ambient: 0.8,
      key: '#fff2e6',
      keyIntensity: 1.9,
      tint: '#f3ede4',
      tintAmount: 0,
    },
    sunset: {
      sky: '#ffd2b0',
      ground: '#b59aa8',
      ambient: 0.75,
      key: '#ffab73',
      keyIntensity: 2.1,
      tint: '#f7e0d0',
      tintAmount: 0.6,
    },
    night: {
      sky: '#c9d3f0',
      ground: '#8f88a8',
      ambient: 0.6,
      key: '#c3d0ff',
      keyIntensity: 1.5,
      tint: '#e4e3eb',
      tintAmount: 0.55,
    },
  },
  dark: {
    morning: {
      sky: '#e6ecff',
      ground: '#2f2c2a',
      ambient: 0.55,
      key: '#fff0dc',
      keyIntensity: 1.7,
      tint: '#1b1d20',
      tintAmount: 0.5,
    },
    afternoon: {
      sky: '#f5d9c4',
      ground: '#3a2b24',
      ambient: 0.5,
      key: '#ffd9b8',
      keyIntensity: 1.6,
      tint: '#1f1b18',
      tintAmount: 0,
    },
    sunset: {
      sky: '#ffc9a0',
      ground: '#3d2630',
      ambient: 0.55,
      key: '#ff9f6a',
      keyIntensity: 1.8,
      tint: '#26191a',
      tintAmount: 0.55,
    },
    night: {
      sky: '#aebde8',
      ground: '#1c1a2a',
      ambient: 0.4,
      key: '#a9bcff',
      keyIntensity: 1.3,
      tint: '#16171f',
      tintAmount: 0.6,
    },
  },
}
