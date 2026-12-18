import { useCallback, useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";

import { Suspense } from "react";

import { Canvas, useThree } from "@react-three/fiber";
import { useProgress } from "@react-three/drei";
import { useReducedMotion } from "motion/react";

import Scene from "./Scene";
import ScrambleOnHover from "../../components/animations/ScrambleOnHover";

import type { PointerPosition } from "./types";

import "./styles/webgl.css";

function WebGLFallback() {
  return (
    <div className="webgl-fallback">
      <div className="fallback-orb" />
      <p className="webgl-fallback-name">
        OSWALDO
        <br />
        DA CONCEICAO
      </p>
    </div>
  );
}

/**
 * Dalam frameloop "demand"/"never", perubahan prop (mis. stage kembali
 * terlihat) tidak otomatis menggambar frame baru. Komponen ini meminta satu
 * frame saat kondisinya berubah.
 */
function InvalidateOnChange({ trigger }: { trigger: string }) {
  const invalidate = useThree((state) => state.invalidate);

  useEffect(() => {
    invalidate();
  }, [trigger, invalidate]);

  return null;
}

function WebGLStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const rectRef = useRef<DOMRect | null>(null);

  const pointerRef = useRef<PointerPosition>({
    x: 0,
    y: 0,
  });

  const [isVisible, setIsVisible] = useState(true);

  const shouldReduceMotion = Boolean(useReducedMotion());
  const { active: isLoading, progress } = useProgress();

  /**
   * GlassWords mengukur tepi kiri/bawah teks 3D dan mengirimkannya ke sini
   * supaya label DOM menempel tepat di kiri-bawah teks, bukan menebak
   * persentase tetap.
   */
  const handleNameLayout = useCallback((left: number, bottom: number) => {
    const stage = stageRef.current;
    if (!stage) return;

    stage.style.setProperty("--hero-name-left", `${left.toFixed(2)}%`);
    stage.style.setProperty("--hero-name-bottom", `${bottom.toFixed(2)}%`);
  }, []);

  // Hentikan render WebGL saat hero keluar dari viewport.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry?.isIntersecting ?? true),
      { threshold: 0 },
    );

    observer.observe(stage);

    return () => observer.disconnect();
  }, []);

  // Rect stage hanya diukur ulang saat layout bisa berubah.
  useEffect(() => {
    const resetRect = () => {
      rectRef.current = null;
    };

    window.addEventListener("resize", resetRect);
    window.addEventListener("scroll", resetRect, { passive: true });

    return () => {
      window.removeEventListener("resize", resetRect);
      window.removeEventListener("scroll", resetRect);
    };
  }, []);

  function handlePointerEnter(event: ReactPointerEvent<HTMLDivElement>) {
    rectRef.current = event.currentTarget.getBoundingClientRect();
  }

  function handlePointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch") return;

    const rect =
      rectRef.current ?? event.currentTarget.getBoundingClientRect();

    rectRef.current = rect;

    pointerRef.current.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;

    pointerRef.current.y = 1 - ((event.clientY - rect.top) / rect.height) * 2;
  }

  function handlePointerLeave() {
    rectRef.current = null;
    pointerRef.current.x = 0;
    pointerRef.current.y = 0;
  }

  const frameloop: "always" | "demand" | "never" = !isVisible
    ? "never"
    : shouldReduceMotion
      ? "demand"
      : "always";

  return (
    <div
      ref={stageRef}
      className="hero-stage"
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {isLoading && (
        <span className="hero-stage-status" aria-hidden="true">
          3D · {Math.round(progress)}%
        </span>
      )}

      {/* BACK LAYER: WEBGL */}
      <div className="hero-canvas" aria-hidden="true">
        <Canvas
          dpr={[1, 1.5]}
          frameloop={frameloop}
          camera={{
            position: [0, 0, 12],
            fov: 50,
            near: 0.1,
            far: 100,
          }}
          gl={{
            antialias: true,
            alpha: false,
          }}
          fallback={<WebGLFallback />}
        >
          <InvalidateOnChange
            trigger={`${isVisible}-${shouldReduceMotion}-${isLoading}`}
          />

          <Suspense fallback={null}>
            <Scene
              pointerRef={pointerRef}
              reduceMotion={shouldReduceMotion}
              onNameLayout={handleNameLayout}
            />
          </Suspense>
        </Canvas>
      </div>

      {/* FRONT LAYER: DOM */}
      <div className="hero-greeting-layer">
        <ScrambleOnHover
          text="hello, i'm"
          duration={850}
          className="hero-role-scramble"
        />
      </div>

      <div className="hero-role-layer">
        <ScrambleOnHover
          text="a software developer"
          duration={850}
          className="hero-role-scramble"
        />
      </div>
    </div>
  );
}

export default WebGLStage;
