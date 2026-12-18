import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

import MaskText from "../../components/animations/MaskText";
import Parallax from "../../components/animations/Parallax";
import ScrambleText from "../../components/animations/ScrambleText";
import { StaggerGroup, StaggerItem } from "../../components/animations/Stagger";

import GradientASCII from "../../components/visuals/GradientASCII/GradientASCII";

const technologies = [
  {
    category: "Frontend",
    items: [
      "HTML/CSS",
      "JavaScript",
      "Tailwind CSS",
      "React",
      "TypeScript",
      "Flutter",
      "Motion",
    ],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express.js", "REST API", "Laravel", "NestJS"],
  },
  {
    category: "Database & Cloud",
    items: ["MySQL", "PostgreSQL", "Firestore", "Google Cloud", "Docker"],
  },
  {
    category: "Tools & Platforms",
    items: ["Git", "Railway", "Vercel", "Postman"],
  },
  {
    category: "Soft Skills",
    items: [
      "Critical Thinking",
      "Problem Solving",
      "Communication",
      "Team Collaboration",
      "Project Management",
      "Agile Methodology",
    ],
  },
  {
    category: "Currently Exploring",
    items: ["Three.js", "GLSL", "React Three Fiber"],
  },
];

function Playground() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const asciiOpacity = useTransform(
    scrollYProgress,
    [0, 0.25, 0.75, 1],
    [0.2, 0.8, 0.8, 0.2],
  );
  const asciiScale = useTransform(scrollYProgress, [0, 1], [1.15, 0.95]);

  return (
    <section id="playground" className="playground theme-blue" ref={sectionRef}>
      <motion.div
        className="playground-ascii-bg"
        aria-hidden="true"
        style={
          shouldReduceMotion
            ? undefined
            : { opacity: asciiOpacity, scale: asciiScale }
        }
      >
        <GradientASCII
          colors={["#151fa0", "#2b3bf2", "#b8ff3c", "#f5f7ff"]}
          shape="horizon"
          cellSize={18}
          density={0.75}
          glyphOpacity={0.75}
          gradientOpacity={0.8}
          glow={0.35}
          softness={0.6}
          speed={0.5}
          grain={0.05}
          variation={0}
          fontFamily={'"IBM Plex Mono", ui-monospace, monospace'}
          dpr={1.25}
        />
      </motion.div>

      <div className="section playground-inner">
        <div className="section-label">
          <ScrambleText text="03 — PLAYGROUND" />
          <ScrambleText text="TOOLS OF THE TRADE" />
        </div>

        <MaskText
          as="h2"
          lines={[
            "Curiosity drives",
            <span className="accent" key="accent">
              experimentation.
            </span>,
          ]}
        />

        <Parallax speed={0.16}>
          <StaggerGroup className="tech-grid" stagger={0.15}>
            {technologies.map((group) => (
              <StaggerItem key={group.category} className="tech-group">
                <span>{group.category}</span>

                <div className="tech-list">
                  {group.items.map((item) => (
                    <span className="tech-item" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Parallax>
      </div>
    </section>
  );
}

export default Playground;
