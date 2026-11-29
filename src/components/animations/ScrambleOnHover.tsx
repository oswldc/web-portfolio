import { useCallback, useEffect, useRef, useState } from "react";

import { motion, useReducedMotion } from "motion/react";

interface ScrambleOnHoverProps {
  text: string;
  duration?: number;
  className?: string;
}

const CHARACTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>[]{}/!@#$%";

function ScrambleOnHover({
  text,
  duration = 850,
  className,
}: ScrambleOnHoverProps) {
  const [displayText, setDisplayText] = useState(text);

  const frameRef = useRef<number | null>(null);

  const shouldReduceMotion = useReducedMotion();

  const scramble = useCallback(() => {
    if (frameRef.current !== null) {
      cancelAnimationFrame(frameRef.current);
    }

    if (shouldReduceMotion) {
      setDisplayText(text);
      return;
    }

    const characters = Array.from(text);
    const startTime = performance.now();

    let lastUpdate = 0;

    function animate(timestamp: number) {
      const elapsed = timestamp - startTime;

      const progress = Math.min(elapsed / duration, 1);

      // Reveal characters progressively.
      const revealedCount = Math.floor(progress * characters.length);

      const output = characters
        .map((character, index) => {
          if (character === " " || index < revealedCount) {
            return character;
          }

          const randomIndex = Math.floor(Math.random() * CHARACTERS.length);

          return CHARACTERS[randomIndex];
        })
        .join("");

      // Limit React updates to approximately 30 FPS.
      if (timestamp - lastUpdate >= 33 || progress >= 1) {
        setDisplayText(progress >= 1 ? text : output);

        lastUpdate = timestamp;
      }

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(animate);
      } else {
        frameRef.current = null;
      }
    }

    frameRef.current = requestAnimationFrame(animate);
  }, [text, duration, shouldReduceMotion]);

  useEffect(() => {
    return () => {
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, []);

  return (
    <motion.button
      type="button"
      className={className}
      aria-label={text}
      onHoverStart={scramble}
      onFocus={scramble}
      whileHover={shouldReduceMotion ? undefined : { color: "#3457db" }}
    >
      <span aria-hidden="true">{displayText}</span>
    </motion.button>
  );
}

export default ScrambleOnHover;
