import { useRef } from "react";
import type { ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

interface ParallaxProps {
  children: ReactNode;
  className?: string;
  /** Positive drifts against the scroll, negative drifts with it. */
  speed?: number;
  scaleRange?: [number, number];
  rotateRange?: [number, number];
}

/**
 * Scroll-linked offset for a single element. Values stay on MotionValues,
 * so nothing re-renders while the page scrolls.
 */
function Parallax({
  children,
  className,
  speed = 0.25,
  scaleRange,
  rotateRange,
}: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const distance = speed * 90;

  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);
  const scale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    scaleRange ? [scaleRange[0], 1, scaleRange[1]] : [1, 1, 1],
  );
  const rotate = useTransform(scrollYProgress, [0, 1], rotateRange ?? [0, 0]);

  return (
    <motion.div
      ref={ref}
      className={className}
      style={shouldReduceMotion ? undefined : { y, scale, rotate }}
    >
      {children}
    </motion.div>
  );
}

export default Parallax;
