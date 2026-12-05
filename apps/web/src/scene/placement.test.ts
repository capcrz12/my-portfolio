import { describe, expect, it } from 'vitest'
import { placement } from './placement'

describe('colocación de la escultura', () => {
  it('en escritorio ancho va a la derecha', () => {
    const p = placement({ width: 10, height: 5, aspect: 2 }, false)
    expect(p.x).toBeGreaterThan(0)
    expect(p.y).toBe(0)
  })

  it('en móvil va centrada aunque la franja sea más ancha que alta, algo por debajo de la cabecera', () => {
    const p = placement({ width: 5, height: 3.6, aspect: 1.4 }, true)
    expect(p.x).toBe(0)
    expect(p.y).toBeLessThan(0)
    expect(p.y).toBeGreaterThan(-3.6 / 4)
  })

  it('en móvil cabe en la franja: la escala sigue al lado más corto', () => {
    expect(placement({ width: 5, height: 3.6, aspect: 1.4 }, true).scale).toBeCloseTo((3.6 * 0.78) / 4.4)
    expect(placement({ width: 2, height: 3.6, aspect: 0.55 }, true).scale).toBeCloseTo(2 / 4.4)
  })
})
