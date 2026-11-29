import type { ReactNode } from "react";

import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";

interface SmoothScrollProviderProps {
  children: ReactNode;
}

function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  return (
    <>
      <ReactLenis
        root
        options={{
          lerp: 0.1,
          smoothWheel: true,
          syncTouch: false,
          anchors: true,
        }}
      />

      {children}
    </>
  );
}

export default SmoothScrollProvider;
