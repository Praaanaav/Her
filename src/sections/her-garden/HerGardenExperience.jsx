import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import World from './source/World';
import HerGardenOverlay from './HerGardenOverlay';
import './HerGardenExperience.css';

// Adapted from https://github.com/Argupta99/creative-code-reels/tree/main/her-garden.
export default function HerGardenExperience() {
  const quality = 'low';

  return (
    <div className="her-garden" aria-label="Interactive flower garden">
      <Canvas
        className="her-garden__canvas"
        dpr={1}
        gl={{
          antialias: false,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.05,
        }}
        camera={{ fov: 55, near: 0.05, far: 2000, position: [26, 46, 118] }}
        fallback={<p className="her-garden__webgl-error">This garden needs a WebGL-enabled browser.</p>}
      >
        <Suspense fallback={null}>
          <World quality={quality} />
        </Suspense>
      </Canvas>
      <HerGardenOverlay />
    </div>
  );
}
