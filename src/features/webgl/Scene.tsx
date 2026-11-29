import { Suspense } from "react";
import { Environment } from "@react-three/drei";

import HeroName3D from "./objects/HeroName3D";
import type { PointerRef } from "./types";

interface SceneProps {
  pointerRef: PointerRef;
  reduceMotion: boolean;
}

function Scene({ pointerRef, reduceMotion }: SceneProps) {
  return (
    <>
      <ambientLight intensity={0.7} />

      <directionalLight position={[3, 5, 5]} intensity={2.5} />

      <pointLight
        position={[-3, 1, 3]}
        intensity={12}
        distance={12}
        color="#8ba8ff"
      />

      <pointLight
        position={[3, -2, 2]}
        intensity={8}
        distance={10}
        color="#ff7043"
      />

      <Suspense fallback={null}>
        <Environment preset="studio" environmentIntensity={1} />
      </Suspense>

      <HeroName3D pointerRef={pointerRef} reduceMotion={reduceMotion} />
    </>
  );
}

export default Scene;
