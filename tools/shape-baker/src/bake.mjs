// Genera las formas de las partículas: cada forma son COUNT puntos muestreados
// sobre la superficie de una geometría, en orden aleatorio (así cualquier prefijo
// es un submuestreo uniforme y la versión móvil puede usar menos instancias).
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import * as THREE from 'three'
import { Font } from 'three/examples/jsm/loaders/FontLoader.js'
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js'
import { MeshSurfaceSampler } from 'three/examples/jsm/math/MeshSurfaceSampler.js'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'

const here = dirname(fileURLToPath(import.meta.url))
const root = resolve(here, '../../..')
const OUT_BIN = resolve(root, 'apps/web/public/shapes/shapes.bin')
const OUT_TS = resolve(root, 'apps/web/src/scene/shapes/generated.ts')

const COUNT = 6000
const QUANT = 8000 // Int16 -> rango de ±4.09 unidades con precisión de 1e-4
const TEX_WIDTH = 128
// Versión densa solo para el laboratorio de /how-its-built; la home no la descarga.
const LAB_COUNT = 50000
const LAB_TEX_WIDTH = 256
const OUT_LAB_BIN = resolve(root, 'apps/web/public/shapes/shapes-lab.bin')

// Puntos por forma en la pasada actual.
let N = COUNT

function mulberry32(seed) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
let rand = mulberry32(20260926)

const font = new Font(
  JSON.parse(readFileSync(resolve(here, '../fonts/helvetiker_bold.typeface.json'), 'utf8')),
)

// ---------- utilidades de geometría ----------

function part(geometry, { position = [0, 0, 0], rotation = [0, 0, 0], scale = [1, 1, 1] } = {}) {
  let g = geometry.index ? geometry.toNonIndexed() : geometry.clone()
  for (const name of Object.keys(g.attributes)) {
    if (name !== 'position') g.deleteAttribute(name)
  }
  const m = new THREE.Matrix4().compose(
    new THREE.Vector3(...position),
    new THREE.Quaternion().setFromEuler(new THREE.Euler(...rotation)),
    new THREE.Vector3(...scale),
  )
  g.applyMatrix4(m)
  g.computeVertexNormals()
  return g
}

function sample(parts, count) {
  const mesh = new THREE.Mesh(mergeGeometries(parts))
  const sampler = new MeshSurfaceSampler(mesh).setRandomGenerator(rand).build()
  const out = new Float32Array(count * 3)
  const p = new THREE.Vector3()
  for (let i = 0; i < count; i++) {
    sampler.sample(p)
    out[i * 3] = p.x
    out[i * 3 + 1] = p.y
    out[i * 3 + 2] = p.z
  }
  return out
}

// Mezcla varios grupos de piezas con un peso fijo de puntos (independiente del área).
function mix(groups) {
  const out = new Float32Array(N * 3)
  const counts = groups.map((g) => Math.round(g.weight * N))
  counts[counts.length - 1] = N - counts.slice(0, -1).reduce((a, b) => a + b, 0)
  const chunks = groups.map((g, i) => sample(g.parts, counts[i]))
  const all = []
  chunks.forEach((c) => {
    for (let i = 0; i < c.length / 3; i++) all.push([c[i * 3], c[i * 3 + 1], c[i * 3 + 2]])
  })
  shuffle(all)
  all.forEach((p, i) => out.set(p, i * 3))
  return out
}

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

const TEXT_STYLE = {
  font,
  curveSegments: 10,
  bevelEnabled: true,
  bevelThickness: 0.05,
  bevelSize: 0.035,
  bevelSegments: 3,
}

function text(str, size, depth = 0.35) {
  const g = new TextGeometry(str, { ...TEXT_STYLE, size, depth })
  g.center()
  return g
}

// Devuelve una función (x, y) => índice del carácter de text(str, size, depth) más cercano,
// para colorear cada letra aunque se toquen.
function glyphOf(str, size, depth = 0.35) {
  const raw = new TextGeometry(str, { ...TEXT_STYLE, size, depth })
  raw.computeBoundingBox()
  const center = raw.boundingBox.getCenter(new THREE.Vector3())
  const outlines = [...str].map((_, k) => {
    const before = font.generateShapes(str.slice(0, k), size).length
    return font
      .generateShapes(str.slice(0, k + 1), size)
      .slice(before)
      .map((s) => s.getPoints(10))
  })
  const distance = (poly, x, y) => {
    let inside = false
    let min = Infinity
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const a = poly[j]
      const b = poly[i]
      if (b.y > y !== a.y > y && x < ((a.x - b.x) * (y - b.y)) / (a.y - b.y) + b.x) inside = !inside
      const dx = a.x - b.x
      const dy = a.y - b.y
      const t = Math.max(0, Math.min(1, ((x - b.x) * dx + (y - b.y) * dy) / (dx * dx + dy * dy || 1)))
      min = Math.min(min, Math.hypot(x - b.x - t * dx, y - b.y - t * dy))
    }
    return inside ? 0 : min
  }
  return (x, y) => {
    const px = x + center.x
    const py = y + center.y
    let best = 0
    let bestD = Infinity
    outlines.forEach((polys, k) => {
      for (const poly of polys) {
        const d = distance(poly, px, py)
        if (d < bestD) [best, bestD] = [k, d]
      }
    })
    return best
  }
}

