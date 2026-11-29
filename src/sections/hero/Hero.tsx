import { motion, useReducedMotion } from "motion/react";

import WebGLStage from "../../features/webgl/WebGLStage";
import MagneticLink from "../../components/animations/MagneticLink";

function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const transition = {
    duration: shouldReduceMotion ? 0 : 0.8,
    ease: [0.22, 1, 0.36, 1] as const,
  };

  return (
    <section id="home" className="hero hero--centered section">
      {/* TOP LABEL */}
      <motion.div
        className="hero-topline"
        initial={shouldReduceMotion ? false : { opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          ...transition,
          delay: 0.1,
        }}
      >
        <span>INDEPENDENT DEVELOPER</span>
        <span>BASED IN INDONESIA</span>
      </motion.div>

      {/* ACCESSIBLE HEADING */}
      <h1 className="sr-only">Oswaldo Da Conceicao</h1>

      {/* CENTER COMPOSITION */}
      <div className="hero-main">
        <WebGLStage />

        <motion.div
          className="hero-cta"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            ...transition,
            delay: 0.6,
          }}
        >
          <MagneticLink href="#works" className="text-link">
            EXPLORE MY WORK ↗
          </MagneticLink>
        </motion.div>
      </div>

      {/* BOTTOM LABEL */}
      <motion.div
        className="hero-index"
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: shouldReduceMotion ? 0 : 0.8,
          delay: 0.8,
        }}
      >
        <span>PORTFOLIO — 2026</span>
        <span>00 / 05</span>
      </motion.div>
    </section>
  );
}

export default Hero;
