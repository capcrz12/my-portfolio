/**
 * Convierte un texto en una nube de puntos con el mismo método que tools/shape-baker
 * (TextGeometry + MeshSurfaceSampler), pero en el navegador. Se carga con import() solo
 * cuando hay un texto que moldear, junto con la fuente (60 KB).
 */
import { type BufferGeometry, Vector3 } from 'three'
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js'
import { Font, type FontData } from 'three/examples/jsm/loaders/FontLoader.js'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { normalizeClayText, splitClayLines } from '../../lib/clayText'

const FONT_URL = '/fonts/helvetiker_bold.typeface.json'
/** Mismo estilo que TEXT_STYLE en bake.mjs, para que las letras se parezcan a las iniciales. */
const STYLE = {
  curveSegments: 8,
  bevelEnabled: true,
  bevelThickness: 0.05,
  bevelSize: 0.035,
  bevelSegments: 3,
}
const SIZE = 1.2
const DEPTH = 0.4
const LINE_HEIGHT = 1.75
/** Espacio extra entre letras, en unidades de la fuente (SIZE = 1.2). */
const TRACKING = 0.16
/** Tamaño final, igual que fit(pts, 3.3) de las iniciales. */
const EXTENT = 3.3
/**
 * Parte de las bolitas que va a la cara frontal; el resto, a los laterales para dar volumen.
 * La cara trasera no se ve, así que no recibe ninguna: con letras pequeñas, repartirlas por
 * toda la superficie engorda el trazo.
 */
const FRONT_SHARE = 0.8

let fontPromise: Promise<Font> | null = null

function loadFont(): Promise<Font> {
  fontPromise ??= fetch(FONT_URL)
    .then((res) => {
      if (!res.ok) throw new Error(`No se pudo cargar la fuente (${res.status})`)
      return res.json() as Promise<FontData>
    })
    .then((data) => new Font(data))
  fontPromise.catch(() => (fontPromise = null))
  return fontPromise
}

/**
 * Texto tal como se moldea: en mayúsculas (hechas de bolitas, las minúsculas pegadas se leen
 * mal) y solo con caracteres que tiene la fuente. '' si no queda nada.
 */
export async function cleanClayText(text: string): Promise<string> {
  const font = await loadFont()
  return normalizeClayText(text.toLocaleUpperCase(), (c) => c in font.data.glyphs)
}

export interface TextShape {
  /** `count` puntos (xyz) sobre la superficie del texto. */
  points: Float32Array
  /** Altura de las letras una vez encajado el texto, para ajustar el tamaño de las bolitas. */
  letterHeight: number
}

/** Convierte un texto en puntos, o null si no hay nada que moldear. */
export async function textToPoints(text: string, count: number): Promise<TextShape | null> {
  const font = await loadFont()
  const lines = splitClayLines(await cleanClayText(text))
  if (lines.length === 0) return null

  const parts = lines.flatMap((line, i) => {
    const glyphs = layoutLine(font, line)
    const width = glyphs.at(-1)?.end ?? 0
    const y = ((lines.length - 1) / 2 - i) * LINE_HEIGHT
    return glyphs.map(({ char, x }) => {
      const g = new TextGeometry(char, { ...STYLE, font, size: SIZE, depth: DEPTH })
      g.translate(x - width / 2, y - SIZE / 2, -DEPTH / 2)
      for (const name of Object.keys(g.attributes)) if (name !== 'position') g.deleteAttribute(name)
      return g
    })
  })
  const merged = mergeGeometries(parts)
  parts.forEach((g) => g.dispose())
  if (!merged) return null

  const out = sampleSurface(merged, count)
  merged.dispose()
  const scale = fit(out)
  return { points: out, letterHeight: SIZE * scale }
}

/** Triángulos de una zona de la superficie, con su área acumulada para muestrear al azar. */
interface Region {
  starts: number[]
  cumulative: number[]
  total: number
}

const emptyRegion = (): Region => ({ starts: [], cumulative: [], total: 0 })

function addTriangle(region: Region, start: number, area: number): void {
  region.total += area
  region.starts.push(start)
  region.cumulative.push(region.total)
}

/**
 * Muestrea la superficie de forma uniforme por área, pero separando la cara frontal (FRONT_SHARE
 * de las bolitas) de los laterales, y sin la cara trasera.
 */