function rod(a, b, radius = 0.05) {
  return between(a, b, (len) => new THREE.CylinderGeometry(radius, radius, len, 10, 1, true))
}

function limb(a, b, radius) {
  return between(a, b, (len) => new THREE.CapsuleGeometry(radius, len, 6, 14))
}

// Orienta una geometría a lo largo del eje Y entre los puntos a y b.
function between(a, b, makeGeometry) {
  const va = new THREE.Vector3(...a)
  const vb = new THREE.Vector3(...b)
  const g = makeGeometry(va.distanceTo(vb))
  const mid = va.clone().add(vb).multiplyScalar(0.5)
  const q = new THREE.Quaternion().setFromUnitVectors(
    new THREE.Vector3(0, 1, 0),
    vb.clone().sub(va).normalize(),
  )
  g.applyQuaternion(q)
  g.translate(mid.x, mid.y, mid.z)
  return part(g)
}

function rotate(points, [x, y, z]) {
  const m = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(x, y, z))
  const v = new THREE.Vector3()
  for (let i = 0; i < points.length; i += 3) {
    v.set(points[i], points[i + 1], points[i + 2]).applyMatrix4(m)
    points[i] = v.x
    points[i + 1] = v.y
    points[i + 2] = v.z
  }
  return points
}

// Centra la nube y la escala para que su mayor dimensión mida `size`.
function fit(points, size = 3, offset = [0, 0, 0]) {
  const min = [Infinity, Infinity, Infinity]
  const max = [-Infinity, -Infinity, -Infinity]
  for (let i = 0; i < points.length; i += 3) {
    for (let k = 0; k < 3; k++) {
      min[k] = Math.min(min[k], points[i + k])
      max[k] = Math.max(max[k], points[i + k])
    }
  }
  const center = min.map((m, k) => (m + max[k]) / 2)
  const extent = Math.max(...max.map((m, k) => m - min[k]))
  const s = size / extent
  for (let i = 0; i < points.length; i += 3) {
    for (let k = 0; k < 3; k++) points[i + k] = (points[i + k] - center[k]) * s + offset[k]
  }
  return points
}

// ---------- formas ----------

function pile() {
  const out = new Float32Array(N * 3)
  const R = 1.9
  for (let i = 0; i < N; i++) {
    const r = Math.sqrt(rand()) * R
    const a = rand() * Math.PI * 2
    const h = Math.pow(1 - r / R, 1.4) * 1.0
    out[i * 3] = Math.cos(a) * r
    out[i * 3 + 1] = -1.55 + h * (0.75 + rand() * 0.25)
    out[i * 3 + 2] = Math.sin(a) * r * 0.8
  }
  // Arcilla más oscura y húmeda en la base del montón.
  return paint('pile', out, (x, y) => (y < -1.4 ? '#a3492c' : y < -1.1 ? '#c4643f' : y < -0.8 ? '#d9795a' : '#e8a07f'))
}

function initials() {
  const pts = sample([part(text('C.P', 1.2, 0.4))], N)
  const glyph = glyphOf('C.P', 1.2, 0.4)
  paint('initials', pts, (x, y) => (glyph(x, y) === 1 ? '#e8c170' : '#d9795a'))
  return fit(pts, 3.3)
}

// ---------- color ----------

// Paleta de cada forma (se amplía entre pasadas para que los índices sigan siendo válidos)
// e índice de color por punto de la pasada actual.
const palettes = {}
const colorIndex = {}

function setColors(name, hexes) {
  const palette = (palettes[name] ??= [])
  const index = new Uint8Array(hexes.length)
  hexes.forEach((hex, i) => {
    let k = palette.indexOf(hex)
    if (k < 0) k = palette.push(hex) - 1
    index[i] = k
  })
  if (palette.length > 256) throw new Error(`${name}: más de 256 colores`)
  colorIndex[name] = index
}

// Colorea cada punto según su posición: colorAt(x, y, z, i) devuelve un color '#rrggbb'.
function paint(name, pts, colorAt) {
  const hexes = []
  for (let i = 0; i < pts.length; i += 3) hexes.push(colorAt(pts[i], pts[i + 1], pts[i + 2], i / 3))
  setColors(name, hexes)
  return pts
}

