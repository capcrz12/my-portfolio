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
const LINE_HEIGHT = 1.45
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

/** Texto limpio que se puede moldear con la fuente (o '' si no queda nada). */
export async function cleanClayText(text: string): Promise<string> {
  const font = await loadFont()
  return normalizeClayText(text, (c) => c in font.data.glyphs)
}

/** Devuelve `count` puntos (xyz) sobre la superficie del texto, o null si no hay nada que moldear. */
export async function textToPoints(text: string, count: number): Promise<Float32Array | null> {
  const font = await loadFont()
  const lines = splitClayLines(normalizeClayText(text, (c) => c in font.data.glyphs))
  if (lines.length === 0) return null

  const parts = lines.map((line, i) => {
    const g = new TextGeometry(line, { ...STYLE, font, size: SIZE, depth: DEPTH })
    g.center()
    g.translate(0, ((lines.length - 1) / 2 - i) * LINE_HEIGHT, 0)
    for (const name of Object.keys(g.attributes)) if (name !== 'position') g.deleteAttribute(name)
    return g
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
