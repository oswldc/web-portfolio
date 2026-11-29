import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import "../SelectedWorks.css";

const PROJECTS = [
  {
    number: "01",
    name: "Gencara",
    category: "Cloud & Mobile Application",
    description:
      "A sign language learning application for BISINDO, featuring interactive lessons and camera-based sign recognition.",
    stack: ["Express.js", "Firebase", "Google Cloud Run"],
    visual: "gencara",
    label: "SIGN LANGUAGE",
  },
  {
    number: "02",
    name: "Screener",
    category: "AI & Web Application",
    description:
      "An AI-powered document screening application that evaluates uploaded documents using an LLM.",
    stack: ["Node.js", "PostgreSQL", "Gemini API"],
    visual: "screener",
    label: "AI DOCUMENT SCREENING",
  },
  {
    number: "03",
    name: "Codex",
    category: "Mobile & Desktop Application",
    description:
      "An offline comic reader designed to manage and read large CBZ and PDF collections.",
    stack: ["Flutter", "Dart", "Material 3"],
    visual: "codex",
    label: "OFFLINE COMIC READER",
  },
];

export default function SelectedWorks() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="works-section" id="works">
      <div className="works-container">
        <motion.div
          className="works-header"
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <span className="works-eyebrow">02 / SELECTED WORKS</span>
            <h2 className="works-title">
              Things I've
              <br />
              <span>built.</span>
            </h2>
          </div>

          <p className="works-intro">
            A selection of projects where I explore software development, solve
            practical problems, and turn ideas into working products.
          </p>
        </motion.div>

        <div className="works-grid">
          {PROJECTS.map((project, index) => (
            <motion.article
              className="work-card"
              key={project.number}
              initial={reduceMotion ? false : { opacity: 0, y: 36 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={reduceMotion ? undefined : { y: -7 }}
              transition={{
                duration: 0.55,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className={`work-visual work-visual--${project.visual}`}>
                <span className="work-visual-label">{project.label}</span>

                <span className="work-visual-mark" aria-hidden="true">
                  {project.number}
                </span>

                <span className="work-visual-name" aria-hidden="true">
                  {project.name}
                </span>

                <span className="work-visual-arrow" aria-hidden="true">
                  <ArrowUpRight size={26} strokeWidth={1.5} />
                </span>
              </div>

              <div className="work-card-content">
                <div className="work-card-heading">
                  <div>
                    <span className="work-card-category">
                      {project.category}
                    </span>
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
          ))}
        </div>
      </div>
    </section>
  );
}
