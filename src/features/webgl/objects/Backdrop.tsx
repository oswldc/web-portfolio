import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

import type { PointerRef } from "../types";
import { CAMERA_Z, BACK_Z } from "./types";

/**
 * Latar belakang di belakang teks kaca.
 * Digunakan transparan (opacity rendah) agar gradien CSS hero section
 * (di .webgl-stage) tetap terlihat di belakang kaca, sambil masih memberikan
 * warna biru yang bisa direfraksi oleh permukaan kaca.
 */
export function Backdrop({
  pointerRef,
  reduceMotion,
}: {
  pointerRef: PointerRef;
  reduceMotion: boolean;
}) {
  const field = useRef<THREE.Group>(null!);
  const plane = useRef<THREE.Mesh>(null!);

  useFrame((state, delta) => {
    const { viewport } = state;
    const pointer = pointerRef.current;

    // Bidang latar dibuat lebih besar dari layar supaya parallax tidak
    // memperlihatkan tepinya.
    const depthFactor = (CAMERA_Z - BACK_Z) / CAMERA_Z;
    const w = viewport.width * depthFactor * 1.3;
    const h = viewport.height * depthFactor * 1.3;
    plane.current?.scale.set(w, h, 1);

    // Parallax ringan mengikuti pointer.
    const g = field.current;
    if (g && !reduceMotion) {
      g.position.x = THREE.MathUtils.damp(
        g.position.x,
        -pointer.x * 0.35,
        3,
        delta,
      );
      g.position.y = THREE.MathUtils.damp(
        g.position.y,
        -pointer.y * 0.2,
        3,
        delta,
      );
    }
  });

  return (
    <group ref={field}>
      <mesh ref={plane} position={[0, 0, BACK_Z]}>
        <planeGeometry args={[1, 1]} />
        <meshStandardMaterial
          color="#4365e9"
          toneMapped={false}
          transparent
          opacity={0.15}
        />
      </mesh>
    </group>
  );
}
