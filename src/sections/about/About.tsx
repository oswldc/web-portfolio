import MaskText from "../../components/animations/MaskText";
import Parallax from "../../components/animations/Parallax";
import ScrambleText from "../../components/animations/ScrambleText";

const PARAGRAPHS = [
  "I build user-friendly, efficient web applications as a full-stack developer and cloud engineer.",
  "Exploring new tools and technologies is what I genuinely enjoy: new frameworks, side projects, and the occasional deep dive into how things work.",
  "In my free time you'll find me playing video games, reading manga, or watching movies. They entertain me, and they inspire a lot of my ideas in tech.",
];

function About() {
  return (
    <section id="about" className="about-shell theme-paper">
      <div className="section about">
        <div className="section-label">
          <ScrambleText text="01 — ABOUT" />
          <ScrambleText text="A LITTLE INTRODUCTION" />
        </div>

        <MaskText
          as="h2"
          className="about-statement"
          lines={[
            "I'm a full-stack",
            "developer &",
            <span className="about-outline" key="outline">
              cloud engineer.
            </span>,
          ]}
        />

        <div className="about-grid">
          <figure className="about-figure">
            <Parallax speed={0.18}>
              <div className="about-figure-frame">
                <img
                  src="/images/projects/codex.webp"
                  alt="Codex comic reader interface"
                  loading="lazy"
                />
              </div>
            </Parallax>

            <figcaption>
              <span>CODEX · OFFLINE COMIC READER</span>
              <span>SIDE PROJECT</span>
            </figcaption>
          </figure>

          <div className="about-copy">
            {PARAGRAPHS.map((paragraph, index) => (
              <Parallax
                key={paragraph.slice(0, 16)}
                speed={0.08 + index * 0.04}
              >
                <p>{paragraph}</p>
              </Parallax>
            ))}
          </div>
        </div>

        <p className="about-closing">
          Web development is more than writing code.
          <span className="accent">
            {" "}
            It's about creating experiences people enjoy using.
          </span>
        </p>
      </div>
    </section>
  );
}

export default About;
