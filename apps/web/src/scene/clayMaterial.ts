import {
  Color,
  MeshDepthMaterial,
  MeshPhysicalMaterial,
  RGBADepthPacking,
  Vector3,
  type IUniform,
  type Material,
  type Texture,
} from 'three'
import clayMorphSource from './shaders/clayMorph.glsl?raw'
import {
  SHAPE_NAMES,
  SHAPE_ROWS_PER_SHAPE,
  SHAPE_TEX_WIDTH,
  type ShapeName,
} from './shapes/generated'
import { TOTAL_SHAPES } from './shapes/loadShapes'

/** Bolitas más pequeñas en las formas de texto, para que las letras finas se lean. */
const TEXT_BEAD_SCALE = 0.72

/** Altura de letra (en unidades de la escena) de un texto corto como «ANA», que ya se lee bien. */
const TEXT_REF_LETTER_HEIGHT = 1

/**
 * Escala de bolita para un texto: cuanto más largo, más pequeñas son sus letras y más pequeñas
 * tienen que ser las bolitas para que el trazo no se convierta en un bulto. El exponente (< 1)
 * evita que queden huecos, porque el número de bolitas es el mismo.
 */
export function textBeadScale(letterHeight: number): number {
  const ratio = Math.min(1, letterHeight / TEXT_REF_LETTER_HEIGHT)
  return TEXT_BEAD_SCALE * Math.max(0.4, Math.pow(ratio, 0.75))
}

/** Escala del tamaño de bolita por forma; las que no aparecen usan 1. */
const SHAPE_BEAD_SCALE: Partial<Record<ShapeName, number>> = {
  desk: 0.85,
}

const clayMorph = `#define CLAY_SHAPES ${TOTAL_SHAPES}\n${clayMorphSource}`

/** Sustituye `#include <clay_morph>` por el bloque común de morphing. */
export function withClayMorph(source: string): string {
  return source.replace('#include <clay_morph>', clayMorph)
}

export interface ClayUniforms {
  uShapes: IUniform<Texture | null>
  uFrom: IUniform<number>
  uTo: IUniform<number>
  uT: IUniform<number>
  uFall: IUniform<number>
  uTime: IUniform<number>
  uBreath: IUniform<number>
  uPointer: IUniform<Vector3>
  uPointerForce: IUniform<number>
  uPointerRadius: IUniform<number>
  uBeadSize: IUniform<number>
  uShapeScale: IUniform<number[]>
  uSpringFreq: IUniform<number>
  uSpringDamp: IUniform<number>
  uScatter: IUniform<number>
  uFlight: IUniform<Vector3>
  uTexWidth: IUniform<number>
  uRows: IUniform<number>
  [key: string]: IUniform
}

export function createClayUniforms(): ClayUniforms {
  return {
    uShapes: { value: null },
    uFrom: { value: 0 },
    uTo: { value: 0 },
    uT: { value: 0 },
    uFall: { value: 0 },
    uTime: { value: 0 },
    uBreath: { value: 1 },
    uPointer: { value: new Vector3(99, 99, 0) },
    uPointerForce: { value: 0 },
    uPointerRadius: { value: 0.55 },
    uBeadSize: { value: 0.048 },
    uShapeScale: {
      value: Array.from({ length: TOTAL_SHAPES }, (_, i) =>
        i < SHAPE_NAMES.length ? (SHAPE_BEAD_SCALE[SHAPE_NAMES[i]!] ?? 1) : TEXT_BEAD_SCALE,
      ),
    },
    uSpringFreq: { value: 9 },
    uSpringDamp: { value: 6 },
    uScatter: { value: 0.35 },
    uFlight: { value: new Vector3() },
    uTexWidth: { value: SHAPE_TEX_WIDTH },
    uRows: { value: SHAPE_ROWS_PER_SHAPE },
  }
}

/** Tiñe el color de la bolita con el de la forma. Solo para materiales que declaran `vColor`. */
const CLAY_TINT = `
#if defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
  vColor.rgb = mix(vColor.rgb, clayToneColor, clayToneMix);
#endif`

/**
 * Inyecta el morphing en el vertex shader. `tint` debe ser false en materiales sin color
 * (como el MeshDepthMaterial de las sombras): three.js define USE_INSTANCING_COLOR porque la
 * malla tiene colores por instancia, pero esos shaders no declaran `vColor` y no compilarían.
 */
function patch(material: Material, uniforms: ClayUniforms, key: string, tint: boolean): void {
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms)
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>\n${clayMorph}`)
      .replace(
        '#include <begin_vertex>',
        `vec3 transformed = clayPosition(vec3(position));${tint ? CLAY_TINT : ''}`,
      )
  }
  material.customProgramCacheKey = () => key
}

export function createClayMaterial(uniforms: ClayUniforms): MeshPhysicalMaterial {
  const material = new MeshPhysicalMaterial({
    color: new Color('#ffffff'),
    roughness: 0.86,
    metalness: 0,
    sheen: 0.7,
    sheenRoughness: 0.75,
    sheenColor: new Color('#fff4ea'),
  })
  patch(material, uniforms, 'clay-color', true)
  return material
}

export function createClayDepthMaterial(uniforms: ClayUniforms): MeshDepthMaterial {
  const material = new MeshDepthMaterial({ depthPacking: RGBADepthPacking })
  patch(material, uniforms, 'clay-depth', false)
  return material
}
