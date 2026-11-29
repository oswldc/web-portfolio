import { motion, useReducedMotion } from "motion/react";

import type { Project } from "../../data/projects";

interface ProjectCardProps {
  project: Project;
  index: number;
}

function ProjectCard({ project, index }: ProjectCardProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.article
      className="project-card"
      initial={
        shouldReduceMotion
          ? false
          : {
              opacity: 0,
              y: 40,
            }
      }
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.15,
      }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.7,
        delay: shouldReduceMotion ? 0 : Math.min(index * 0.1, 0.3),
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={shouldReduceMotion ? undefined : { y: -6 }}
    >
      <div className="project-image">
        <motion.img
          src={project.image}
          alt={`${project.title} preview`}
          loading="lazy"
          whileHover={shouldReduceMotion ? undefined : { scale: 1.05 }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
        />

        <span className="project-index">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="project-info">
        <div>
          <span className="project-category">{project.category}</span>

          <h3>{project.title}</h3>

          <p>{project.description}</p>
        </div>

        <span className="project-year">{project.year}</span>
      </div>

      <div className="project-stack">
        {project.technologies.map((technology) => (
          <span key={technology}>{technology}</span>
        ))}
      </div>
    </motion.article>
  );
}

export default ProjectCard;