// Color de un degradado entre `stops` para t en [0, 1], cuantizado a `steps` tonos.
function gradient(stops, t, steps = 8) {
  const q = Math.round(Math.min(1, Math.max(0, t)) * (steps - 1)) / (steps - 1)
  const f = q * (stops.length - 1)
  const i = Math.min(stops.length - 2, Math.floor(f))
  const [a, b] = [stops[i], stops[i + 1]].map((h) => parseInt(h.slice(1), 16))
  const k = f - i
  const ch = (s) => Math.round(((a >> s) & 255) * (1 - k) + ((b >> s) & 255) * k)
  return `#${((ch(16) << 16) | (ch(8) << 8) | ch(0)).toString(16).padStart(6, '0')}`
}

// Como mix(), pero cada grupo lleva un color fijo o una función color(x, y, z) de la posición.
// Consume la secuencia aleatoria igual que mix().
function mixColored(name, groups) {
  const counts = groups.map((g) => Math.round(g.weight * N))
  counts[counts.length - 1] = N - counts.slice(0, -1).reduce((a, b) => a + b, 0)
  const all = []
  groups.forEach((g, gi) => {
    const pts = sample(g.parts, counts[gi])
    for (let i = 0; i < counts[gi]; i++) {
      const [x, y, z] = [pts[i * 3], pts[i * 3 + 1], pts[i * 3 + 2]]
      all.push([x, y, z, typeof g.color === 'function' ? g.color(x, y, z) : g.color])
    }
  })
  shuffle(all)
  const out = new Float32Array(N * 3)
  all.forEach(([x, y, z], i) => out.set([x, y, z], i * 3))
  setColors(name, all.map((p) => p[3]))
  return out
}

// Ejecuta fn con un generador propio para no alterar la secuencia aleatoria del resto
// de formas.
function isolated(seed, fn) {
  const shared = rand
  rand = mulberry32(seed)
  try {
    return fn()
  } finally {
    rand = shared
  }
}

// Bodegón de escritorio: portátil con código en pantalla, taza de café y un chihuahua debajo.
function desk() {
  return isolated(20261004, () => {
    const tilt = 0.25
    const hinge = [-0.3, 0.06, -0.275]
    const up = [0, Math.cos(tilt), -Math.sin(tilt)]
    const normal = [0, Math.sin(tilt), Math.cos(tilt)]
    // Punto sobre la tapa: (x, y) en el plano de la tapa y d hacia fuera de la pantalla.
    const onLid = (x, y, d) => [hinge[0] + x, hinge[1] + y * up[1] + d * normal[1], hinge[2] + y * up[2] + d * normal[2]]
    const flat = (w, h, x, y, d) =>
      part(new THREE.BoxGeometry(w, h, 0.012), { position: onLid(x, y, d), rotation: [-tilt, 0, 0] })
    const code = [
      [0, 0.42, '#d9795a'],
      [0.1, 0.62, '#9db39a'],
      [0.1, 0.36, '#e8c170'],
      [0.2, 0.5, '#b7a9d6'],
      [0, 0.22, '#d9795a'],
    ]
    const codeColors = [...new Set(code.map(([, , c]) => c))]
    const ball = (r) => new THREE.SphereGeometry(r, 24, 16)
    // Chihuahua bajo la mesa, sobre el suelo y girado hacia la cámara.
    const dogPlacement = new THREE.Matrix4().compose(
      new THREE.Vector3(0.3, -1, 0.8),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 1.0, 0)),
      new THREE.Vector3(1.2, 1.2, 1.2),
    )
    const dog = (g) => g.applyMatrix4(dogPlacement)
    const pts = mixColored('desk', [
      {
        weight: 0.08,
        color: '#c7cbd1',
        parts: [part(new THREE.BoxGeometry(1.3, 0.06, 0.85), { position: [-0.3, 0.03, 0.15] })],
      },
      {
        weight: 0.03,
        color: '#8e939b',
        parts: [part(new THREE.BoxGeometry(1.1, 0.012, 0.4), { position: [-0.3, 0.066, 0.06] })],
      },
      { weight: 0.04, color: '#b3b8c0', parts: [flat(1.3, 0.85, 0, 0.425, -0.02)] },
      { weight: 0.12, color: '#2b2622', parts: [flat(1.18, 0.72, 0, 0.44, 0.005)] },
      ...codeColors.map((color) => ({
        weight: 0.1 / codeColors.length,
        color,
        parts: code
          .map(([indent, w, c], i) => [indent, w, c, i])
          .filter(([, , c]) => c === color)
          .map(([indent, w, , i]) => flat(w, 0.05, -0.5 + indent + w / 2, 0.7 - i * 0.135, 0.017)),
      })),
      {
        weight: 0.12,
        color: '#d9795a',
        parts: [part(new THREE.CylinderGeometry(0.2, 0.18, 0.42, 32, 1, true), { position: [0.75, 0.21, 0.3] })],
      },
      {
        weight: 0.03,
        color: '#d9795a',
        parts: [part(new THREE.TorusGeometry(0.13, 0.045, 10, 24), { position: [1.0, 0.22, 0.3] })],
      },
      {
        weight: 0.02,
        color: '#5a3b2a',
        parts: [part(new THREE.CircleGeometry(0.18, 24), { position: [0.75, 0.38, 0.3], rotation: [-Math.PI / 2, 0, 0] })],
      },
      {
        weight: 0.13,
        color: '#262220',
        parts: [
          part(ball(0.16), { position: [0, 0.27, 0], scale: [0.9, 0.85, 1.4] }),
          part(ball(0.13), { position: [0, 0.45, 0.24] }),
          part(ball(0.055), { position: [0, 0.41, 0.36], scale: [1, 0.8, 1.2] }),
          ...[-1, 1].map((s) =>
            part(new THREE.ConeGeometry(0.075, 0.22, 12), { position: [s * 0.1, 0.62, 0.21], rotation: [0, 0, s * -0.55] }),
          ),
          ...[-1, 1].flatMap((s) => [
            limb([s * 0.07, 0.2, 0.14], [s * 0.07, 0.02, 0.15], 0.035),
            limb([s * 0.07, 0.2, -0.14], [s * 0.07, 0.02, -0.15], 0.035),
          ]),
          limb([0, 0.32, -0.2], [0, 0.46, -0.28], 0.028),
        ].map(dog),
      },
      {
        weight: 0.01,
        color: '#d9795a',
        parts: [dog(part(new THREE.TorusGeometry(0.085, 0.022, 8, 20), { position: [0, 0.36, 0.17], rotation: [1.2, 0, 0] }))],
      },
      {
        weight: 0.05,
        color: '#a87a4e',
        parts: [-1.1, 1.2].flatMap((x) => [-0.55, 0.55].map((z) => rod([x, -0.12, z], [x, -1, z], 0.05))),
      },
      {
        weight: 0.255,
        color: '#b88a5c',
        parts: [part(new THREE.BoxGeometry(2.5, 0.12, 1.4), { position: [0.05, -0.06, 0] })],
      },
    ])
    return fit(rotate(pts, [0.32, 0.3, 0]), 3.2)
  })
}

