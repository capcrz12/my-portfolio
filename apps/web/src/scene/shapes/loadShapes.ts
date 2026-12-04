import { DataTexture, FloatType, NearestFilter, RGBAFormat } from 'three'
import { hash01 } from '../../lib/palette'
import {
  SHAPE_COUNT,
  SHAPE_LAB_COUNT,
  SHAPE_LAB_ROWS_PER_SHAPE,
  SHAPE_LAB_TEX_WIDTH,
  SHAPE_NAMES,
  SHAPE_PALETTES,
  SHAPE_QUANT,
  SHAPE_ROWS_PER_SHAPE,
  SHAPE_TEX_WIDTH,
  SHAPES_LAB_URL,
  SHAPES_URL,
  type ShapeName,
} from './generated'

export interface ShapeLibrary {
  texture: DataTexture
  /** Posiciones decodificadas por forma, para usos en CPU (modo depuración). */
  positions: Float32Array[]
  /** Puntos por forma. */
  count: number
  texWidth: number
  rowsPerShape: number
}

interface ShapeSource {
  url: string
  count: number
  texWidth: number
  rowsPerShape: number
}

const DEFAULT_SOURCE: ShapeSource = {
  url: SHAPES_URL,
  count: SHAPE_COUNT,
  texWidth: SHAPE_TEX_WIDTH,
  rowsPerShape: SHAPE_ROWS_PER_SHAPE,
}

const LAB_SOURCE: ShapeSource = {
  url: SHAPES_LAB_URL,
  count: SHAPE_LAB_COUNT,
  texWidth: SHAPE_LAB_TEX_WIDTH,
  rowsPerShape: SHAPE_LAB_ROWS_PER_SHAPE,
}

/**
 * Formas que se generan en el navegador a partir de un texto (ver textShape.ts):
 * `company` para el enlace personalizado y `visitor` para «tu nombre en arcilla».
 * Ocupan huecos extra al final de la textura, después de las formas precalculadas.
 */
export const DYNAMIC_SHAPES = ['company', 'visitor'] as const
export type DynamicShape = (typeof DYNAMIC_SHAPES)[number]
export type SceneShape = ShapeName | DynamicShape
/**
 * Hueco auxiliar tras las formas dinámicas: guarda lo que se veía antes de cambiar un texto,
 * para que las bolitas se remodelen desde ahí en lugar de saltar (ver HomeScene.tsx).
 */
export const SCRATCH_SLOT = SHAPE_NAMES.length + DYNAMIC_SHAPES.length
export const TOTAL_SHAPES = SCRATCH_SLOT + 1

export function isDynamicShape(name: string): name is DynamicShape {
  return (DYNAMIC_SHAPES as readonly string[]).includes(name)
}

export function shapeIndex(name: SceneShape): number {
  return isDynamicShape(name)
    ? SHAPE_NAMES.length + DYNAMIC_SHAPES.indexOf(name)
    : SHAPE_NAMES.indexOf(name)
}

export function shapeAt(index: number): SceneShape | undefined {
  return SHAPE_NAMES[index] ?? DYNAMIC_SHAPES[index - SHAPE_NAMES.length]
}

/**
 * Tonos terracota para las formas de texto (como las iniciales): con la paleta mezclada de las
 * bolitas, las letras finas se leen peor. Se guardan empaquetados como entero RGB, igual que en decode().
 */
const TEXT_TONES = ['#a3492c', '#c4643f', '#d9795a', '#e8a07f'].map((hex) =>
  parseInt(hex.slice(1), 16),
)

function textTone(i: number): number {
  return TEXT_TONES[Math.floor(hash01(i + 503) * TEXT_TONES.length)]!
}

function writeSlot(library: ShapeLibrary, slot: number, points: Float32Array): void {
  const { count, texWidth: width, rowsPerShape } = library
  const data = library.texture.image.data as Float32Array
  for (let i = 0; i < count; i++) {
    const texel = (slot * rowsPerShape * width + i) * 4
    data[texel] = points[i * 3]!
    data[texel + 1] = points[i * 3 + 1]!
    data[texel + 2] = points[i * 3 + 2]!
    data[texel + 3] = textTone(i)
  }
  library.positions[slot] = points.slice(0, count * 3)
  library.texture.needsUpdate = true
}

