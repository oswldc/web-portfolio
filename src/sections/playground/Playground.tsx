import Reveal from "../../components/animations/Reveal";

import { StaggerGroup, StaggerItem } from "../../components/animations/Stagger";

const technologies = [
  {
    category: "Frontend",
    items: ["React", "TypeScript", "Flutter", "Motion"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express.js", "Laravel", "NestJS"],
  },
  {
    category: "Database & Cloud",
    items: ["PostgreSQL", "Firestore", "Google Cloud", "Docker"],
  },
  {
    category: "Currently Exploring",
    items: ["Three.js", "GLSL", "React Three Fiber"],
  },
];

function Playground() {
  return (
    <section id="playground" className="section playground">
      <Reveal>
        <div className="section-label">
          <span>03 — PLAYGROUND</span>
          <span>TOOLS OF THE TRADE</span>
        </div>
      </Reveal>

      <Reveal delay={0.1}>
        <h2>
          Curiosity drives
          <br />
          <span>experimentation.</span>
        </h2>
      </Reveal>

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
    </section>
  );
}

export default Playground;