// Un A400M y un Eurofighter volando en paralelo.
function aircraft() {
  return isolated(20261005, () => {
    const along = (geometry, position, scale = [1, 1, 1]) =>
      part(geometry, { position, rotation: [Math.PI / 2, 0, 0], scale })
    const shift = (g, x) => g.translate(x, 0, 0)

    // A400M: ala alta con cuatro turbohélices y cola en T. Morro hacia +z.
    const engines = [-0.8, -0.42, 0.42, 0.8]
    const a400m = [
      along(new THREE.CapsuleGeometry(0.17, 1.5, 8, 20), [0, 0, 0], [1, 1, 1.1]),
      between([0, 0.02, -0.85], [0, 0.14, -1.25], (len) => new THREE.ConeGeometry(0.15, len, 16, 1, true)),
      part(new THREE.BoxGeometry(2.3, 0.04, 0.32), { position: [0, 0.15, 0.15] }),
      ...engines.map((x) => along(new THREE.CylinderGeometry(0.055, 0.065, 0.32, 14), [x, 0.09, 0.28])),
      part(new THREE.BoxGeometry(0.03, 0.45, 0.3), { position: [0, 0.38, -1.12], rotation: [-0.3, 0, 0] }),
      part(new THREE.BoxGeometry(0.85, 0.03, 0.22), { position: [0, 0.6, -1.2] }),
    ].map((g) => shift(g, -1.35))
    const propellers = engines
      .map((x) => part(new THREE.CircleGeometry(0.15, 20), { position: [x, 0.09, 0.45] }))
      .map((g) => shift(g, -1.35))

    // Eurofighter: ala en delta, canards y doble tobera.
    const delta = new THREE.Shape()
    delta.moveTo(0, 0.25)
    delta.lineTo(0.62, -0.42)
    delta.lineTo(0.62, -0.5)
    delta.lineTo(-0.62, -0.5)
    delta.lineTo(-0.62, -0.42)
    delta.closePath()
    const eurofighter = [
      along(new THREE.CapsuleGeometry(0.09, 1.2, 8, 16), [0, 0, -0.05]),
      between([0, 0, 0.6], [0, 0, 0.95], (len) => new THREE.ConeGeometry(0.09, len, 16, 1, true)),
      part(new THREE.ExtrudeGeometry(delta, { depth: 0.03, bevelEnabled: false }), {
        position: [0, 0.015, -0.2],
        rotation: [Math.PI / 2, 0, 0],
      }),
      part(new THREE.BoxGeometry(0.42, 0.02, 0.1), { position: [0, 0.05, 0.5] }),
      part(new THREE.BoxGeometry(0.22, 0.12, 0.35), { position: [0, -0.1, 0.1] }),
      part(new THREE.BoxGeometry(0.02, 0.32, 0.28), { position: [0, 0.2, -0.5], rotation: [-0.5, 0, 0] }),
      ...[-0.05, 0.05].map((x) => along(new THREE.CylinderGeometry(0.05, 0.05, 0.15, 12, 1, true), [x, 0, -0.72])),
    ].map((g) => shift(g.scale(1.3, 1.3, 1.3), 1.2))

    const pts = mixColored('aircraft', [
      { weight: 0.48, color: '#9aa0a6', parts: a400m },
      { weight: 0.07, color: '#45474b', parts: propellers },
      { weight: 0.45, color: '#7d8794', parts: eurofighter },
    ])
    return fit(rotate(pts, [1.05, Math.PI / 2 - 0.15, 0]), 3.2)
  })
}

