import type { SectionId } from '../content/profile'

export type Theme = 'light' | 'dark'

export const BEAD_COLORS = ['terracotta', 'sage', 'lavender', 'mustard'] as const
export type BeadColor = (typeof BEAD_COLORS)[number]

/** Proporción 60/25/10/5 para que la escena no parezca confeti. */
export const BEAD_WEIGHTS: Record<BeadColor, number> = {
  terracotta: 0.6,
  sage: 0.25,
  lavender: 0.1,
  mustard: 0.05,
}

export const beadHex: Record<Theme, Record<BeadColor, string>> = {
  light: { terracotta: '#D9795A', sage: '#9DB39A', lavender: '#B7A9D6', mustard: '#E8C170' },
  dark: { terracotta: '#E8835F', sage: '#A6C4A2', lavender: '#C2B0EA', mustard: '#F2C766' },
}

/** Tono de fondo de cada sección: cambios casi imperceptibles que dan sensación de avance. */
export const sectionTints: Record<Theme, Record<SectionId, string>> = {
  light: {
    hero: '#F3EDE4',
    about: '#F4EBE3',
    experience: '#F1ECE6',
    principles: '#F4EAE4',
    stack: '#EEEFE6',
    projects: '#F3ECE2',
    certifications: '#F1EBE9',
    play: '#F4E9E2',
    contact: '#F3EDE4',
  },
  dark: {
    hero: '#1F1B18',
    about: '#211C19',
    experience: '#1D1C1B',
    principles: '#221B19',
    stack: '#1C1E1A',
    projects: '#201C17',
    certifications: '#1E1B1D',
    play: '#221A18',
    contact: '#1F1B18',
  },
}

/** Pseudoaleatorio estable por índice, en [0, 1). */
export function hash01(i: number): number {
  const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453
  return x - Math.floor(x)
}

export function beadColorFor(seed: number): BeadColor {
  let acc = 0
  for (const c of BEAD_COLORS) {
    acc += BEAD_WEIGHTS[c]
    if (seed < acc) return c
  }
  return 'terracotta'
}

export function lerpHex(a: string, b: string, t: number): string {
  const pa = parseInt(a.slice(1), 16)
  const pb = parseInt(b.slice(1), 16)
  const ch = (shift: number) => {
    const va = (pa >> shift) & 255
    const vb = (pb >> shift) & 255
    return Math.round(va + (vb - va) * t)
  }
  return `#${((1 << 24) | (ch(16) << 16) | (ch(8) << 8) | ch(0)).toString(16).slice(1)}`
}
