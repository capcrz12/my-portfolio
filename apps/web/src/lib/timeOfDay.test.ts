import { describe, expect, it } from 'vitest'
import { lerpHex, sectionTints } from './palette'
import { DAY_PARTS, dayLight, dayPartAt, dayPartFromSearch, parseDayPart } from './timeOfDay'

describe('dayPartAt', () => {
  it.each([
    [0, 'night'],
    [5, 'night'],
    [6, 'morning'],
    [11, 'morning'],
    [12, 'afternoon'],
    [17, 'afternoon'],
    [18, 'sunset'],
    [20, 'sunset'],
    [21, 'night'],
    [23, 'night'],
  ])('a las %i es %s', (hour, part) => {
    expect(dayPartAt(hour)).toBe(part)
  })

  it('todas las horas tienen franja y todas las franjas aparecen', () => {
    const parts = new Set(Array.from({ length: 24 }, (_, h) => dayPartAt(h)))
    expect([...parts].sort()).toEqual([...DAY_PARTS].sort())
  })
})

describe('parseDayPart', () => {
  it('acepta español e inglés, con o sin tilde y en mayúsculas', () => {
    expect(parseDayPart('noche')).toBe('night')
    expect(parseDayPart('Mañana')).toBe('morning')
    expect(parseDayPart('manana')).toBe('morning')
    expect(parseDayPart('ATARDECER')).toBe('sunset')
    expect(parseDayPart('afternoon')).toBe('afternoon')
  })

  it('devuelve null con valores desconocidos o vacíos', () => {
    expect(parseDayPart('mediodía')).toBeNull()
    expect(parseDayPart('')).toBeNull()
    expect(parseDayPart(null)).toBeNull()
  })

  it('lee ?hora= y ?time= de la URL', () => {
    expect(dayPartFromSearch('?hora=noche')).toBe('night')
    expect(dayPartFromSearch('?para=Acme&time=sunset')).toBe('sunset')
    expect(dayPartFromSearch('?para=Acme')).toBeNull()
  })
})

/** Contraste WCAG entre dos colores hex. */
function contrast(a: string, b: string): number {
  const lum = (hex: string) => {
    const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    const [r, g, bl] = c.map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
    return 0.2126 * r! + 0.7152 * g! + 0.0722 * bl!
  }
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x)
  return (hi! + 0.05) / (lo! + 0.05)
}

describe('dayLight', () => {
  it('la tarde no cambia el fondo', () => {
    expect(dayLight.light.afternoon.tintAmount).toBe(0)
    expect(dayLight.dark.afternoon.tintAmount).toBe(0)
  })

  it('el texto atenuado mantiene contraste AA en todas las franjas y secciones', () => {
    // Mismo tono que --muted en styles.css.
    const muted = { light: '#6b5f55', dark: '#b4a699' }
    for (const theme of ['light', 'dark'] as const) {
      for (const part of DAY_PARTS) {
        const { tint, tintAmount } = dayLight[theme][part]
        for (const bg of Object.values(sectionTints[theme])) {
          expect(contrast(muted[theme], lerpHex(bg, tint, tintAmount))).toBeGreaterThanOrEqual(4.5)
        }
      }
    }
  })
})