function plant() {
  const stemCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, -0.7, 0),
    new THREE.Vector3(0.05, 0, 0),
    new THREE.Vector3(-0.08, 0.6, 0),
    new THREE.Vector3(0.02, 1.15, 0),
  ])
  const leaf = new THREE.SphereGeometry(0.42, 24, 12)
  const leaves = [
    { position: [0.38, 0.05, 0.05], rotation: [0.3, 0, -0.9] },
    { position: [-0.4, 0.35, -0.05], rotation: [-0.2, 0, 0.9] },
    { position: [0.34, 0.7, 0], rotation: [0.2, 0.3, -0.7] },
    { position: [-0.3, 0.98, 0.05], rotation: [0, -0.3, 0.6] },
    { position: [0.05, 1.3, 0], rotation: [0, 0, 0.1] },
  ].map((l) => part(leaf, { ...l, scale: [1, 0.45, 0.22] }))
  return fit(
    mixColored('plant', [
      {
        weight: 0.42,
        color: '#c4643f',
        parts: [
          part(new THREE.CylinderGeometry(0.62, 0.45, 0.8, 40, 1, true), { position: [0, -1.1, 0] }),
          part(new THREE.TorusGeometry(0.64, 0.06, 10, 48), {
            position: [0, -0.7, 0],
            rotation: [Math.PI / 2, 0, 0],
          }),
          part(new THREE.CircleGeometry(0.6, 40), {
            position: [0, -0.74, 0],
            rotation: [-Math.PI / 2, 0, 0],
          }),
        ],
      },
      { weight: 0.1, color: '#6b8a5e', parts: [part(new THREE.TubeGeometry(stemCurve, 40, 0.05, 8, false))] },
      { weight: 0.48, color: '#7f9c7c', parts: leaves },
    ]),
    3,
  )
}

function satellite() {
  const panel = new THREE.BoxGeometry(1.25, 0.62, 0.04, 6, 3, 1)
  const pts = mixColored('satellite', [
    { weight: 0.3, color: '#d9a441', parts: [part(new THREE.BoxGeometry(0.7, 0.8, 0.7))] },
    {
      weight: 0.5,
      color: '#2f4f86',
      parts: [
        part(panel, { position: [-1.35, 0, 0] }),
        part(panel, { position: [1.35, 0, 0] }),
      ],
    },
    { weight: 0.05, color: '#9aa0a6', parts: [rod([-0.72, 0, 0], [0.72, 0, 0], 0.04)] },
    {
      weight: 0.15,
      color: '#e6e1d8',
      parts: [
        part(new THREE.ConeGeometry(0.38, 0.28, 32, 1, true), {
          position: [0, 0.62, 0],
          rotation: [Math.PI, 0, 0],
        }),
        rod([0, 0.4, 0], [0, 0.95, 0], 0.03),
      ],
    },
  ])
  return fit(rotate(pts, [0.35, -0.55, 0.12]), 3.2)
}

function sphere() {
  const pts = sample([part(new THREE.SphereGeometry(1.3, 48, 32))], N)
  return fit(paint('sphere', pts, () => '#9db39a'), 2.7)
}

function scalable() {
  const cube = new THREE.BoxGeometry(0.46, 0.46, 0.46)
  const parts = []
  for (let col = 0; col < 4; col++) {
    for (let h = 0; h <= col; h++) {
      parts.push(part(cube, { position: [(col - 1.5) * 0.58, h * 0.58, 0] }))
    }
  }
  // Cada columna, más alta y de un azul más intenso.
  const blues = ['#b7d0e8', '#8fb3d9', '#5f8fc4', '#3b6fb6']
  const pts = paint('scalable', sample(parts, N), (x) => blues[Math.min(3, Math.max(0, Math.round(x / 0.58 + 1.5)))])
  return fit(rotate(pts, [0.25, -0.5, 0]), 3)
}

