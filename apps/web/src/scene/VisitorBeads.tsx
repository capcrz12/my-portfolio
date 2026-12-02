import { useFrame } from '@react-three/fiber'
import { useEffect, useLayoutEffect, useMemo, useRef, type RefObject } from 'react'
import {
  Color,
  InstancedMesh,
  MeshPhysicalMaterial,
  Object3D,
  SphereGeometry,
  Vector3,
} from 'three'
import { beadHex, type Theme } from '../lib/palette'
import { playPlop } from '../lib/audio'
import { useExperience } from '../store/experience'
import { GUESTBOOK_SLOTS } from './shapes/generated'

const LAUNCH_MS = 1100
const BEAD_SIZE = 0.068

interface VisitorBeadsProps {
  /** 0 = oculta, 1 = escultura visible. Lo actualiza la escena en cada frame. */
  presence: RefObject<number>
  theme: Theme
}

export function VisitorBeads({ presence, theme }: VisitorBeadsProps) {
  const mesh = useRef<InstancedMesh>(null)
  const visits = useExperience((s) => s.visits)
  const highlighted = useExperience((s) => s.highlightedVisit)
  const launched = useExperience((s) => s.launchedVisit)
  const launchStart = useRef(0)
  const dummy = useMemo(() => new Object3D(), [])
  const origin = useMemo(() => new Vector3(0, 3.2, 3.5), [])
  const target = useMemo(() => new Vector3(), [])

  const geometry = useMemo(() => new SphereGeometry(1, 16, 12), [])
  const material = useMemo(
    () =>
      new MeshPhysicalMaterial({
        roughness: 0.8,
        sheen: 0.8,
        sheenRoughness: 0.7,
        sheenColor: new Color('#fff4ea'),
      }),
    [],
  )
  const placed = visits.slice(0, GUESTBOOK_SLOTS.length)

  useLayoutEffect(() => {
    const m = mesh.current
    if (!m) return
    const c = new Color()
    placed.forEach((v, i) => m.setColorAt(i, c.set(beadHex[theme][v.color])))
    if (m.instanceColor) m.instanceColor.needsUpdate = true
    material.needsUpdate = true
  }, [placed, theme, material])

  useEffect(() => {
    if (!launched) return
    launchStart.current = performance.now()
    if (useExperience.getState().sound) window.setTimeout(playPlop, LAUNCH_MS * 0.85)
  }, [launched])

  useEffect(
    () => () => {
      geometry.dispose()
      material.dispose()
    },
    [geometry, material],
  )

  useFrame(() => {
    const m = mesh.current
    if (!m) return
    const p = presence.current ?? 0
    m.visible = p > 0.01
    if (!m.visible) return
    const now = performance.now()
    placed.forEach((v, i) => {
      const slot = GUESTBOOK_SLOTS[i]!
      target.set(slot[0], slot[1], slot[2])
      let scale = BEAD_SIZE * Math.min(1, Math.max(0, p * 1.6 - (i / placed.length) * 0.6))
      if (v.id === highlighted) scale *= 1.7
      if (v.id === launched) {
        const k = Math.min(1, (now - launchStart.current) / LAUNCH_MS)
        dummy.position.lerpVectors(origin, target, k)
        dummy.position.y += Math.sin(Math.PI * k) * 1.2
        scale *= 0.6 + 0.4 * k
      } else {
        dummy.position.copy(target)
      }
      dummy.scale.setScalar(scale)
      dummy.updateMatrix()
      m.setMatrixAt(i, dummy.matrix)
    })
    m.count = placed.length
    m.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh
      ref={mesh}
      args={[geometry, material, GUESTBOOK_SLOTS.length]}
      count={placed.length}
      castShadow
      frustumCulled={false}
    />
  )
}
