import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";

const SECTIONS = [
  { id: "home", label: "INTRO" },
  { id: "about", label: "ABOUT" },
  { id: "works", label: "WORKS" },
  { id: "playground", label: "LAB" },
  { id: "certificates", label: "CERTS" },
  { id: "contact", label: "CONTACT" },
];

function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const [active, setActive] = useState("home");

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );

    SECTIONS.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="section-rail" aria-hidden="true">
      <div className="section-rail-track">
        <motion.span className="section-rail-fill" style={{ scaleY }} />
      </div>

      <ol className="section-rail-list">
        {SECTIONS.map((section, index) => (
          <li
            key={section.id}
            className={active === section.id ? "is-active" : undefined}
          >
            <span>{String(index).padStart(2, "0")}</span>
            <span className="section-rail-label">{section.label}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default ScrollProgress;