function scaffold() {
  const parts = []
  const n = 4
  const step = 0.75
  const o = ((n - 1) * step) / 2
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      for (let k = 0; k < n - 1; k++) {
        parts.push(rod([i * step - o, j * step - o, k * step - o], [i * step - o, j * step - o, (k + 1) * step - o], 0.05))
        parts.push(rod([i * step - o, k * step - o, j * step - o], [i * step - o, (k + 1) * step - o, j * step - o], 0.05))
        parts.push(rod([k * step - o, i * step - o, j * step - o], [(k + 1) * step - o, i * step - o, j * step - o], 0.05))
      }
    }
  }
  // Postes verticales de acero y travesaños amarillos de andamio.
  const onGrid = (v) => Math.abs(((v + o) / step) - Math.round((v + o) / step)) * step < 0.08
  const pts = paint('scaffold', sample(parts, N), (x, y, z) =>
    onGrid(x) && onGrid(z) && !onGrid(y) ? '#8e939b' : '#e0a83a',
  )
  return fit(rotate(pts, [0.45, 0.6, 0]), 2.8)
}

function agileLoop() {
  const arc = new THREE.TorusGeometry(1.1, 0.24, 20, 120, Math.PI * 1.7)
  const head = new THREE.ConeGeometry(0.46, 0.7, 32)
  const angle = Math.PI * 1.7
  const hx = Math.cos(angle) * 1.1
  const hy = Math.sin(angle) * 1.1
  return fit(
    rotate(
      mixColored('agileLoop', [
        {
          weight: 0.82,
          // El bucle cambia de color a lo largo de la iteración.
          color: (x, y) => {
            const a = Math.atan2(y, x)
            return gradient(['#9db39a', '#e8c170', '#d9795a'], (a < 0 ? a + Math.PI * 2 : a) / angle)
          },
          parts: [part(arc)],
        },
        { weight: 0.18, color: '#d9795a', parts: [part(head, { position: [hx, hy, 0], rotation: [0, 0, angle] })] },
      ]),
      [0.35, -0.3, 0.4],
    ),
    2.9,
  )
}

function reactAtom() {
  const orbit = new THREE.TorusGeometry(1.45, 0.07, 12, 180)
  return fit(
    rotate(
      mixColored('reactAtom', [
        {
          weight: 0.86,
          color: '#61dafb',
          parts: [0, Math.PI / 3, (2 * Math.PI) / 3].map((a) =>
            part(orbit, { rotation: [0, 0, a], scale: [1, 0.38, 1] }),
          ),
        },
        { weight: 0.14, color: '#61dafb', parts: [part(new THREE.SphereGeometry(0.28, 24, 16))] },
      ]),
      [0.25, 0.2, 0],
    ),
    3.2,
  )
}

function tsLogo() {
  const s = 2.5
  const t = 0.14
  return fit(
    mixColored('tsLogo', [
      { weight: 0.62, color: '#3178c6', parts: [part(text('TS', 1.05, 0.35), { position: [0.2, -0.25, 0] })] },
      {
        weight: 0.38,
        color: '#235a97',
        parts: [
          part(new THREE.BoxGeometry(s, t, 0.2), { position: [0, s / 2, 0] }),
          part(new THREE.BoxGeometry(s, t, 0.2), { position: [0, -s / 2, 0] }),
          part(new THREE.BoxGeometry(t, s, 0.2), { position: [s / 2, 0, 0] }),
          part(new THREE.BoxGeometry(t, s, 0.2), { position: [-s / 2, 0, 0] }),
        ],
      },
    ]),
    2.9,
  )
}

function threeLogo() {
  const edges = []
  const tri = (a, b, c, depth) => {
    if (depth === 0) {
      edges.push([a, b], [b, c], [c, a])
      return
    }
    const ab = a.map((v, i) => (v + b[i]) / 2)
    const bc = b.map((v, i) => (v + c[i]) / 2)
    const ca = c.map((v, i) => (v + a[i]) / 2)
    tri(a, ab, ca, depth - 1)
    tri(ab, b, bc, depth - 1)
    tri(ca, bc, c, depth - 1)
  }
  tri([-1.6, -1.3, 0], [1.6, -1.3, 0], [0, 1.5, 0], 2)
  const pts = paint('threeLogo', sample(edges.map(([a, b]) => rod(a, b, 0.06)), N), () => '#3b3632')
  return fit(rotate(pts, [0.2, -0.45, 0.05]), 3.1)
}

function djangoLogo() {
  const pts = sample([part(text('dj', 1.6, 0.45))], N)
  const glyph = glyphOf('dj', 1.6, 0.45)
  paint('djangoLogo', pts, (x, y) => (glyph(x, y) === 0 ? '#0c4b33' : '#44b78b'))
  return fit(pts, 2.8)
}

