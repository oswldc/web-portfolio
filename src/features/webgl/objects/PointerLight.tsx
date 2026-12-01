import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

import type { PointerRef } from "../types";

/**
 * Titik cahaya kecil yang mengikuti pointer, menghasilkan highlight di
 * permukaan bevel teks kaca.
 */
export function PointerLight({
  pointerRef,
  reduceMotion,
}: {
  pointerRef: PointerRef;
  reduceMotion: boolean;
}) {
  const light = useRef<THREE.PointLight>(null!);
  useFrame((_, delta) => {
    const l = light.current;
    if (!l || reduceMotion) return;
    const pointer = pointerRef.current;
    l.position.x = THREE.MathUtils.damp(l.position.x, pointer.x * 7, 5, delta);
    l.position.y = THREE.MathUtils.damp(l.position.y, pointer.y * 4 + 1, 5, delta);
  });
  return <pointLight ref={light} position={[0, 1, 6]} intensity={120} />;
}
