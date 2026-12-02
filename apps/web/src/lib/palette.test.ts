import { describe, expect, it } from 'vitest'
import { BEAD_COLORS, BEAD_WEIGHTS, beadColorFor, hash01, lerpHex } from './palette'

describe('paleta', () => {
  it('los pesos de color suman 1', () => {
    const total = BEAD_COLORS.reduce((acc, c) => acc + BEAD_WEIGHTS[c], 0)
    expect(total).toBeCloseTo(1)
  })

  it('reparte los colores de las bolitas según los pesos', () => {
    const n = 6000
    const counts = Object.fromEntries(BEAD_COLORS.map((c) => [c, 0])) as Record<string, number>
    for (let i = 0; i < n; i++) counts[beadColorFor(hash01(i + 31))]! += 1
    for (const c of BEAD_COLORS) expect(counts[c]! / n).toBeCloseTo(BEAD_WEIGHTS[c], 1)
  })

  it('hash01 es estable y está en [0, 1)', () => {
    expect(hash01(42)).toBe(hash01(42))
    for (let i = 0; i < 1000; i++) {
      const h = hash01(i)
      expect(h).toBeGreaterThanOrEqual(0)
      expect(h).toBeLessThan(1)
    }
  })

  it('interpola colores hexadecimales', () => {
    expect(lerpHex('#000000', '#ffffff', 0)).toBe('#000000')
    expect(lerpHex('#000000', '#ffffff', 1)).toBe('#ffffff')
    expect(lerpHex('#000000', '#ffffff', 0.5)).toBe('#808080')
  })
})
