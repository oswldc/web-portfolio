import { useCallback, useRef } from "react";
import { Center, Text3D } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

import type { PointerRef } from "../types";

/**
 * Teks kaca 3D (refraksi + dispersi warna) untuk hero section.
 * Tetap pakai font typeface JSON yang sudah ada.
 */
export function GlassWords({
  text,
  font,
  pointerRef,
  reduceMotion,
}: {
  text: string;
  font: string;
  pointerRef: PointerRef;
  reduceMotion: boolean;
}) {
  const group = useRef<THREE.Group>(null!);
  const textWidth = useRef(10);

  // Lebar teks (satuan lokal) diukur oleh <Center>; dipakai untuk skala responsif.
  const onCentered = useCallback(({ width }: { width: number }) => {
    textWidth.current = width;
  }, []);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const { viewport } = state;
    const pointer = pointerRef.current;

    // Skala otomatis: teks selalu muat ±80% lebar layar, menghindari clipping
    // di tepi kanan/kiri.
    const fit = Math.min(1.3, (viewport.width * 0.8) / textWidth.current);
    g.scale.setScalar(THREE.MathUtils.damp(g.scale.x, fit, 5, delta));

    if (!reduceMotion) {
      // Miring mengikuti pointer + gerak "bernapas" yang halus.
      g.rotation.y = THREE.MathUtils.damp(g.rotation.y, pointer.x * 0.4, 4, delta);
      g.rotation.x = THREE.MathUtils.damp(g.rotation.x, -pointer.y * 0.22, 4, delta);
      g.position.y = Math.sin(state.clock.elapsedTime * 0.7) * 0.06;
    }
  });

  return (
    <group ref={group} scale={0.01}>
      <Center onCentered={onCentered}>
        <Text3D
          font={font}
          size={1.35}
          height={0.55}
          curveSegments={20}
          bevelEnabled
          bevelThickness={0.1}
          bevelSize={0.06}
          bevelSegments={12}
          letterSpacing={-0.02}
          lineHeight={0.9}
        >
          {text}
        <meshPhysicalMaterial
          color="#ffffff"
          metalness={0}
          roughness={0}
          transmission={0.95}
          thickness={1.4}
          transparent
          opacity={0.9}
          ior={1.45}
          clearcoat={1}
          clearcoatRoughness={0.02}
          envMapIntensity={2}
          attenuationColor="#b8a6ff"
          attenuationDistance={2.5}
        />
        </Text3D>
      </Center>
    </group>
  );
}