function sculpture() {
  return fit(
    mixColored('sculpture', [
      {
        weight: 0.8,
        color: '#d9795a',
        parts: [part(new THREE.TorusKnotGeometry(0.72, 0.22, 220, 20, 2, 3), { position: [0, 0.4, 0] })],
      },
      {
        weight: 0.2,
        color: '#e6dfd5',
        parts: [part(new THREE.BoxGeometry(1.1, 0.5, 1.1), { position: [0, -1.1, 0] })],
      },
    ]),
    3,
  )
}

function mathShape() {
  const pts = sample([part(text('f(x)', 1.0, 0.35))], N)
  const glyph = glyphOf('f(x)', 1.0, 0.35)
  const colors = ['#8b7bc0', '#8e939b', '#d9795a', '#8e939b']
  paint('mathShape', pts, (x, y) => colors[glyph(x, y)])
  return fit(pts, 3.2)
}

function mountains() {
  const peaks = [
    [-0.6, -0.3, 1.1, 0.5],
    [0.7, 0.25, 0.8, 0.45],
    [0.15, 0.9, 0.55, 0.4],
    [-1.0, 0.8, 0.4, 0.35],
  ]
  const height = (x, z) =>
    peaks.reduce((h, [px, pz, ph, ps]) => h + ph * Math.exp(-((x - px) ** 2 + (z - pz) ** 2) / (2 * ps * ps)), 0) +
    0.04 * Math.sin(x * 5) * Math.cos(z * 4)
  const ground = new THREE.PlaneGeometry(3.2, 3.2, 90, 90)
  ground.rotateX(-Math.PI / 2)
  const pos = ground.attributes.position
  for (let i = 0; i < pos.count; i++) pos.setY(i, height(pos.getX(i), pos.getZ(i)))
  const route = [
    [-1.45, 1.3],
    [-1.0, 0.6],
    [-0.9, 0.05],
    [-0.6, -0.3],
    [-0.1, -0.2],
    [0.35, 0.2],
    [0.7, 0.25],
  ].map(([x, z]) => new THREE.Vector3(x, height(x, z) + 0.07, z))
  const tube = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(route), 120, 0.05, 8, false)
  return fit(
    rotate(
      mixColored('mountains', [
        {
          weight: 0.8,
          // Prado, bosque, roca y nieve según la altura.
          color: (x, y) =>
            y < 0.1 ? '#9db39a' : y < 0.4 ? '#6f8f6a' : y < 0.7 ? '#9c7b58' : y < 0.92 ? '#9aa0a6' : '#f4f1ec',
          parts: [part(ground)],
        },
        { weight: 0.2, color: '#d9795a', parts: [part(tube)] },
      ]),
      [0.45, 0.35, 0],
    ),
    3.3,
  )
}

// Medalla con su cinta, para Certificaciones. Generador propio: no cambia el resto de formas.
function medal() {
  return isolated(20261208, () => {
    // Estrella de cinco puntas en relieve sobre la cara de la medalla.
    const star = new THREE.Shape()
    for (let i = 0; i < 10; i++) {
      const r = i % 2 ? 0.22 : 0.52
      const a = Math.PI / 2 + (i * Math.PI) / 5
      if (i === 0) star.moveTo(r * Math.cos(a), r * Math.sin(a))
      else star.lineTo(r * Math.cos(a), r * Math.sin(a))
    }
    // Dos tiras que salen juntas del borde superior y se abren en V, por detrás del disco.
    const strip = (side) =>
      part(new THREE.BoxGeometry(0.5, 1.85, 0.08), {
        position: [side * 0.5, 1.65, -0.18],
        rotation: [0, 0, side * -0.39],
      })
    const pts = mixColored('medal', [
      {
        weight: 0.36,
        color: '#e8c170',
        parts: [part(new THREE.CylinderGeometry(1, 1, 0.2, 64), { rotation: [Math.PI / 2, 0, 0] })],
      },
      { weight: 0.16, color: '#d9a441', parts: [part(new THREE.TorusGeometry(1, 0.13, 12, 64))] },
      {
        weight: 0.14,
        color: '#b8862f',
        parts: [
          part(new THREE.ExtrudeGeometry(star, { depth: 0.12, bevelEnabled: false }), {
            position: [0, 0, 0.1],
          }),
        ],
      },
      { weight: 0.17, color: '#d9795a', parts: [strip(-1)] },
      { weight: 0.17, color: '#9db39a', parts: [strip(1)] },
    ])
    return fit(rotate(pts, [0.1, -0.35, 0.04]), 3.3)
  })
}

