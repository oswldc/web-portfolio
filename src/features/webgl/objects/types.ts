import type { MutableRefObject } from "react";

export interface PointerPosition {
  x: number;
  y: number;
}

export type PointerRef = MutableRefObject<PointerPosition>;

/* ------------------------------------------------------------------ */
/* Konstanta                                                          */
/* ------------------------------------------------------------------ */

export const CAMERA_Z = 12; // jarak kamera ke teks (sama dengan posisi kamera di WebGLStage)
export const BACK_Z = -4; // posisi bidang latar di belakang teks
export const STICKER_COUNT = 16;

/* ------------------------------------------------------------------ */
/* Aset stiker                                                        */
/* ------------------------------------------------------------------ */

/*
 * Taruh gambar stiker di public/images/stickers/ dengan nama file:
 *   sticker-1.png, sticker-2.png, ..., sticker-5.png
 * (Diusulkan 5 variasi; daftar di bawah akan diulang untuk 16 stiker.)
 */
export const STICKER_IMAGES = [
  "/images/stickers/sticker-1.png",
  "/images/stickers/sticker-2.png",
  "/images/stickers/sticker-3.png",
  "/images/stickers/sticker-4.png",
  "/images/stickers/sticker-5.png",
] as const;

export type Sticker = {
  image: string;
  u: number; // posisi horizontal, -0.5..0.5 dari lebar layar
  v: number; // posisi vertikal, -0.5..0.5 dari tinggi layar (jatuh ke bawah)
  z: number;
  speed: number; // tinggi layar per detik
  spin: number; // putaran rad/detik
  size: number;
};
