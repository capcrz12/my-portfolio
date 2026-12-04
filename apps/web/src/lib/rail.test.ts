import { describe, expect, it } from 'vitest'
import { TRANSITION_WINDOW } from '../scene/director'
import { railPosition } from './rail'

const VH = 800
/** Desfases de 4 marcadores separados una pantalla, tras hacer scroll `y` desde el primero. */
const at = (y: number) => [0, 1, 2, 3].map((i) => i * VH - y)

describe('carrusel de Principios', () => {
  it('se queda en la primera tarjeta antes de llegar y en la última al final', () => {
    expect(railPosition(at(-300))).toBe(0)
    expect(railPosition(at(3 * VH + 200))).toBe(3)
  })

  it('cada tarjeta se queda quieta fuera de la ventana de transición', () => {
    expect(railPosition(at(VH * (1 + TRANSITION_WINDOW[0] * 0.9)))).toBe(1)
    expect(railPosition(at(VH * (1 + TRANSITION_WINDOW[1] + 0.05)))).toBe(2)
  })

  it('a mitad de la ventana está a medio camino', () => {
    const mid = (TRANSITION_WINDOW[0] + TRANSITION_WINDOW[1]) / 2
    expect(railPosition(at(VH * (2 + mid)))).toBeCloseTo(2.5, 5)
  })
})
