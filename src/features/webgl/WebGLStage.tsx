import { useRef } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";

import { Suspense } from "react";

import { Canvas } from "@react-three/fiber";
import { useReducedMotion } from "motion/react";

import Scene from "./Scene";
import ScrambleOnHover from "../../components/animations/ScrambleOnHover";

import type { PointerPosition } from "./types";

import "./styles/webgl.css";

function WebGLFallback() {
  return (
    <div className="webgl-fallback">
      <div className="fallback-orb" />
    </div>
  );
}

function WebGLStage() {
  const pointerRef = useRef<PointerPosition>({
    x: 0,
    y: 0,
  });

  const shouldReduceMotion = Boolean(useReducedMotion());

  function handlePointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch") return;

    const rect = event.currentTarget.getBoundingClientRect();

    pointerRef.current.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;

    pointerRef.current.y = 1 - ((event.clientY - rect.top) / rect.height) * 2;
  }

  function handlePointerLeave() {
    pointerRef.current.x = 0;
    pointerRef.current.y = 0;
  }

  return (
    <div
      className="hero-stage"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {/* BACK LAYER: WEBGL */}
      <div className="hero-canvas" aria-hidden="true">
        <Canvas
          dpr={[1, 1.5]}
          camera={{
            position: [0, 0, 12],
            fov: 50,
            near: 0.1,
            far: 100,
          }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
          fallback={<WebGLFallback />}
        >
          <Suspense fallback={null}>
            <Scene pointerRef={pointerRef} reduceMotion={shouldReduceMotion} />
          </Suspense>
        </Canvas>
      </div>

      {/* FRONT LAYER: DOM */}
      <div className="hero-role-layer">
        <ScrambleOnHover
          text="i'm a software developer"
          duration={850}
          className="hero-role-scramble"
        />
      </div>
    </div>
  );
}

export default WebGLStage;
