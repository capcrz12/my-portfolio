import { Environment, Lightformer } from '@react-three/drei'
import type { Theme } from '../lib/palette'

export function SceneLights({ theme, shadows }: { theme: Theme; shadows: boolean }) {
  const dark = theme === 'dark'
  return (
    <>
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={dark ? 1.2 : 2} position={[0, 5, -3]} scale={[10, 4, 1]} />
        <Lightformer form="rect" intensity={dark ? 0.6 : 1} position={[-5, 1, 2]} scale={[4, 6, 1]} />
        <Lightformer form="circle" intensity={dark ? 0.5 : 0.8} position={[5, 2, 3]} scale={3} />
      </Environment>
      <hemisphereLight args={[dark ? '#f5d9c4' : '#fff6ee', dark ? '#3a2b24' : '#c9b8a8', dark ? 0.5 : 0.8]} />
      <directionalLight
        position={[-3, 6, 4]}
        intensity={dark ? 1.6 : 1.9}
        color={dark ? '#ffd9b8' : '#fff2e6'}
        castShadow={shadows}
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0004}
        shadow-camera-left={-4}
        shadow-camera-right={4}
        shadow-camera-top={4}
        shadow-camera-bottom={-4}
        shadow-camera-near={0.5}
        shadow-camera-far={20}
      />
    </>
  )
}
