import { useMemo, useRef } from "react";
import { useFrame, useLoader } from "@react-three/fiber";
import * as THREE from "three";

import type { PointerRef } from "../types";
import type { Sticker } from "./types";
import {
  CAMERA_Z,
  STICKER_COUNT,
  STICKER_IMAGES,
} from "./types";
import { mulberry32 } from "./utils";

/**
 * Stiker yang jatuh pelan. Setiap stiker memuat gambar aset dari
 * public/images/stickers/ (lihat STICKER_IMAGES di ./types).
 *
 * Taruh gambar Anda di sana sebelum menjalankan produksi; jika gambar belum
 * tersedia, stiker tetap muncul dengan warna fallback.
 */
export function Stickers({
  pointerRef,
  reduceMotion,
}: {
  pointerRef: PointerRef;
  reduceMotion: boolean;
}) {
  const field = useRef<THREE.Group>(null!);
  const stickerMeshes = useRef<(THREE.Mesh | null)[]>([]);

  // Konfigurasi stiker deterministik (tidak pakai hook, murah dibuat).
  const rnd = mulberry32(2026);
  const stickers: Sticker[] = Array.from({ length: STICKER_COUNT }, (_, i) => ({
    image: STICKER_IMAGES[i % STICKER_IMAGES.length],
    u: rnd() - 0.5,
    v: rnd() * 1.24 - 0.62,
    z: -1.0 - rnd() * 2.6,
    speed: 0.015 + rnd() * 0.025,
    spin: (rnd() - 0.5) * 0.8,
    size: 0.6 + rnd() * 0.7,
  }));

  // Hooks di tingkat atas: muat tekstur untuk setiap gambar stiker unik.
  const [t1, t2, t3, t4, t5] = [
    useLoader(THREE.TextureLoader, STICKER_IMAGES[0]),
    useLoader(THREE.TextureLoader, STICKER_IMAGES[1]),
    useLoader(THREE.TextureLoader, STICKER_IMAGES[2]),
    useLoader(THREE.TextureLoader, STICKER_IMAGES[3]),
    useLoader(THREE.TextureLoader, STICKER_IMAGES[4]),
  ];

  const textureByUrl = useMemo<Record<string, THREE.Texture>>(
    () => ({
      [STICKER_IMAGES[0]]: t1,
      [STICKER_IMAGES[1]]: t2,
      [STICKER_IMAGES[2]]: t3,
      [STICKER_IMAGES[3]]: t4,
      [STICKER_IMAGES[4]]: t5,
    }),
    [t1, t2, t3, t4, t5]
  );

  useFrame((state, delta) => {
    const { viewport } = state;
    const pointer = pointerRef.current;

    const unit = Math.min(viewport.width, viewport.height);
    stickers.forEach((s, i) => {
      const m = stickerMeshes.current[i];
      if (!m) return;
      const f = (CAMERA_Z - s.z) / CAMERA_Z;

      if (!reduceMotion) {
        s.v -= s.speed * delta;
        if (s.v < -0.62) s.v = 0.62;
        m.rotation.z += s.spin * delta;
      }

      m.position.set(s.u * viewport.width * f, s.v * viewport.height * f, s.z);
      m.scale.setScalar(s.size * unit * 0.14 * f);
    });

    // Parallax ringan mengikuti pointer.
    const g = field.current;
    if (g && !reduceMotion) {
      g.position.x = THREE.MathUtils.damp(g.position.x, -pointer.x * 0.35, 3, delta);
      g.position.y = THREE.MathUtils.damp(g.position.y, -pointer.y * 0.2, 3, delta);
    }
  });

  return (
    <group ref={field}>
      {stickers.map((s, i) => {
        const texture = textureByUrl[s.image];
        return (
          <mesh
            key={i}
            ref={(el) => {
              stickerMeshes.current[i] = el;
            }}
            position={[0, 0, s.z]}
          >
            <planeGeometry args={[1, 1, 1, 1]} />
            <meshBasicMaterial
              map={texture}
              color="#ffffff"
              side={THREE.DoubleSide}
              transparent
              toneMapped={false}
            />
          </mesh>
        );
      })}
    </group>
  );
}
