/**
 * Convierte un texto en una nube de puntos con el mismo método que tools/shape-baker
 * (TextGeometry + MeshSurfaceSampler), pero en el navegador. Se carga con import() solo
 * cuando hay un texto que moldear, junto con la fuente (60 KB).
 */
import { Mesh, Vector3 } from 'three'
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js'
import { Font, type FontData } from 'three/examples/jsm/loaders/FontLoader.js'
import { MeshSurfaceSampler } from 'three/examples/jsm/math/MeshSurfaceSampler.js'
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

/** Devuelve `count` puntos (xyz) sobre la superficie del texto, o null si no hay nada que moldear. */
export async function textToPoints(text: string, count: number): Promise<Float32Array | null> {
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

  const sampler = new MeshSurfaceSampler(new Mesh(merged)).build()
  const out = new Float32Array(count * 3)
  const p = new Vector3()
  for (let i = 0; i < count; i++) {
    sampler.sample(p)
    out[i * 3] = p.x
    out[i * 3 + 1] = p.y
    out[i * 3 + 2] = p.z
  }
  merged.dispose()
  return fit(out)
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

/** Centra los puntos y los escala para que la dimensión mayor mida EXTENT (como fit() del baker). */
function fit(points: Float32Array): Float32Array {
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
  return points
}
