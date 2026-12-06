import { PerformanceMonitor } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { EffectComposer, N8AO, Noise } from '@react-three/postprocessing'
import { useEffect, useMemo, useRef, useState, type RefObject } from 'react'
import { BlendFunction } from 'postprocessing'
import {
  Color,
  Group,
  InstancedMesh,
  MathUtils,
  Plane,
  Raycaster,
  type ShadowMaterial,
  Vector2,
  Vector3,
} from 'three'
import type { SectionId } from '../content/profile'
import { playPop } from '../lib/audio'
import { lerpHex, sectionTints, type Theme } from '../lib/palette'
import { dayLight } from '../lib/timeOfDay'
import { isCompact, useCompact } from '../lib/media'
import { coarsePointer, listenPointer, pointer, pointerActive, tilt } from '../lib/pointer'
import { useExperience } from '../store/experience'
import { ClayParticles } from './ClayParticles'
import { createClayUniforms, textBeadScale } from './clayMaterial'
import {
  measureAnchors,
  resolveMorph,
  settledShape,
  snapMorph,
  type Anchor,
  type MorphState,
} from './director'
import { placement } from './placement'
import { beadSizeFor, QUALITY } from './quality'
import { SceneLights } from './SceneLights'
import type { ShapeName } from './shapes/generated'
import {
  DYNAMIC_SHAPES,
  isDynamicShape,
  loadShapes,
  SCRATCH_SLOT,
  setDynamicShape,
  setScratchShape,
  shapeAt,
  shapeIndex,
  type DynamicShape,
  type SceneShape,
  type ShapeLibrary,
} from './shapes/loadShapes'

const FALL_S = 1.8
const INTRO_DELAY_S = 2.0
const INTRO_S = 1.4
const PLANE_FLIGHT_S = 1.8
const PLANE_REFALL_S = 1.6

interface HomeSceneProps {
  labels: Record<ShapeName, string>
  shapeText: (text: string) => string
}

