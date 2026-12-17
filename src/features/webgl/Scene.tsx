import HeroName3D from "./objects/HeroName3D";
import type { PointerRef } from "./types";

interface SceneProps {
  pointerRef: PointerRef;
  reduceMotion: boolean;
  onNameLayout?: (left: number, bottom: number) => void;
}

/**
 * Scene hero tanpa pencahayaan dan tanpa environment: teks dirender dengan
 * material putih polos (meshBasicMaterial), jadi tidak ada efek cahaya sama
 * sekali. Backdrop dan stiker juga memakai material basic yang tidak butuh
 * cahaya.
 */
function Scene({ pointerRef, reduceMotion, onNameLayout }: SceneProps) {
  return (
    <HeroName3D
      pointerRef={pointerRef}
      reduceMotion={reduceMotion}
      onNameLayout={onNameLayout}
    />
  );
}

export default Scene;
