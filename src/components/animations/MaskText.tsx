import type { ElementType, ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

interface MaskTextProps {
  lines: ReactNode[];
  as?: ElementType;
  className?: string;
  delay?: number;
  stagger?: number;
  once?: boolean;
}

/**
 * Reveals each line from behind an overflow mask as it enters the viewport.
 * Lines are explicit, so headings keep their own <br /> rhythm and markup.
 */
function MaskText({
  lines,
  as: Tag = "div",
  className,
  delay = 0,
  stagger = 0.09,
  once = true,
}: MaskTextProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <Tag className={className}>
      {lines.map((line, index) => (
        <span className="mask-line" key={index}>
          <motion.span
            className="mask-line-inner"
            initial={shouldReduceMotion ? false : { y: "110%" }}
            whileInView={{ y: "0%" }}
            viewport={{ once, amount: 0.5 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.9,
              delay: shouldReduceMotion ? 0 : delay + index * stagger,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

export default MaskText;