/** Escribe las posiciones de una forma dinámica en la textura (en la GPU en el siguiente frame). */
export function setDynamicShape(
  library: ShapeLibrary,
  name: DynamicShape,
  points: Float32Array,
): void {
  writeSlot(library, shapeIndex(name), points)
}

/** Guarda en el hueco auxiliar la forma desde la que se va a remodelar. */
export function setScratchShape(library: ShapeLibrary, points: Float32Array): void {
  writeSlot(library, SCRATCH_SLOT, points)
}

const pending = new Map<string, Promise<ShapeLibrary>>()

function load(source: ShapeSource, onProgress?: (p: number) => void): Promise<ShapeLibrary> {
  let p = pending.get(source.url)
  if (!p) {
    p = download(source, onProgress).then((buffer) => decode(buffer, source))
    pending.set(source.url, p)
  }
  return p
}

export function loadShapes(onProgress?: (p: number) => void): Promise<ShapeLibrary> {
  return load(DEFAULT_SOURCE, onProgress)
}

/** Versión densa para el laboratorio (~5 MB). */
export function loadLabShapes(onProgress?: (p: number) => void): Promise<ShapeLibrary> {
  return load(LAB_SOURCE, onProgress)
}

async function download(
  source: ShapeSource,
  onProgress?: (p: number) => void,
): Promise<ArrayBuffer> {
  const res = await fetch(source.url)
  if (!res.ok || !res.body) throw new Error(`No se pudieron cargar las formas (${res.status})`)
  const total = SHAPE_NAMES.length * source.count * (3 * 2 + 1)
  const reader = res.body.getReader()
  const buffer = new Uint8Array(total)
  let received = 0
  for (;;) {
    const { done, value } = await reader.read()
    if (done) break
    buffer.set(value.subarray(0, Math.max(0, total - received)), received)
    received += value.length
    onProgress?.(Math.min(1, received / total))
  }
  return buffer.buffer
}

function decode(buffer: ArrayBuffer, source: ShapeSource): ShapeLibrary {
  const { count, texWidth: width, rowsPerShape } = source
  const positionBytes = SHAPE_NAMES.length * count * 3 * 2
  const raw = new Int16Array(buffer, 0, positionBytes / 2)
  const colorIndex = new Uint8Array(buffer, positionBytes)
  const height = rowsPerShape * TOTAL_SHAPES
  const data = new Float32Array(width * height * 4)
  const positions: Float32Array[] = []

  SHAPE_NAMES.forEach((_, s) => {
    const palette = SHAPE_PALETTES[s]!.map((hex) => parseInt(hex.slice(1), 16))
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const src = (s * count + i) * 3
      const texel = (s * rowsPerShape * width + i) * 4
      for (let k = 0; k < 3; k++) {
        const v = raw[src + k]! / SHAPE_QUANT
        pos[i * 3 + k] = v
        data[texel + k] = v
      }
      // Color RGB empaquetado como entero (exacto en float32).
      data[texel + 3] = palette[colorIndex[s * count + i]!]!
    }
    positions.push(pos)
  })

  // Huecos dinámicos: hasta que se escriba un texto, muestran las iniciales en tonos terracota.
  const initials = positions[SHAPE_NAMES.indexOf('initials')]!
  // El hueco auxiliar (SCRATCH_SLOT) también empieza con las iniciales.
  for (let s = SHAPE_NAMES.length; s < TOTAL_SHAPES; s++) {
    for (let i = 0; i < count; i++) {
      const texel = (s * rowsPerShape * width + i) * 4
      data[texel] = initials[i * 3]!
      data[texel + 1] = initials[i * 3 + 1]!
      data[texel + 2] = initials[i * 3 + 2]!
      data[texel + 3] = textTone(i)
    }
    positions.push(initials.slice())
  }

  const texture = new DataTexture(data, width, height, RGBAFormat, FloatType)
  texture.minFilter = NearestFilter
  texture.magFilter = NearestFilter
  texture.generateMipmaps = false
  texture.needsUpdate = true
  return { texture, positions, count, texWidth: width, rowsPerShape }
}
