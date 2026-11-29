import { useEffect, useRef, useState } from "react";

import { useInView, useReducedMotion } from "motion/react";

interface ScrambleTextProps {
  text: string;
  duration?: number;
  className?: string;
}

const CHARACTERS = "01<>[]{}/*+-_";

function ScrambleText({ text, duration = 900, className }: ScrambleTextProps) {
  const ref = useRef<HTMLSpanElement>(null);

  const isInView = useInView(ref, {
    once: true,
    amount: 0.5,
  });

  const shouldReduceMotion = useReducedMotion();

  const [output, setOutput] = useState(text);

  useEffect(() => {
    if (!isInView || shouldReduceMotion) {
      setOutput(text);
      return;
    }

    const characters = Array.from(text);

    let animationFrame = 0;
    let startTime: number | null = null;

    function animate(timestamp: number) {
      if (startTime === null) {
        startTime = timestamp;
      }

      const progress = Math.min((timestamp - startTime) / duration, 1);

      const revealedCount = Math.floor(progress * characters.length);

      const scrambled = characters
        .map((char, index) => {
          if (/\s/.test(char) || index < revealedCount) {
            return char;
          }

          const randomIndex = Math.floor(Math.random() * CHARACTERS.length);

          return CHARACTERS[randomIndex];
        })
        .join("");

      setOutput(scrambled);

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setOutput(text);
      }
    }

    animationFrame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrame);
    };
  }, [isInView, shouldReduceMotion, text, duration]);

  return (
    <span ref={ref} className={className} aria-label={text}>
      <span aria-hidden="true">{output}</span>
    </span>
  );
}

export default ScrambleText;
