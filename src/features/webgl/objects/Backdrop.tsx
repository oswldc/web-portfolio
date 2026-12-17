import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

import type { PointerRef } from "../types";
import { CAMERA_Z, BACK_Z } from "./types";

/**
 * Latar belakang di belakang teks kaca.
 *
 * Plane ini sengaja OPAQUE dan TIDAK terkena cahaya (meshBasicMaterial):
 *
 * 1. Kaca (meshPhysicalMaterial dengan transmission) hanya membiaskan objek
 *    opaque. Objek `transparent` tidak masuk ke buffer transmisi, jadi plane
 *    transparan tidak pernah terlihat oleh kaca. Kalau di belakang kaca tidak
 *    ada objek opaque dan canvasnya transparan, three.js mengisi buffer itu
 *    dengan putih setengah-transparan, sehingga huruf tampak putih keruh.
 * 2. meshBasicMaterial + toneMapped={false} menggambar warna persis seperti
 *    yang ditulis. meshStandardMaterial dihitung dengan cahaya/environment,
 *    jadi warna yang sampai ke layar berbeda dari hex-nya; kalau transparan,
 *    ia juga dicampur dengan CSS di belakang canvas.
 *
 * `color` harus sama persis dengan background hero di CSS. Canvas sebaiknya
 * memenuhi seluruh hero, supaya tepi canvas tidak terlihat.
 */
export function Backdrop({
  pointerRef,
  reduceMotion,
  color,
}: {
  pointerRef: PointerRef;
  reduceMotion: boolean;
  color: string;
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
        <meshBasicMaterial color={color} toneMapped={false} />
      </mesh>
    </group>
  );
}
