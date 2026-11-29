import type { MutableRefObject } from "react";

export interface PointerPosition {
  x: number;
  y: number;
}

export type PointerRef = MutableRefObject<PointerPosition>;
