import { useFrame } from '@react-three/fiber'
import { Terrain, Grass, Sky, Clouds, SUN, FOG } from './world/Landscape'
import { Pollen, DriftingPetals, LightRays } from './world/Atmosphere'
import PhotoFlowers from './garden/PhotoFlowers'
import Butterflies from './creatures/Butterflies'
import Rabbits from './creatures/Rabbits'
import CameraDirector from './camera/CameraDirector'
import { windUniforms } from './shaders/wind'
import { live } from './store'

const QUALITY = {
  low: { grass: 8000, butterflies: 3 },
}

function Clock() {
  useFrame((_, dt) => {
    live.time += Math.min(dt, 0.05)
    windUniforms.uTime.value = live.time
  }, -10)
  return null
}

function Sun() {
  return <directionalLight position={[SUN.x * 40, SUN.y * 40, SUN.z * 40]} intensity={2.3} color="#ffb877" />
}

export default function World({ quality = 'high' }) {
  const q = QUALITY[quality] || QUALITY.low
  return (
    <>
      <Clock />
      <fog attach="fog" args={[FOG.color, FOG.near, FOG.far]} />
      <hemisphereLight args={['#ffd9b4', '#4f6a2a', 1.05]} />
      <Sun />
      <Sky />
      <Clouds />
      <Terrain />
      <Grass count={q.grass} />
      <PhotoFlowers quality={quality} />
      <Rabbits count={2} />
      {!location.search.includes('nob') && <Butterflies count={q.butterflies} />}
      <Pollen count={200} />
      <DriftingPetals count={24} />
      <LightRays />
      <CameraDirector />
    </>
  )
}
