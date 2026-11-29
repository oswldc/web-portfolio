import { useRef } from "react";
import { Center, Text3D } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

import type { PointerRef } from "../types";

interface HeroName3DProps {
  pointerRef: PointerRef;
  reduceMotion: boolean;
}

const FONT_URL = "/fonts/hero-name.typeface.json";

function HeroName3D({ pointerRef, reduceMotion }: HeroName3DProps) {
  const groupRef = useRef<THREE.Group>(null!);

  const { viewport } = useThree();

  // Keep the name inside the viewport on smaller screens.
  const scale = Math.min(1.0, viewport.width / 7.5);

  useFrame((state, delta) => {
    if (reduceMotion || !groupRef.current) return;

    const group = groupRef.current;
    const pointer = pointerRef.current;

    // Pointer-based rotation.
    const targetRotationX = -pointer.y * 0.09;

    const targetRotationY =
      pointer.x * 0.14 + Math.sin(state.clock.elapsedTime * 0.25) * 0.025;

    group.rotation.x = THREE.MathUtils.damp(
      group.rotation.x,
      targetRotationX,
      4,
      delta,
    );

    group.rotation.y = THREE.MathUtils.damp(
      group.rotation.y,
      targetRotationY,
      4,
      delta,
    );

    // Subtle floating movement (hanya sumbu Y; posisi X tetap dari offset).
    const targetY = Math.sin(state.clock.elapsedTime * 0.6) * 0.035;

    group.position.y = THREE.MathUtils.damp(
      group.position.y,
      targetY,
      3,
      delta,
    );
  });

  return (
    <group scale={scale}>
      <group ref={groupRef} position={[-0.05, 0, 0]}>
        <Center>
          <Text3D
            font={FONT_URL}
            size={1.5}
            height={0.14}
            curveSegments={12}
            bevelEnabled
            bevelThickness={0.025}
            bevelSize={0.012}
            bevelSegments={4}
            letterSpacing={-0.025}
            lineHeight={0.88}
            smooth={0.1}
          >
            {"OSWALDO\nDA CONCEICAO"}

            <meshPhysicalMaterial
              color="#b9caff"
              metalness={0.42}
              roughness={0.17}
              transmission={0.2}
              thickness={0.8}
              ior={1.35}
              clearcoat={1}
              clearcoatRoughness={0.08}
              envMapIntensity={1.4}
            />
          </Text3D>
        </Center>
      </group>
    </group>
  );
}

export default HeroName3D;
