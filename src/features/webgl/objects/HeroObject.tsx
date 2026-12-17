import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface HeroObjectProps {
  reduceMotion: boolean;
}

function HeroObject({ reduceMotion }: HeroObjectProps) {
  const groupRef = useRef<THREE.Group>(null!);

  useFrame((state, delta) => {
    const group = groupRef.current;

    if (!group || reduceMotion) return;

    // Read normalized pointer position
    const targetRotationX = -state.pointer.y * 0.35;
    const targetRotationY = state.pointer.x * 0.5;

    // Smooth pointer interaction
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

    // Floating movement
    group.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.06;
  });

  return (
    <group ref={groupRef} rotation={[0.2, 0.2, -0.15]}>
      {/* Main glass object */}
      <mesh>
        <torusKnotGeometry args={[0.82, 0.23, 180, 28, 2, 3]} />

        <meshPhysicalMaterial
          color="#dce7ff"
          metalness={0}
          roughness={0.08}
          transmission={0.86}
          thickness={1.2}
          ior={1.38}
          clearcoat={1}
          clearcoatRoughness={0.05}
        />
      </mesh>

      {/* Orange orbital ring */}
      <mesh rotation={[0.8, 0.1, 0.35]}>
        <torusGeometry args={[1.32, 0.014, 10, 128]} />

        <meshBasicMaterial color="#ff7043" toneMapped={false} />
      </mesh>

      {/* Floating blue object */}
      <mesh position={[1.2, 0.8, 0.2]}>
        <icosahedronGeometry args={[0.12, 1]} />

        <meshStandardMaterial
          color="#4c6ad8ff"
          roughness={0.3}
          metalness={0.5}
        />
      </mesh>

      {/* Small accent object */}
      <mesh position={[-1.15, -0.85, 0.1]}>
        <octahedronGeometry args={[0.09, 0]} />

        <meshStandardMaterial color="#ff7043" roughness={0.4} metalness={0.2} />
      </mesh>
    </group>
  );
}

export default HeroObject;
