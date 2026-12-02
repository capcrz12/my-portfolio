import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo } from 'react'
import { BufferAttribute, BufferGeometry, Color, ShaderMaterial, Vector2, Vector3 } from 'three'
import type { Theme } from '../lib/palette'
import { beadColors, beadScales, beadSeeds, bindLibrary } from './ClayParticles'
import { withClayMorph, type ClayUniforms } from './clayMaterial'
import fragmentShader from './shaders/clayPoints.frag.glsl?raw'
import vertexSource from './shaders/clayPoints.vert.glsl?raw'
import type { ShapeLibrary } from './shapes/loadShapes'

const vertexShader = withClayMorph(vertexSource)

interface ClayPointsProps {
  library: ShapeLibrary
  uniforms: ClayUniforms
  count: number
  theme: Theme
  /** Escribe la profundidad de la esfera (intersecciones y AO correctos, pero sin early-z). */
  sphereDepth?: boolean
}

/** Misma dirección que la luz principal de SceneLights. */
const LIGHT_DIR = new Vector3(-3, 6, 4).normalize()
const UP = new Vector3(0, 1, 0)

const LIGHTING: Record<Theme, { sky: string; ground: string; ambient: number; light: string; direct: number }> = {
  light: { sky: '#fff6ee', ground: '#c9b8a8', ambient: 0.62, light: '#fff2e6', direct: 0.78 },
  dark: { sky: '#f5d9c4', ground: '#3a2b24', ambient: 0.42, light: '#ffd9b8', direct: 0.7 },
}

export function ClayPoints({ library, uniforms, count, theme, sphereDepth = true }: ClayPointsProps) {
  const capacity = library.count

  const geometry = useMemo(() => {
    const g = new BufferGeometry()
    g.setAttribute('position', new BufferAttribute(new Float32Array(capacity * 3), 3))
    g.setAttribute('aSeed', new BufferAttribute(beadSeeds(capacity), 1))
    g.setAttribute('aScale', new BufferAttribute(beadScales(capacity), 1))
    g.setAttribute('color', new BufferAttribute(new Float32Array(capacity * 3), 3))
    return g
  }, [capacity])

  const local = useMemo(
    () => ({
      uViewportHeight: { value: 1 },
      uLightDir: { value: new Vector3() },
      uUpDir: { value: new Vector3() },
      uSky: { value: new Color() },
      uGround: { value: new Color() },
      uLightColor: { value: new Color() },
    }),
    [],
  )

  const material = useMemo(
    () =>
      new ShaderMaterial({
        uniforms: { ...uniforms, ...local },
        vertexShader,
        fragmentShader,
        vertexColors: true,
        defines: sphereDepth ? { SPHERE_DEPTH: '' } : {},
      }),
    [uniforms, local, sphereDepth],
  )

  useEffect(() => {
    bindLibrary(uniforms, library)
  }, [library, uniforms])

  useEffect(() => {
    const attr = geometry.getAttribute('color') as BufferAttribute
    attr.array.set(beadColors(theme, capacity))
    attr.needsUpdate = true
    const l = LIGHTING[theme]
    local.uSky.value.set(l.sky).multiplyScalar(l.ambient)
    local.uGround.value.set(l.ground).multiplyScalar(l.ambient)
    local.uLightColor.value.set(l.light).multiplyScalar(l.direct)
  }, [theme, geometry, capacity, local])

  useEffect(() => {
    geometry.setDrawRange(0, Math.min(count, capacity))
  }, [geometry, count, capacity])

  const buffer = useMemo(() => new Vector2(), [])
  useFrame(({ camera, gl }) => {
    local.uViewportHeight.value = gl.getDrawingBufferSize(buffer).y
    local.uLightDir.value.copy(LIGHT_DIR).transformDirection(camera.matrixWorldInverse)
    local.uUpDir.value.copy(UP).transformDirection(camera.matrixWorldInverse)
  })

  useEffect(() => () => geometry.dispose(), [geometry])
  useEffect(() => () => material.dispose(), [material])

  return <points geometry={geometry} material={material} frustumCulled={false} />
}
