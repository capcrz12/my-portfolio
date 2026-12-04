import { describe, expect, it } from 'vitest'
import { tiltFrom } from './pointer'

describe('giroscopio', () => {
  it('en reposo no gira', () => {
    expect(tiltFrom(0, 40, 40)).toEqual({ x: 0, y: 0 })
  })

  it('inclinar a los lados gira en x y se limita a [-1, 1]', () => {
    expect(tiltFrom(12.5, 40, 40).x).toBeCloseTo(0.5)
    expect(tiltFrom(-80, 40, 40).x).toBe(-1)
  })

  it('inclinar hacia atrás o adelante gira en y respecto a la posición de reposo', () => {
    expect(tiltFrom(0, 15, 40).y).toBe(1)
    expect(tiltFrom(0, 52.5, 40).y).toBeCloseTo(-0.5)
  })
})
