import type { ReactNode } from "react";

import { ReactLenis } from "lenis/react";
import { useReducedMotion } from "motion/react";
import "lenis/dist/lenis.css";

interface SmoothScrollProviderProps {
  children: ReactNode;
}

function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const shouldReduceMotion = Boolean(useReducedMotion());

  return (
    <>
      <ReactLenis
        root
        options={{
          lerp: shouldReduceMotion ? 1 : 0.1,
          smoothWheel: !shouldReduceMotion,
          syncTouch: false,
          anchors: true,
        }}
      />

      {children}
    </>
  );
}

export default SmoothScrollProvider;
