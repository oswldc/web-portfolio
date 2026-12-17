import Reveal from "../../components/animations/Reveal";

import { StaggerGroup, StaggerItem } from "../../components/animations/Stagger";

import GradientASCII from "../../components/visuals/GradientASCII/GradientASCII";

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
    <section id="playground" className="playground">
      <div className="playground-ascii-bg" aria-hidden="true">
        <GradientASCII
          colors={["#233fa8", "#3457db", "#a5d8ff", "#f6f8ff"]}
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
      </div>

      <div className="section playground-inner">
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
      </div>
    </section>
  );
}

export default Playground;
