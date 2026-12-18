import { useEffect, useRef } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

import { HERO_BLUE } from "../../styles/palette";

type SweepDirection = "up" | "down" | "left" | "right";

interface PixelDissolveProps {
  /** Size of one dissolve cell in CSS pixels. */
  cellSize?: number;
  /** Thickness of the ragged frontier, as a fraction of the sweep (0..1). */
  edge?: number;
  /** Direction the dissolve frontier travels. */
  direction?: SweepDirection;
}

function hexToRgb(hex: string): [number, number, number] {
  const value = hex.replace("#", "");
  return [
    Number.parseInt(value.slice(0, 2), 16),
    Number.parseInt(value.slice(2, 4), 16),
    Number.parseInt(value.slice(4, 6), 16),
  ];
}

const FROM = hexToRgb(HERO_BLUE);

/** Deterministic 0..1 noise per cell, so the edge stays stable across resizes. */
function cellNoise(x: number, y: number): number {
  let h = Math.imul(x, 374761393) + Math.imul(y, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

/** Normalized position of a cell along the sweep axis (0 dissolves first). */
function sweepBase(
  x: number,
  y: number,
  columns: number,
  rows: number,
  direction: SweepDirection,
): number {
  if (direction === "up") return rows === 1 ? 0 : 1 - y / (rows - 1);
  if (direction === "down") return rows === 1 ? 0 : y / (rows - 1);
  if (direction === "left") return columns === 1 ? 0 : 1 - x / (columns - 1);
  return columns === 1 ? 0 : x / (columns - 1);
}

/**
 * Pinned pixel-dissolve between the hero field and the first paper section.
 * One low-resolution canvas is stretched with `image-rendering: pixelated`,
 * so the whole transition costs a single putImageData per scroll frame.
 *
 * Each cell gets a dissolve threshold: its position along the sweep axis plus
 * deterministic noise, so the frontier is ragged instead of a flat line. The
 * scroll progress is scrubbed directly into those thresholds.
 */
function PixelDissolve({
  cellSize = 14,
  edge = 0.14,
  direction = "up",
}: PixelDissolveProps) {
  const pinRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawRef = useRef<(progress: number) => void>(() => {});

  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: pinRef,
    offset: ["start end", "end end"],
  });

  const captionOpacity = useTransform(
    scrollYProgress,
    [0.55, 0.8, 0.95, 1],
    [0, 1, 1, 0],
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    let columns = 1;
    let rows = 1;
    let image: ImageData | null = null;
    let thresholds: Float32Array | null = null;

    const draw = (progress: number) => {
      if (!image || !thresholds) return;

      const data = image.data;

      for (let index = 0; index < thresholds.length; index += 1) {
        const offset = index * 4;

        if (progress > thresholds[index]) {
          // Revealed cells go transparent so the content underneath (marquee,
          // About) shows through instead of a flat paper screen.
          data[offset + 3] = 0;
        } else {
          data[offset] = FROM[0];
          data[offset + 1] = FROM[1];
          data[offset + 2] = FROM[2];
          data[offset + 3] = 255;
        }
      }

      context.putImageData(image, 0, 0);
    };

    drawRef.current = draw;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();

      columns = Math.max(1, Math.ceil(rect.width / cellSize));
      rows = Math.max(1, Math.ceil(rect.height / cellSize));

      canvas.width = columns;
      canvas.height = rows;

      image = context.createImageData(columns, rows);

      const edgeFraction = Math.min(1, Math.max(0, edge));
      thresholds = new Float32Array(columns * rows);

      for (let y = 0; y < rows; y += 1) {
        for (let x = 0; x < columns; x += 1) {
          const base = sweepBase(x, y, columns, rows, direction);
          const value =
            base * (1 - edgeFraction) + cellNoise(x, y) * edgeFraction;

          // Keep thresholds strictly inside (0, 1) so progress 0 covers
          // everything and progress 1 reveals everything.
          thresholds[y * columns + x] = Math.min(
            0.9999,
            Math.max(0.0001, value),
          );
        }
      }

      draw(scrollYProgress.get());
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();

    return () => {
      observer.disconnect();
      drawRef.current = () => {};
    };
  }, [cellSize, direction, edge, scrollYProgress]);

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    drawRef.current(value);
  });

  if (shouldReduceMotion) return null;

  return (
    <div className="dissolve-pin" ref={pinRef}>
      <div className="dissolve-stage">
        <canvas ref={canvasRef} className="dissolve-canvas" aria-hidden="true" />

        <motion.div
          className="dissolve-caption"
          style={{ opacity: captionOpacity }}
          aria-hidden="true"
        >
          <span>01</span>
          <span>ABOUT</span>
          <span>↓</span>
        </motion.div>
      </div>
    </div>
  );
}

export default PixelDissolve;
