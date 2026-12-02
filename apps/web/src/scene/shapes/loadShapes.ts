import { DataTexture, FloatType, NearestFilter, RGBAFormat } from 'three'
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

export function shapeIndex(name: ShapeName): number {
  return SHAPE_NAMES.indexOf(name)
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

async function download(source: ShapeSource, onProgress?: (p: number) => void): Promise<ArrayBuffer> {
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
  const height = rowsPerShape * SHAPE_NAMES.length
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

  const texture = new DataTexture(data, width, height, RGBAFormat, FloatType)
  texture.minFilter = NearestFilter
  texture.magFilter = NearestFilter
  texture.generateMipmaps = false
  texture.needsUpdate = true
  return { texture, positions, count, texWidth: width, rowsPerShape }
}
