import { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";
import "../SelectedWorks.css";

import MaskText from "../../components/animations/MaskText";
import ScrambleText from "../../components/animations/ScrambleText";
import { useMediaQuery } from "../../hooks/useMediaQuery";

interface WorkProject {
  number: string;
  name: string;
  category: string;
  description: string;
  stack: string[];
  visual: string;
  label: string;
  href?: string;
}

const PROJECTS: WorkProject[] = [
  {
    number: "01",
    name: "Gencara",
    category: "Bangkit Capstone · Cloud & Mobile",
    description:
      "A mobile-friendly web application that helps users learn Indonesian Sign Language (SIBI) through interactive materials, quizzes, and real-time sign recognition powered by machine learning.",
    stack: ["Express JS", "Cloud Run", "Cloud Storage", "Firebase"],
    visual: "gencara",
    label: "SIGN LANGUAGE",
    href: "https://github.com/oswldc/Project-Capstone",
  },
  {
    number: "02",
    name: "Screener",
    category: "AI & Web Application",
    description:
      "A backend system for automatically evaluating candidates based on CVs and Project Reports, using Gemini API and ChromaDB models for semantic analysis.",
    stack: ["Node.js", "PostgreSQL", "ChromaDB", "Gemini API"],
    visual: "screener",
    label: "AI DOCUMENT SCREENING",
    href: "https://github.com/oswldc/Screener",
  },
  {
    number: "03",
    name: "Codex",
    category: "Mobile & Desktop Application",
    description:
      "A smooth, polished comic and manga reader for Android, built with Flutter. Codex supports CBZ, ZIP, and PDF formats with a focus on performance and reading comfort — featuring lazy loading, smart caching, dual-page mode, and full manga (RTL) support.",
    stack: ["Mobile Development", "Flutter", "Dart"],
    visual: "codex",
    label: "OFFLINE COMIC READER",
    href: "https://github.com/oswldc/codex",
  },
  {
    number: "04",
    name: "HRIS Mobile",
    category: "Full-stack Development",
    description:
      "An employee management platform with attendance and face verification features.",
    stack: ["Flutter", "NestJS", "React"],
    visual: "hris",
    label: "EMPLOYEE MANAGEMENT",
  },
  {
    number: "05",
    name: "POS & Service Center",
    category: "Business Application",
    description:
      "A business application for sales, repair tracking, and inventory management.",
    stack: ["Laravel", "PHP", "MySQL"],
    visual: "pos",
    label: "POINT OF SALE",
  },
];

function WorkVisual({ project }: { project: WorkProject }) {
  return (
    <div className={`work-visual work-visual--${project.visual}`}>
      <span className="work-visual-label">{project.label}</span>

      <span className="work-visual-mark" aria-hidden="true">
        {project.number}
      </span>

      <span className="work-visual-name" aria-hidden="true">
        {project.name}
      </span>

      {project.href && (
        <span className="work-visual-arrow" aria-hidden="true">
          <ArrowUpRight size={26} strokeWidth={1.5} />
        </span>
      )}
    </div>
  );
}

function StackCard({
  project,
  index,
}: {
  project: WorkProject;
  index: number;
}) {
  const slotRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 901px)");

  const { scrollYProgress } = useScroll({
    target: slotRef,
    offset: ["start start", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const opacity = useTransform(scrollYProgress, [0, 0.85, 1], [1, 0.9, 0.55]);

  const stackMotion =
    shouldReduceMotion || !isDesktop
      ? undefined
      : {
          scale,
          opacity,
          top: `calc(118px + ${index * 8}px)`,
        };

  return (
    <div className="work-stack-slot" ref={slotRef}>
      <motion.article
        className="work-card work-card--stack"
        style={stackMotion}
      >
        {project.href ? (
          <a
            className="work-visual-link"
            href={project.href}
            target="_blank"
            rel="noreferrer"
            aria-label={`View ${project.name} on GitHub`}
          >
            <WorkVisual project={project} />
          </a>
        ) : (
          <WorkVisual project={project} />
        )}

        <div className="work-card-content">
          <div className="work-card-heading">
            <div>
              <span className="work-card-category">{project.category}</span>
              <h3>{project.name}</h3>
            </div>

            <span className="work-card-number">/ {project.number}</span>
          </div>

          <p className="work-card-description">{project.description}</p>

          <div className="work-card-stack">
            {project.stack.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export default function SelectedWorks() {
  const shouldReduceMotion = useReducedMotion();

  const stackRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ["start start", "end end"],
  });

  const progressScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const [active, setActive] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    const next = Math.min(
      PROJECTS.length - 1,
      Math.max(0, Math.floor(value * PROJECTS.length)),
    );

    setActive((current) => (current === next ? current : next));
  });

  return (
    <section className="works-section theme-blue" id="works">
      <div className="works-container">
        <div className="works-header">
          <div>
            <span className="works-eyebrow">
              <ScrambleText text="02 / SELECTED WORKS" />
            </span>

            <MaskText
              as="h2"
              className="works-title"
              lines={[
                "Things I've",
                <span className="accent" key="accent">
                  built.
                </span>,
              ]}
            />
          </div>

          <p className="works-intro">
            A selection of projects where I explore software development, solve
            practical problems, and turn ideas into working products.
          </p>
        </div>

        <div className="works-stack-meta" aria-hidden="true">
          <span className="works-stack-count">
            {String(active + 1).padStart(2, "0")} /{" "}
            {String(PROJECTS.length).padStart(2, "0")}
          </span>

          <span className="works-stack-track">
            <motion.span style={{ scaleX: progressScale }} />
          </span>
        </div>

        <div
          className={`works-stack${shouldReduceMotion ? " works-stack--static" : ""}`}
          ref={stackRef}
        >
          {PROJECTS.map((project, index) => (
            <StackCard key={project.number} project={project} index={index} />
          ))}
        </div>

        <div className="works-footer">
          <a
            className="text-link"
            href="https://github.com/oswldc?tab=repositories"
            target="_blank"
            rel="noreferrer"
          >
            VIEW ALL PROJECTS ↗
          </a>
        </div>
      </div>
    </section>
  );
}
