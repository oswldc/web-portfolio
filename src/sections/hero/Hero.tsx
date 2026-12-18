import { useRef } from "react";
import type { CSSProperties } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

import WebGLStage from "../../features/webgl/WebGLStage";
import MagneticLink from "../../components/animations/MagneticLink";
import { HERO_BLUE } from "../../styles/palette";

function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const topY = useTransform(scrollYProgress, [0, 1], [0, 34]);
  const indexY = useTransform(scrollYProgress, [0, 1], [0, -34]);
  const stageY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const stageScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const stageOpacity = useTransform(
    scrollYProgress,
    [0, 0.75, 1],
    [1, 1, 0.35],
  );
  const cueOpacity = useTransform(scrollYProgress, [0, 0.35], [1, 0]);

  const transition = {
    duration: shouldReduceMotion ? 0 : 0.8,
    ease: [0.22, 1, 0.36, 1] as const,
  };

  return (
    <section
      id="home"
      className="hero hero--centered section theme-blue"
      ref={heroRef}
      style={{ "--color-hero": HERO_BLUE } as CSSProperties}
    >
      {/* TOP LABEL */}
      <motion.div
        className="hero-topline"
        style={shouldReduceMotion ? undefined : { y: topY }}
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          ...transition,
          delay: 0.1,
        }}
      >
        <span>FULL-STACK DEVELOPER</span>
        <span>BASED IN INDONESIA</span>
      </motion.div>

      {/* ACCESSIBLE HEADING */}
      <h1 className="sr-only">Oswaldo Da Conceicao</h1>

      {/* CENTER COMPOSITION */}
      <div className="hero-main">
        <motion.div
          className="hero-stage-wrap"
          style={
            shouldReduceMotion
              ? undefined
              : {
                  y: stageY,
                  scale: stageScale,
                  opacity: stageOpacity,
                }
          }
        >
          <WebGLStage />
        </motion.div>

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

          <MagneticLink
            href="/resume/resume-oswaldo.pdf"
            className="text-link hero-cta-secondary"
            download
          >
            DOWNLOAD RESUME ↓
          </MagneticLink>
        </motion.div>

        <motion.div
          className="hero-scroll-cue"
          aria-hidden="true"
          style={shouldReduceMotion ? undefined : { opacity: cueOpacity }}
        >
          <span>SCROLL</span>
          <span className="hero-scroll-line" />
        </motion.div>
      </div>

      {/* BOTTOM LABEL */}
      <motion.div
        className="hero-index"
        style={shouldReduceMotion ? undefined : { y: indexY }}
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: shouldReduceMotion ? 0 : 0.8,
          delay: 0.8,
        }}
      >
        <span>PORTFOLIO — 2026</span>
        <span>00 / 06</span>
      </motion.div>
    </section>
  );
}

export default Hero;
