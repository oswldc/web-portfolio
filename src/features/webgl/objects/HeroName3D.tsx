import type { PointerRef } from "../types";

import { Backdrop } from "./Backdrop";
import { GlassWords } from "./GlassWords";
import { PointerLight } from "./PointerLight";
import { Stickers } from "./Stickers";

const FONT_URL = "/fonts/hero-name.typeface.json";

interface HeroName3DProps {
  pointerRef: PointerRef;
  reduceMotion: boolean;
}

/**
 * Komponen utama hero: 3D nama kaca di atas latar biru, dengan stiker
 * gambar yang jatuh dan cahaya yang mengikuti pointer.
 */
export default function HeroName3D({
  pointerRef,
  reduceMotion,
}: HeroName3DProps) {
  return (
    <group>
      <Backdrop pointerRef={pointerRef} reduceMotion={reduceMotion} />
      <Stickers pointerRef={pointerRef} reduceMotion={reduceMotion} />
      <PointerLight pointerRef={pointerRef} reduceMotion={reduceMotion} />
      <GlassWords
        text={"OSWALDO\nDA CONCEICAO"}
        font={FONT_URL}
        pointerRef={pointerRef}
        reduceMotion={reduceMotion}
      />
    </group>
  );
}