function pedestal() {
  return fit(
    mixColored('pedestal', [
      { weight: 0.6, color: '#e6dfd5', parts: [part(new THREE.CylinderGeometry(1.0, 1.15, 0.45, 64))] },
      {
        weight: 0.4,
        color: '#c9b8a8',
        parts: [
          part(new THREE.RingGeometry(1.35, 1.9, 64, 2), {
            position: [0, -0.22, 0],
            rotation: [-Math.PI / 2, 0, 0],
          }),
        ],
      },
    ]),
    3.8,
    [0, -1.35, 0],
  )
}

function paperPlane() {
  const NOSE = [1.4, 0, 0]
  const C = [-1.1, 0, 0]
  const L = [-1.1, 0.05, -0.95]
  const R = [-1.1, 0.05, 0.95]
  const K = [-1.1, -0.45, 0]
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute([...NOSE, ...C, ...L, ...NOSE, ...R, ...C, ...NOSE, ...K, ...C], 3))
  const pts = sample([part(g)], N)
  // Papel azul (el blanco se pierde sobre el fondo crema) con quilla y un ala en sombra.
  paint('paperPlane', pts, (x, y, z) => (y < -0.06 ? '#4f7fb8' : z < 0 ? '#9cc0e6' : '#7aa5d6'))
  for (let i = 0; i < pts.length; i += 3) pts[i + 1] += (rand() - 0.5) * 0.06
  return fit(rotate(pts, [0.35, -0.5, 0.18]), 3.3)
}

// El orden coincide con el recorrido de la página.
const SHAPES = {
  pile,
  initials,
  desk,
  plant,
  aircraft,
  satellite,
  sphere,
  scalable,
  scaffold,
  agileLoop,
  reactAtom,
  tsLogo,
  threeLogo,
  djangoLogo,
  sculpture,
  mathShape,
  mountains,
  medal,
  pedestal,
  paperPlane,
}

const names = Object.keys(SHAPES)

// Binario: posiciones Int16 (xyz) de todas las formas y, a continuación, un índice de 8 bits
// por punto en la paleta de su forma (SHAPE_PALETTES).
function bakeAll(count) {
  N = count
  const positions = new Int16Array(names.length * count * 3)
  const indices = new Uint8Array(names.length * count)
  names.forEach((name, s) => {
    delete colorIndex[name]
    const pts = SHAPES[name]()
    if (!colorIndex[name]) throw new Error(`${name}: la forma no define sus colores`)
    for (let i = 0; i < pts.length; i++) {
      positions[s * count * 3 + i] = Math.max(-32767, Math.min(32767, Math.round(pts[i] * QUANT)))
    }
    indices.set(colorIndex[name], s * count)
    console.log(`  ${name.padEnd(12)} ${count} ok (${palettes[name].length} colores)`)
  })
  return Buffer.concat([Buffer.from(positions.buffer), Buffer.from(indices.buffer)])
}

const rowsPerShape = Math.ceil(COUNT / TEX_WIDTH)
const labRowsPerShape = Math.ceil(LAB_COUNT / LAB_TEX_WIDTH)
const data = bakeAll(COUNT)
// Después de la pasada normal para no alterar su secuencia aleatoria.
const labData = bakeAll(LAB_COUNT)

mkdirSync(dirname(OUT_BIN), { recursive: true })
writeFileSync(OUT_BIN, data)
writeFileSync(OUT_LAB_BIN, labData)
writeFileSync(
  OUT_TS,
  `// Archivo generado por tools/shape-baker. No editar a mano: ejecuta \`npm run bake\`.
export const SHAPE_NAMES = ${JSON.stringify(names)} as const
export type ShapeName = (typeof SHAPE_NAMES)[number]
/** Colores ('#rrggbb', sRGB) de cada forma, en el orden de SHAPE_NAMES. */
export const SHAPE_PALETTES: ReadonlyArray<readonly string[]> = ${JSON.stringify(names.map((n) => palettes[n]))}
export const SHAPE_COUNT = ${COUNT}
export const SHAPE_QUANT = ${QUANT}
export const SHAPE_TEX_WIDTH = ${TEX_WIDTH}
export const SHAPE_ROWS_PER_SHAPE = ${rowsPerShape}
export const SHAPES_URL = '/shapes/shapes.bin'
export const SHAPE_LAB_COUNT = ${LAB_COUNT}
export const SHAPE_LAB_TEX_WIDTH = ${LAB_TEX_WIDTH}
export const SHAPE_LAB_ROWS_PER_SHAPE = ${labRowsPerShape}
export const SHAPES_LAB_URL = '/shapes/shapes-lab.bin'
`,
)
console.log(`Formas: ${names.length} x ${COUNT} puntos (${(data.byteLength / 1024).toFixed(0)} KB).`)
console.log(`Laboratorio: ${names.length} x ${LAB_COUNT} puntos (${(labData.byteLength / 1024).toFixed(0)} KB).`)
