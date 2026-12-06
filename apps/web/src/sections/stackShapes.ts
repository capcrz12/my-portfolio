import type { ShapeName } from '../scene/shapes/generated'

/** Tecnologías del stack que tienen forma en la escena: al pulsarlas, las bolitas forman su logo. */
export const TECH_SHAPES: Readonly<Record<string, ShapeName>> = {
  React: 'reactAtom',
  TypeScript: 'tsLogo',
  'Three.js': 'threeLogo',
  'Django REST Framework': 'djangoLogo',
}
