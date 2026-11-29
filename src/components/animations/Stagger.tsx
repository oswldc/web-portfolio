import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

import type { Variants } from "motion/react";

interface StaggerGroupProps {
  children: ReactNode;
  className?: string;
  stagger?: number;
}

interface StaggerItemProps {
  children: ReactNode;
  className?: string;
}

const itemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export function StaggerGroup({
  children,
  className,
  stagger = 0.12,
}: StaggerGroupProps) {
  const shouldReduceMotion = useReducedMotion();

  const groupVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : stagger,
      },
    },
  };

  return (
    <motion.div
      className={className}
      variants={groupVariants}
      initial={shouldReduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{
        once: true,
        amount: 0.15,
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className }: StaggerItemProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      variants={itemVariants}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.6,
      }}
    >
      {children}
    </motion.div>
  );
}
