import { Suspense } from "react";

import type { PointerRef } from "../types";

import { HERO_BLUE } from "../../../styles/palette";

import { Backdrop } from "./Backdrop";
import { GlassWords } from "./GlassWords";
import { Stickers } from "./Stickers";

const FONT_URL = "/fonts/hero-name.typeface.json";

interface HeroName3DProps {
  pointerRef: PointerRef;
  reduceMotion: boolean;
  onNameLayout?: (left: number, bottom: number) => void;
}

/**
 * Komponen utama hero: 3D nama kaca di atas latar biru, dengan stiker
 * gambar yang jatuh dan cahaya yang mengikuti pointer.
 */
export default function HeroName3D({
  pointerRef,
  reduceMotion,
  onNameLayout,
}: HeroName3DProps) {
  return (
    <group>
      <Backdrop
        color={HERO_BLUE}
        pointerRef={pointerRef}
        reduceMotion={reduceMotion}
      />

      {/* Boundary terpisah: nama muncul begitu font siap, tanpa menunggu
          tekstur stiker selesai dimuat. */}
      <Suspense fallback={null}>
        <GlassWords
          text={"OSWALDO\nDA CONCEICAO"}
          font={FONT_URL}
          reduceMotion={reduceMotion}
          onLayout={onNameLayout}
        />
      </Suspense>

      <Suspense fallback={null}>
        <Stickers pointerRef={pointerRef} reduceMotion={reduceMotion} />
      </Suspense>
    </group>
  );
}
