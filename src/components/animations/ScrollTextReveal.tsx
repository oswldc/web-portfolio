import { Children, cloneElement, isValidElement } from "react";
import type { ReactElement, ReactNode } from "react";

import { motion, useReducedMotion, useTransform } from "motion/react";
import type { MotionValue } from "motion/react";

interface ScrollTextRevealProps {
  paragraphs: ReactNode[];
  progress: MotionValue<number>;
  className?: string;
  /** Opacity of words the scroll has not reached yet. */
  dimOpacity?: number;
  /** Portion of the scroll progress used for the word reveal. */
  revealEnd?: number;
}

interface RevealContext {
  progress: MotionValue<number>;
  total: number;
  dimOpacity: number;
  revealEnd: number;
  reducedMotion: boolean;
  index: { current: number };
}

interface RevealWordProps {
  children: string;
  progress: MotionValue<number>;
  index: number;
  total: number;
  dimOpacity: number;
  revealEnd: number;
  reducedMotion: boolean;
}

function countWords(node: ReactNode): number {
  let count = 0;

  Children.forEach(node, (child) => {
    if (typeof child === "string" || typeof child === "number") {
      const text = String(child).trim();

      if (text) {
        count += text.split(/\s+/).length;
      }

      return;
    }

    if (isValidElement(child)) {
      const element = child as ReactElement<{ children?: ReactNode }>;

      count += countWords(element.props.children);
    }
  });

  return count;
}

function RevealWord({
  children,
  progress,
  index,
  total,
  dimOpacity,
  revealEnd,
  reducedMotion,
}: RevealWordProps) {
  const step = revealEnd / Math.max(total, 1);

  const start = index * step;
  const end = Math.min(start + step * 2.2, revealEnd);

  const opacity = useTransform(progress, [start, end], [dimOpacity, 1]);

  return (
    <motion.span
      className="scroll-word"
      style={reducedMotion ? undefined : { opacity }}
    >
      {children}
    </motion.span>
  );
}

/**
 * Walks a React child tree and turns every word of text into a RevealWord,
 * keeping nested markup (accent spans, emphasis) and whitespace intact.
 */
function renderWords(node: ReactNode, context: RevealContext): ReactNode {
  return Children.map(node, (child) => {
    if (typeof child === "string" || typeof child === "number") {
      return String(child)
        .split(/(\s+)/)
        .filter((token) => token !== "")
        .map((token) => {
          if (/^\s+$/.test(token)) {
            return token;
          }

          const index = context.index.current;

          context.index.current += 1;

          return (
            <RevealWord
              key={`word-${index}`}
              progress={context.progress}
              index={index}
              total={context.total}
              dimOpacity={context.dimOpacity}
              revealEnd={context.revealEnd}
              reducedMotion={context.reducedMotion}
            >
              {token}
            </RevealWord>
          );
        });
    }

    if (isValidElement(child)) {
      const element = child as ReactElement<{ children?: ReactNode }>;

      return cloneElement(
        element,
        undefined,
        renderWords(element.props.children, context),
      );
    }

    return child;
  });
}

/**
 * Scroll-linked manifesto: each word fades from dim to full as `progress`
 * advances. The parent owns the scroll target, so this works inside a
 * sticky panel whose own box does not move.
 */
function ScrollTextReveal({
  paragraphs,
  progress,
  className,
  dimOpacity = 0.16,
  revealEnd = 0.85,
}: ScrollTextRevealProps) {
  const reducedMotion = Boolean(useReducedMotion());

  const total = paragraphs.reduce<number>(
    (sum, paragraph) => sum + countWords(paragraph),
    0,
  );

  const context: RevealContext = {
    progress,
    total,
    dimOpacity,
    revealEnd,
    reducedMotion,
    index: { current: 0 },
  };

  return (
    <div className={className}>
      {paragraphs.map((paragraph, index) => (
        <p key={index}>{renderWords(paragraph, context)}</p>
      ))}
    </div>
  );
}

export default ScrollTextReveal;