function sampleSurface(geometry: BufferGeometry, count: number): Float32Array {
  const g = geometry.index ? geometry.toNonIndexed() : geometry
  const pos = g.getAttribute('position')
  const a = new Vector3()
  const b = new Vector3()
  const c = new Vector3()
  const ab = new Vector3()
  const ac = new Vector3()
  const front = emptyRegion()
  const sides = emptyRegion()
  for (let t = 0; t + 2 < pos.count; t += 3) {
    a.fromBufferAttribute(pos, t)
    b.fromBufferAttribute(pos, t + 1)
    c.fromBufferAttribute(pos, t + 2)
    const n = ab.subVectors(b, a).cross(ac.subVectors(c, a))
    const twiceArea = n.length()
    if (twiceArea === 0) continue
    // Caras casi planas en z: tapas (delante si están en z > 0). El resto son laterales y biseles.
    const cap = Math.abs(n.z / twiceArea) > 0.5
    const z = (a.z + b.z + c.z) / 3
    if (cap && z > 0) addTriangle(front, t, twiceArea / 2)
    else if (!cap) addTriangle(sides, t, twiceArea / 2)
  }
  const out = new Float32Array(count * 3)
  const p = new Vector3()
  for (let i = 0; i < count; i++) {
    const region = (i < count * FRONT_SHARE && front.total > 0) || sides.total === 0 ? front : sides
    const t = pickTriangle(region)
    a.fromBufferAttribute(pos, t)
    b.fromBufferAttribute(pos, t + 1)
    c.fromBufferAttribute(pos, t + 2)
    let u = Math.random()
    let v = Math.random()
    if (u + v > 1) {
      u = 1 - u
      v = 1 - v
    }
    p.copy(a).addScaledVector(ab.subVectors(b, a), u).addScaledVector(ac.subVectors(c, a), v)
    out[i * 3] = p.x
    out[i * 3 + 1] = p.y
    out[i * 3 + 2] = p.z
  }
  if (g !== geometry) g.dispose()
  // Mezcla el orden: cualquier prefijo de puntos tiene que ser una muestra uniforme (calidad baja).
  for (let i = count - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    for (let k = 0; k < 3; k++) {
      const tmp = out[i * 3 + k]!
      out[i * 3 + k] = out[j * 3 + k]!
      out[j * 3 + k] = tmp
    }
  }
  return out
}

/** Triángulo al azar, con probabilidad proporcional a su área (búsqueda binaria). */
function pickTriangle(region: Region): number {
  const r = Math.random() * region.total
  let lo = 0
  let hi = region.cumulative.length - 1
  while (lo < hi) {
    const mid = (lo + hi) >> 1
    if (region.cumulative[mid]! < r) lo = mid + 1
    else hi = mid
  }
  return region.starts[lo]!
}

/**
 * Posición x de cada letra de una línea con espaciado extra (TRACKING): con TextGeometry de la
 * línea entera las letras quedan demasiado juntas una vez convertidas en bolitas.
 */
function layoutLine(font: Font, line: string): { char: string; x: number; end: number }[] {
  const scale = SIZE / font.data.resolution
  const out: { char: string; x: number; end: number }[] = []
  let x = 0
  for (const char of line) {
    const advance = (font.data.glyphs[char]?.ha ?? font.data.resolution * 0.3) * scale
    if (char !== ' ') out.push({ char, x, end: x + advance })
    x += advance + TRACKING
  }
  return out
}

/**
 * Centra los puntos y los escala para que la dimensión mayor mida EXTENT (como fit() del baker).
 * Devuelve la escala aplicada.
 */
function fit(points: Float32Array): number {
  const min = [Infinity, Infinity, Infinity]
  const max = [-Infinity, -Infinity, -Infinity]
  for (let i = 0; i < points.length; i += 3) {
    for (let k = 0; k < 3; k++) {
      min[k] = Math.min(min[k]!, points[i + k]!)
      max[k] = Math.max(max[k]!, points[i + k]!)
    }
  }
  const center = min.map((m, k) => (m + max[k]!) / 2)
  const scale = EXTENT / Math.max(...max.map((m, k) => m - min[k]!))
  for (let i = 0; i < points.length; i += 3) {
    for (let k = 0; k < 3; k++) points[i + k] = (points[i + k]! - center[k]!) * scale
  }
  return scale
}
