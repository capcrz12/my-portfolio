import { useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import { Color, InstancedBufferAttribute, InstancedMesh, SphereGeometry } from 'three'
import { beadColorFor, beadHex, hash01, type Theme } from '../lib/palette'
import { createClayDepthMaterial, createClayMaterial, type ClayUniforms } from './clayMaterial'
import type { ShapeLibrary } from './shapes/loadShapes'

interface ClayParticlesProps {
  library: ShapeLibrary
  uniforms: ClayUniforms
  count: number
  theme: Theme
  lowPoly?: boolean
  wireframe?: boolean
  castShadow?: boolean
}

export function ClayParticles({
  library,
  uniforms,
  count,
  theme,
  lowPoly = false,
  wireframe = false,
  castShadow = true,
}: ClayParticlesProps) {
  const mesh = useRef<InstancedMesh>(null)
  const capacity = library.count

  const geometry = useMemo(() => {
    const g = lowPoly ? new SphereGeometry(1, 8, 6) : new SphereGeometry(1, 12, 10)
    g.setAttribute('aSeed', new InstancedBufferAttribute(beadSeeds(capacity), 1))
    g.setAttribute('aScale', new InstancedBufferAttribute(beadScales(capacity), 1))
    return g
  }, [lowPoly, capacity])

  const material = useMemo(() => createClayMaterial(uniforms), [uniforms])
  const depthMaterial = useMemo(() => createClayDepthMaterial(uniforms), [uniforms])

  useEffect(() => {
    bindLibrary(uniforms, library)
  }, [library, uniforms])

  useEffect(() => {
    material.wireframe = wireframe
  }, [material, wireframe])

  useLayoutEffect(() => {
    const m = mesh.current
    if (!m) return
    const colors = beadColors(theme, capacity)
    const c = new Color()
    for (let i = 0; i < capacity; i++) {
      c.setRGB(colors[i * 3]!, colors[i * 3 + 1]!, colors[i * 3 + 2]!)
      m.setColorAt(i, c)
    }
    if (m.instanceColor) m.instanceColor.needsUpdate = true
    material.needsUpdate = true
  }, [theme, geometry, material, capacity])

  useEffect(
    () => () => {
      geometry.dispose()
    },
    [geometry],
  )
  useEffect(
    () => () => {
      material.dispose()
      depthMaterial.dispose()
    },
    [material, depthMaterial],
  )

  return (
    <instancedMesh
      key={capacity}
      ref={mesh}
      args={[geometry, material, capacity]}
      count={Math.min(count, capacity)}
      frustumCulled={false}
      castShadow={castShadow}
      receiveShadow
      customDepthMaterial={depthMaterial}
    />
  )
}

export function bindLibrary(uniforms: ClayUniforms, library: ShapeLibrary): void {
  uniforms.uShapes.value = library.texture
  uniforms.uTexWidth.value = library.texWidth
  uniforms.uRows.value = library.rowsPerShape
}

export function beadSeeds(n: number): Float32Array {
  const out = new Float32Array(n)
  for (let i = 0; i < n; i++) out[i] = hash01(i)
  return out
}

export function beadScales(n: number): Float32Array {
  const out = new Float32Array(n)
  for (let i = 0; i < n; i++) out[i] = 0.8 + hash01(i + 9187) * 0.4
  return out
}

/** Colores lineales (RGB) por bolita según el tema. */
export function beadColors(theme: Theme, n: number): Float32Array {
  const hex = beadHex[theme]
  const out = new Float32Array(n * 3)
  const c = new Color()
  for (let i = 0; i < n; i++) {
    c.set(hex[beadColorFor(hash01(i + 31))])
    out[i * 3] = c.r
    out[i * 3 + 1] = c.g
    out[i * 3 + 2] = c.b
  }
  return out
}
