import { describe, expect, it } from 'vitest'
import { measureAnchors, resolveMorph, settledShape, snapMorph } from './director'

const anchors = [
  { y: 0, shape: 1 },
  { y: 1000, shape: 2 },
  { y: 2000, shape: 5 },
]

describe('resolveMorph', () => {
  it('mantiene la primera forma antes de la primera ancla', () => {
    expect(resolveMorph(-50, anchors)).toEqual({ from: 1, to: 1, t: 0 })
  })

  it('mantiene la forma al principio del tramo', () => {
    expect(resolveMorph(200, anchors)).toEqual({ from: 1, to: 2, t: 0 })
  })

  it('interpola dentro de la ventana de transición', () => {
    const { from, to, t } = resolveMorph(525, anchors)
    expect([from, to]).toEqual([1, 2])
    expect(t).toBeCloseTo(0.5)
  })

  it('completa la transición antes de llegar a la siguiente ancla', () => {
    expect(resolveMorph(900, anchors).t).toBe(1)
  })

  it('admite formas no consecutivas', () => {
    expect(resolveMorph(1600, anchors)).toMatchObject({ from: 2, to: 5 })
  })

  it('mantiene la última forma al final', () => {
    expect(resolveMorph(99999, anchors)).toEqual({ from: 5, to: 5, t: 0 })
  })

  it('no falla sin anclas', () => {
    expect(resolveMorph(100, [])).toEqual({ from: 0, to: 0, t: 0 })
  })
})

describe('measureAnchors', () => {
  it('centra cada bloque y limita al scroll máximo', () => {
    const result = measureAnchors(
      [
        { top: 0, height: 800, shape: 1 },
        { top: 800, height: 800, shape: 2 },
        { top: 1600, height: 400, shape: 3 },
      ],
      800,
      1200,
    )
    expect(result.map((a) => a.y)).toEqual([0, 800, 1200])
  })

  it('mantiene las anclas estrictamente crecientes', () => {
    const result = measureAnchors(
      [
        { top: 1000, height: 100, shape: 1 },
        { top: 1100, height: 100, shape: 2 },
      ],
      800,
      500,
    )
    expect(result[1]!.y).toBeGreaterThan(result[0]!.y)
  })
})

describe('snapMorph y settledShape', () => {
  it('salta a la forma más cercana', () => {
    expect(snapMorph({ from: 1, to: 2, t: 0.7 })).toEqual({ from: 2, to: 2, t: 0 })
    expect(snapMorph({ from: 1, to: 2, t: 0.2 })).toEqual({ from: 1, to: 1, t: 0 })
  })

  it('solo devuelve forma cuando está completa', () => {
    expect(settledShape({ from: 1, to: 2, t: 0.5 })).toBeNull()
    expect(settledShape({ from: 1, to: 2, t: 0.99 })).toBe(2)
    expect(settledShape({ from: 3, to: 3, t: 0 })).toBe(3)
  })
})
