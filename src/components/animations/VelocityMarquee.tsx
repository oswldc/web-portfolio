import type { ReactNode } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";

interface VelocityMarqueeProps {
  text: string;
  baseVelocity?: number;
  direction?: 1 | -1;
  className?: string;
  separator?: ReactNode;
}

const COPIES = 4;

function wrap(min: number, max: number, value: number) {
  const range = max - min;
  return ((((value - min) % range) + range) % range) + min;
}

/**
 * Endless text band whose speed and direction react to scroll velocity.
 * Four identical copies make the -25% wrap seamless.
 */
function VelocityMarquee({
  text,
  baseVelocity = 2,
  direction = 1,
  className,
  separator = "✦",
}: VelocityMarqueeProps) {
  const shouldReduceMotion = useReducedMotion();

  const baseX = useMotionValue(0);

  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });
  const velocityFactor = useTransform(
    smoothVelocity,
    [-1200, 0, 1200],
    [-3, 0, 3],
    { clamp: false },
  );

  const x = useTransform(baseX, (value) => `${wrap(-25, 0, value)}%`);

  useAnimationFrame((_time, delta) => {
    if (shouldReduceMotion) return;

    let moveBy = direction * baseVelocity * (delta / 1000);

    moveBy += moveBy * velocityFactor.get();

    baseX.set(baseX.get() + moveBy);
  });

  return (
    <div className={`velocity-marquee ${className ?? ""}`} aria-hidden="true">
      <motion.div className="velocity-marquee-track" style={{ x }}>
        {Array.from({ length: COPIES }, (_, index) => (
          <span className="velocity-marquee-item" key={index}>
            {text}
            <span className="velocity-marquee-sep">{separator}</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export default VelocityMarquee;
