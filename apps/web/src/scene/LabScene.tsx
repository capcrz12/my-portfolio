import { OrbitControls } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { EffectComposer, N8AO } from '@react-three/postprocessing'
import { useEffect, useMemo, useRef, useState } from 'react'
import { BufferAttribute, BufferGeometry, MathUtils } from 'three'
import type { Theme } from '../lib/palette'
import { ClayParticles } from './ClayParticles'
import { ClayPoints } from './ClayPoints'
import { createClayUniforms } from './clayMaterial'
import { SceneLights } from './SceneLights'
import { SHAPE_NAMES, type ShapeName } from './shapes/generated'
import { loadLabShapes, loadShapes, shapeIndex, type ShapeLibrary } from './shapes/loadShapes'

export type LabRenderer = 'meshes' | 'points'

export interface LabSettings {
  renderer: LabRenderer
  dense: boolean
  from: ShapeName
  to: ShapeName
  t: number
  autoplay: boolean
  count: number
  beadSize: number
  springFreq: number
  springDamp: number
  scatter: number
  lowPoly: boolean
  shadows: boolean
  sphereDepth: boolean
  wireframe: boolean
  showTargets: boolean
  ao: boolean
}

export interface LabStats {
  fps: number
  frameMs: number
  calls: number
  triangles: number
  points: number
  instances: number
}

interface LabSceneProps {
  settings: LabSettings
  theme: Theme
  onStats: (stats: LabStats) => void
}

export default function LabScene({ settings, theme, onStats }: LabSceneProps) {
  const [libraries, setLibraries] = useState<{ standard?: ShapeLibrary; dense?: ShapeLibrary }>({})
  const key = settings.dense ? 'dense' : 'standard'
  const library = libraries[key]

  useEffect(() => {
    const load = settings.dense ? loadLabShapes : loadShapes
    load()
      .then((lib) => setLibraries((prev) => ({ ...prev, [key]: lib })))
      .catch((err: unknown) => console.error(err))
  }, [settings.dense, key])

  return (
    <Canvas shadows="soft" dpr={[1, 2]} camera={{ position: [0, 0.4, 7], fov: 35 }}>
      <color attach="background" args={[theme === 'dark' ? '#1F1B18' : '#F3EDE4']} />
      <SceneLights theme={theme} shadows={settings.shadows} />
      <OrbitControls enablePan={false} minDistance={4} maxDistance={12} />
      {library && <LabStage library={library} settings={settings} theme={theme} onStats={onStats} />}
      {settings.ao && (
        <EffectComposer multisampling={4} enableNormalPass={false}>
          <N8AO aoRadius={0.35} intensity={2.6} distanceFalloff={0.6} color="#4a3226" />
        </EffectComposer>
      )}
    </Canvas>
  )
}

function LabStage({
  library,
  settings,
  theme,
  onStats,
}: {
  library: ShapeLibrary
  settings: LabSettings
  theme: Theme
  onStats: (stats: LabStats) => void
}) {
  const uniforms = useMemo(createClayUniforms, [])
  const gl = useThree((s) => s.gl)
  const stats = useRef({ frames: 0, time: 0, last: performance.now() })
  const auto = useRef({ from: 0, to: 1, t: 0 })
  const count = Math.min(settings.count, library.count)

  useEffect(() => {
    uniforms.uFall.value = 1
  }, [uniforms])

  // El postprocesado hace varias pasadas por fotograma; se acumulan y se reinician a mano.
  const frameInfo = useRef({ calls: 0, triangles: 0, points: 0 })
  useEffect(() => {
    gl.info.autoReset = false
    return () => {
      gl.info.autoReset = true
    }
  }, [gl])

  const targetGeometry = useMemo(() => {
    const g = new BufferGeometry()
    const idx = shapeIndex(settings.to)
    g.setAttribute('position', new BufferAttribute(library.positions[idx]!.slice(0, count * 3), 3))
    return g
  }, [library, settings.to, count])

  useEffect(() => () => targetGeometry.dispose(), [targetGeometry])

  useFrame((_, delta) => {
    const u = uniforms
    u.uTime.value += delta
    u.uBeadSize.value = settings.beadSize
    u.uSpringFreq.value = settings.springFreq
    u.uSpringDamp.value = settings.springDamp
    u.uScatter.value = settings.scatter

    if (settings.autoplay) {
      const a = auto.current
      a.t += delta / 2.2
      if (a.t >= 1.35) {
        a.from = a.to
        a.to = (a.to % (SHAPE_NAMES.length - 1)) + 1
        a.t = 0
      }
      u.uFrom.value = a.from
      u.uTo.value = a.to
      u.uT.value = MathUtils.clamp(a.t, 0, 1)
    } else {
      u.uFrom.value = shapeIndex(settings.from)
      u.uTo.value = shapeIndex(settings.to)
      u.uT.value = settings.t
    }

    const r = gl.info.render
    frameInfo.current = { calls: r.calls, triangles: r.triangles, points: r.points }
    gl.info.reset()

    const s = stats.current
    s.frames += 1
    s.time += delta
    const now = performance.now()
    if (now - s.last > 500) {
      onStats({
        fps: Math.round(s.frames / s.time),
        frameMs: Math.round((s.time / s.frames) * 1000 * 10) / 10,
        ...frameInfo.current,
        instances: count,
      })
      s.frames = 0
      s.time = 0
      s.last = now
    }
  })

  return (
    <group>
      {settings.renderer === 'points' ? (
        <ClayPoints
          library={library}
          uniforms={uniforms}
          count={count}
          theme={theme}
          sphereDepth={settings.sphereDepth}
        />
      ) : (
        <ClayParticles
          library={library}
          uniforms={uniforms}
          count={count}
          theme={theme}
          lowPoly={settings.lowPoly}
          wireframe={settings.wireframe}
          castShadow={settings.shadows}
        />
      )}
      {settings.showTargets && (
        <points geometry={targetGeometry}>
          <pointsMaterial size={0.03} color="#2B2622" sizeAttenuation depthWrite={false} />
        </points>
      )}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.95, 0]} receiveShadow>
        <planeGeometry args={[14, 14]} />
        <shadowMaterial transparent opacity={0.14} />
      </mesh>
    </group>
  )
}
