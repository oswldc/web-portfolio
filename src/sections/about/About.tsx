import { useRef } from "react";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

import ScrollTextReveal from "../../components/animations/ScrollTextReveal";
import ScrambleText from "../../components/animations/ScrambleText";

const MANIFESTO = [
  "As a kid, I could spend hours playing games, reading comics, or drawing whatever crossed my mind.",
  <>
    Games gave me <span className="about-accent">worlds to explore</span>. Comics
    gave me stories to get lost in. Drawing gave me a way to{" "}
    <span className="about-accent">create worlds of my own</span>.
  </>,
  "I've always been fascinated by the little details, the characters, and the imagination behind the things I like.",
  <>
    Eventually, that curiosity found its way into technology. Now I spend my time
    building things on a screen, turning ideas into{" "}
    <span className="about-accent">
      something people can actually experience
    </span>
    .
  </>,
];

const FINAL_LINE = (
  <>
    I guess I'm still that kid with a pencil and too many ideas — just working on
    a <span className="about-outline">different kind of canvas</span>.
  </>
);

function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = Boolean(useReducedMotion());

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const manifestoOpacity = useTransform(scrollYProgress, [0.7, 0.82], [1, 0]);
  const manifestoY = useTransform(scrollYProgress, [0.7, 0.82], [0, -32]);

  const portraitClip = useTransform(
    scrollYProgress,
    [0.72, 0.92],
    ["inset(100% 0 0 0)", "inset(0% 0 0 0)"],
  );
  const portraitScale = useTransform(scrollYProgress, [0.72, 0.92], [1.12, 1]);

  const captionOpacity = useTransform(scrollYProgress, [0.86, 0.94], [0, 1]);
  const captionY = useTransform(scrollYProgress, [0.86, 0.94], [12, 0]);

  return (
    <section id="about" ref={sectionRef} className="about-shell theme-paper">
      <div className="about">
        <div className="about-pin">
          <div className="section-label about-label">
            <ScrambleText text="01 — ABOUT" />
            <ScrambleText text="A LITTLE INTRODUCTION" />
          </div>

          <motion.div
            className="about-manifesto-wrap"
            style={
              shouldReduceMotion
                ? undefined
                : { opacity: manifestoOpacity, y: manifestoY }
            }
          >
            <ScrollTextReveal
              className="about-manifesto"
              paragraphs={MANIFESTO}
              progress={scrollYProgress}
              revealEnd={0.68}
            />
          </motion.div>

          <motion.figure
            className="about-portrait"
            style={shouldReduceMotion ? undefined : { clipPath: portraitClip }}
          >
            <div className="about-portrait-media">
              <motion.img
                src="/images/projects/codex.webp"
                alt="Codex comic reader interface"
                loading="lazy"
                decoding="async"
                style={shouldReduceMotion ? undefined : { scale: portraitScale }}
              />
            </div>

            <motion.figcaption
              className="about-portrait-caption"
              style={
                shouldReduceMotion
                  ? undefined
                  : { opacity: captionOpacity, y: captionY }
              }
            >
              {FINAL_LINE}
            </motion.figcaption>
          </motion.figure>
        </div>
      </div>
    </section>
  );
}

export default About;
