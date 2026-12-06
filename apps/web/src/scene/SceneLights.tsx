import { Environment, Lightformer } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import { Color, Vector3, type DirectionalLight, type HemisphereLight } from 'three'
import type { Theme } from '../lib/palette'
import { dayLight, type DayPart } from '../lib/timeOfDay'

/** Velocidad del cambio de luz cuando cambia la franja o el tema (más alto, más rápido). */
const LIGHT_DAMP = 1.5

export function SceneLights({
  theme,
  shadows,
  dayPart = 'afternoon',
}: {
  theme: Theme
  shadows: boolean
  /** Franja del día: matiza el color y la intensidad de las luces (ver lib/timeOfDay.ts). */
  dayPart?: DayPart
}) {
  const dark = theme === 'dark'
  const light = dayLight[theme][dayPart]
  const hemi = useRef<HemisphereLight>(null)
  const key = useRef<DirectionalLight>(null)
  const target = useRef({
    sky: new Color(),
    ground: new Color(),
    key: new Color(),
    position: new Vector3(),
  })

  // Las luces se acercan poco a poco a la franja actual, sin saltos al cambiar.
  useFrame((_, delta) => {
    const k = 1 - Math.exp(-LIGHT_DAMP * delta)
    const t = target.current
    const h = hemi.current
    if (h) {
      h.color.lerp(t.sky.set(light.sky), k)
      h.groundColor.lerp(t.ground.set(light.ground), k)
      h.intensity += (light.ambient - h.intensity) * k
    }
    const d = key.current
    if (d) {
      d.color.lerp(t.key.set(light.key), k)
      d.intensity += (light.keyIntensity - d.intensity) * k
      d.position.lerp(t.position.set(...light.keyPosition), k)
    }
  })

  return (
    <>
      <Environment resolution={128} frames={1}>
        <Lightformer
          form="rect"
          intensity={dark ? 1.2 : 2}
          position={[0, 5, -3]}
          scale={[10, 4, 1]}
        />
        <Lightformer
          form="rect"
          intensity={dark ? 0.6 : 1}
          position={[-5, 1, 2]}
          scale={[4, 6, 1]}
        />
        <Lightformer form="circle" intensity={dark ? 0.5 : 0.8} position={[5, 2, 3]} scale={3} />
      </Environment>
      <hemisphereLight ref={hemi} args={[light.sky, light.ground, light.ambient]} />
      <directionalLight
        ref={key}
        position={light.keyPosition}
        intensity={light.keyIntensity}
        color={light.key}
        castShadow={shadows}
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0004}
        shadow-camera-left={-6}
        shadow-camera-right={6}
        shadow-camera-top={6}
        shadow-camera-bottom={-6}
        shadow-camera-near={0.5}
        shadow-camera-far={20}
      />
    </>
  )
}
