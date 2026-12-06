import { describe, expect, it } from 'vitest'
import { stackGroups } from '../content/profile'
import { SHAPE_NAMES } from '../scene/shapes/generated'
import { TECH_SHAPES } from './stackShapes'

describe('TECH_SHAPES', () => {
  const chips: readonly string[] = Object.values(stackGroups).flat()

  it('cada tecnología con forma aparece en el stack y su forma existe', () => {
    for (const [tech, shape] of Object.entries(TECH_SHAPES)) {
      expect(chips).toContain(tech)
      expect(SHAPE_NAMES).toContain(shape)
    }
  })

  it('cada logo de la escena tiene su tecnología', () => {
    const logos = ['reactAtom', 'tsLogo', 'threeLogo', 'djangoLogo']
    expect(Object.values(TECH_SHAPES).sort()).toEqual(logos.sort())
  })
})