export default function HomeScene({ labels, shapeText }: HomeSceneProps) {
  const [library, setLibrary] = useState<ShapeLibrary | null>(null)
  const quality = useExperience((s) => s.quality)
  const theme = useExperience((s) => s.theme)
  const lowerQuality = useExperience((s) => s.lowerQuality)
  const dayPart = useExperience((s) => s.dayPart)
  const wrapper = useRef<HTMLDivElement>(null)
  const q = QUALITY[quality]
  const compact = useCompact()

  useEffect(() => {
    listenPointer()
    const { setLoadProgress, setSceneReady } = useExperience.getState()
    let alive = true
    loadShapes(setLoadProgress)
      .then((lib) => {
        if (!alive) return
        setLibrary(lib)
        setSceneReady()
      })
      .catch((err: unknown) => console.error(err))
    return () => {
      alive = false
    }
  }, [])

  // La franja del día se revisa cada minuto: si cambia con la página abierta, la luz transiciona.
  useEffect(() => {
    const { syncDayPart } = useExperience.getState()
    syncDayPart()
    const id = window.setInterval(syncDayPart, 60_000)
    return () => window.clearInterval(id)
  }, [])

  return (
    <div
      ref={wrapper}
      // En móvil la escena vive en una franja fija arriba, con el fondo de la sección: el texto
      // pasa por debajo y nunca encima de las bolitas (ADR-0009).
      className={
        compact
          ? 'scene-band pointer-events-none fixed inset-x-0 top-0 z-30'
          : 'pointer-events-none fixed inset-0 z-0'
      }
      role="img"
      aria-label={labels.initials}
      data-day-part={dayPart}
    >
      <Canvas
        shadows={q.shadows ? 'soft' : false}
        dpr={q.dpr}
        camera={{ position: [0, 0, 7.5], fov: 35 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <PerformanceMonitor onDecline={lowerQuality} flipflops={3} />
        <SceneLights theme={theme} shadows={q.shadows} dayPart={dayPart} />
        {library && (
          <Stage
            library={library}
            theme={theme}
            labels={labels}
            shapeText={shapeText}
            labelTarget={wrapper}
          />
        )}
        {q.ao && (
          <EffectComposer multisampling={4} enableNormalPass={false}>
            <N8AO
              aoRadius={0.35}
              intensity={theme === 'dark' ? 2.2 : 2.8}
              distanceFalloff={0.6}
              halfRes={q.aoHalfRes}
              color={theme === 'dark' ? '#0d0907' : '#4a3226'}
            />
            <Noise premultiply blendFunction={BlendFunction.SOFT_LIGHT} opacity={0.35} />
          </EffectComposer>
        )}
      </Canvas>
    </div>
  )
}

/** Duración del remodelado al cambiar el texto de una forma dinámica. */
const REMOULD_S = 1.8

interface Remould {
  slot: number
  start: number
}

/** Progreso del remodelado de un hueco (1 si no se está remodelando). */
function remouldProgress(slot: number, current: Remould | null, now: number): number {
  if (!current || current.slot !== slot) return 1
  return MathUtils.smootherstep((now - current.start) / 1000 / REMOULD_S, 0, 1)
}

/**
 * Posiciones que se ven ahora en un hueco dinámico. Si ya se estaba remodelando, se interpola
 * entre el hueco auxiliar y el destino, para que un segundo cambio seguido no dé un salto.
 */
function visibleShape(library: ShapeLibrary, slot: number, k: number): Float32Array {
  const target = library.positions[slot]!
  if (k >= 1) return target
  const from = library.positions[SCRATCH_SLOT]!
  return target.map((v, i) => from[i]! + (v - from[i]!) * k)
}

interface StageProps {
  library: ShapeLibrary
  theme: Theme
  labels: Record<ShapeName, string>
  shapeText: (text: string) => string
  labelTarget: RefObject<HTMLDivElement | null>
}

function Stage({ library, theme, labels, shapeText, labelTarget }: StageProps) {
  const quality = useExperience((s) => s.quality)
  const q = QUALITY[quality]
  const uniforms = useMemo(createClayUniforms, [])
  const group = useRef<Group>(null)
  const particles = useRef<Group>(null)
  const anchors = useRef<Anchor[]>([])
  const shapeSection = useRef(new Map<number, SectionId>())
  const intro = useRef({ start: performance.now(), done: false })
  const lastSettled = useRef<number | null>(null)
  const lastBg = useRef('')
  const shadow = useRef<ShadowMaterial>(null)
  // Matiz del fondo por la franja del día: color y cantidad, que se acercan poco a poco.
  const dayTint = useRef<{
    color: Color
    amount: number
    target: Color
    base: Color
    theme: Theme
  } | null>(null)

  const tmp = useMemo(
    () => ({
      ray: new Raycaster(),
      plane: new Plane(new Vector3(0, 0, 1), 0),
      ndc: new Vector2(),
      hit: new Vector3(),
    }),
    [],
  )

  const pileIdx = shapeIndex('pile')
  const touch = useMemo(coarsePointer, [])
  const compact = useCompact()
  const compactNow = useRef(compact)
  useEffect(() => {
    compactNow.current = compact
  }, [compact])
  const company = useExperience((s) => s.company)
  const visitorName = useExperience((s) => s.visitorName)
  const texts: Record<DynamicShape, string | null> = { company, visitor: visitorName }

  // Formas de texto: se muestrean en el navegador al cambiar el texto (ver textShape.ts).
  const sampled = useRef<Partial<Record<DynamicShape, string>>>({})
  const remould = useRef<Remould | null>(null)
  useEffect(() => {
    let alive = true
    const pending: Record<DynamicShape, string | null> = { company, visitor: visitorName }
    for (const name of DYNAMIC_SHAPES) {
      const text = pending[name]
      if (!text || sampled.current[name] === text) continue
      import('./shapes/textShape')
        .then((m) => m.textToPoints(text, library.count))
        .then((shape) => {
          if (!alive || !shape) return
          sampled.current[name] = text
          // Lo que se ve ahora pasa al hueco auxiliar y las bolitas se remodelan desde ahí.
          const slot = shapeIndex(name)
          const now = performance.now()
          const k = remouldProgress(slot, remould.current, now)
          const scales = uniforms.uShapeScale.value
          scales[SCRATCH_SLOT] = scales[SCRATCH_SLOT]! + (scales[slot]! - scales[SCRATCH_SLOT]!) * k
          scales[slot] = textBeadScale(shape.letterHeight)
          setScratchShape(library, visibleShape(library, slot, k))
          setDynamicShape(library, name, shape.points)
          remould.current = { slot, start: now }
          lastSettled.current = SCRATCH_SLOT
        })
        .catch((err: unknown) => console.error(err))
    }
    return () => {
      alive = false
    }
  }, [company, visitorName, library, uniforms])

  const describe = (name: SceneShape): string => {
    if (!isDynamicShape(name)) return labels[name]
    const text = texts[name]
    return text ? shapeText(text) : labels.initials
  }

  useEffect(() => {
    uniforms.uBeadSize.value = beadSizeFor(q.count)
  }, [q.count, uniforms])

  useEffect(
    () => () => {
      document.documentElement.style.backgroundColor = ''
      document.documentElement.style.removeProperty('--section-bg')
    },
    [],
  )

  useEffect(() => {
    const measure = () => {
      const map = new Map<number, SectionId>()
      const compact = isCompact()
      const items = Array.from(document.querySelectorAll<HTMLElement>('[data-shape]')).map((el) => {
        const shape = shapeIndex(el.dataset.shape as SceneShape)
        const section = el.closest('section')?.id as SectionId | undefined
        if (section) map.set(shape, section)
        const r = el.getBoundingClientRect()
        // En móvil cuenta dónde empieza el contenido: en un Step, tras el hueco de la franja.
        const pad = compact ? parseFloat(getComputedStyle(el).paddingTop) || 0 : 0
        return { top: r.top + window.scrollY + pad, height: r.height, shape }
      })
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      // Altura de la franja más el margen que deja el Step antes del texto (2rem).
      const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16
      const band = (labelTarget.current?.offsetHeight ?? 0) + 2 * rem
      anchors.current = compact
        ? measureAnchors(items, window.innerHeight, maxScroll, 'start', band)
        : measureAnchors(items, window.innerHeight, maxScroll)
      shapeSection.current = map
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(document.body)
    // La franja cambia de alto al pasar de escritorio a móvil (p. ej. al girar una tableta).
    if (labelTarget.current) ro.observe(labelTarget.current)
    // Una sección puede cambiar de forma sin cambiar de tamaño (p. ej. el hero con ?para=).
    const mo = new MutationObserver(measure)
    mo.observe(document.body, { subtree: true, childList: true, attributeFilter: ['data-shape'] })
    window.addEventListener('resize', measure)
    return () => {
      ro.disconnect()
      mo.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [labelTarget])

  useFrame((state, delta) => {
    const s = useExperience.getState()
    const still = s.reducedMotion || s.paused
    const now = performance.now()
    const u = uniforms

    let morph: MorphState = resolveMorph(window.scrollY, anchors.current)
    if (still) morph = snapMorph(morph)

    if (!intro.current.done) {
      if (still) {
        intro.current.done = true
        u.uFall.value = 1
      } else {
        const e = (now - intro.current.start) / 1000
        u.uFall.value = Math.min(1, e / FALL_S)
        const k = MathUtils.clamp((e - INTRO_DELAY_S) / INTRO_S, 0, 1)
        if (k >= 1) intro.current.done = true
        else morph = { from: pileIdx, to: morph.from, t: k }
      }
    }

    // Remodelado tras cambiar un texto, si la escena está mostrando esa forma.
    const r = remould.current
    if (r) {
      const k = (now - r.start) / 1000 / REMOULD_S
      if (k >= 1 || still) remould.current = null
      else if (settledShape(morph) === r.slot) {
        morph = { from: SCRATCH_SLOT, to: r.slot, t: MathUtils.smootherstep(k, 0, 1) }
      }
    }

    if (s.planeLaunchedAt !== null && !still) {
      const e = (now - s.planeLaunchedAt) / 1000
      if (e < PLANE_FLIGHT_S) {
        const k = e / PLANE_FLIGHT_S
        u.uFlight.value.set(k * k * 9, k * k * 4, -k * 3)
      } else {
        u.uFlight.value.set(0, 0, 0)
        u.uFall.value = Math.min(1, (e - PLANE_FLIGHT_S) / PLANE_REFALL_S)
      }
    }

    u.uFrom.value = morph.from
    u.uTo.value = morph.to
    u.uT.value = morph.t
    if (!still) u.uTime.value += delta
    u.uBreath.value = MathUtils.damp(u.uBreath.value, still ? 0 : 1, 4, delta)

    const settled = settledShape(morph)
    if (settled !== null && settled !== lastSettled.current) {
      if (lastSettled.current !== null && s.sound && intro.current.done) {
        playPop(0.85 + (settled % 5) * 0.08)
      }
      lastSettled.current = settled
      const name = shapeAt(settled)
      if (name) {
        labelTarget.current?.setAttribute('aria-label', describe(name))
        // Estado legible para los tests e2e, independiente del idioma y de los píxeles.
        labelTarget.current?.setAttribute('data-active-shape', name)
      }
    }

    // Colocación: a la derecha del texto en escritorio, centrada en la franja en móvil.
    const g = group.current
    if (g) {
      const vp = state.viewport.getCurrentViewport(state.camera, [0, 0, 0])
      const target = placement(vp, compactNow.current)
      g.position.x = MathUtils.damp(g.position.x, target.x, 4, delta)
      g.position.y = MathUtils.damp(g.position.y, target.y, 4, delta)
      g.scale.setScalar(MathUtils.damp(g.scale.x, target.scale, 4, delta))
      // En táctil, el giro sale del giroscopio y la peana gira más, para que se note el 3D.
      const gyro = touch && tilt.active
      const px = still ? 0 : gyro ? tilt.x : touch ? 0 : pointer.x
      const py = still ? 0 : gyro ? tilt.y : touch ? 0 : pointer.y
      const sway = touch ? 0.5 : 0.12
      g.rotation.y = MathUtils.damp(
        g.rotation.y,
        Math.sin(u.uTime.value * 0.25) * sway + px * (touch ? 0.45 : 0.12),
        3,
        delta,
      )
      g.rotation.x = MathUtils.damp(g.rotation.x, -py * (touch ? 0.25 : 0.06), 3, delta)
    }

    // Puntero en el espacio local de las partículas.
    const active = pointerActive(now) && !still
    const targetForce = !active ? 0 : s.mold ? (pointer.down ? -0.5 : 0.45) : 0.2
    u.uPointerForce.value = MathUtils.damp(u.uPointerForce.value, targetForce, 6, delta)
    u.uPointerRadius.value = MathUtils.damp(u.uPointerRadius.value, s.mold ? 1.0 : 0.55, 6, delta)
    const mesh = particles.current?.children[0] as InstancedMesh | undefined
    if (active && mesh) {
      tmp.ndc.set(pointer.x, pointer.y)
      tmp.ray.setFromCamera(tmp.ndc, state.camera)
      if (tmp.ray.ray.intersectPlane(tmp.plane, tmp.hit)) {
        mesh.worldToLocal(tmp.hit)
        u.uPointer.value.lerp(tmp.hit, 1 - Math.exp(-18 * delta))
      }
    }

    // Fondo: tono de la sección actual interpolado con la siguiente. Se pinta en <html> y el
    // canvas es transparente, para que haya contenido que pase por detrás de las bolitas.
    const tints = sectionTints[theme]
    const fromSection = shapeSection.current.get(morph.from) ?? 'hero'
    const toSection = shapeSection.current.get(morph.to) ?? fromSection
    const light = dayLight[theme][s.dayPart]
    const dt = (dayTint.current ??= {
      color: new Color(light.tint),
      amount: light.tintAmount,
      target: new Color(),
      base: new Color(),
      theme,
    })
    // Al cambiar de tema el matiz cambia de golpe, como el fondo; si no, se vería un destello.
    const k = still || dt.theme !== theme ? 1 : 1 - Math.exp(-1.5 * delta)
    dt.theme = theme
    if (shadow.current) shadow.current.opacity += (light.shadow - shadow.current.opacity) * k
    dt.color.lerp(dt.target.set(light.tint), k)
    dt.amount += (light.tintAmount - dt.amount) * k
    const section = lerpHex(tints[fromSection], tints[toSection], morph.t)
    const hex = `#${dt.base.set(section).lerp(dt.color, dt.amount).getHexString()}`
    if (hex !== lastBg.current) {
      lastBg.current = hex
      document.documentElement.style.backgroundColor = hex
      // La franja de móvil y su degradado usan el mismo tono.
      document.documentElement.style.setProperty('--section-bg', hex)
    }
  })

  return (
    <group ref={group}>
      <group ref={particles}>
        <ClayParticles
          library={library}
          uniforms={uniforms}
          count={q.count}
          theme={theme}
          lowPoly={q.lowPoly}
          castShadow={q.shadows}
        />
      </group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.95, 0]} receiveShadow>
        <planeGeometry args={[14, 14]} />
        <shadowMaterial ref={shadow} transparent opacity={dayLight[theme].afternoon.shadow} />
      </mesh>
    </group>
  )
}
