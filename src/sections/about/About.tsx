import Reveal from "../../components/animations/Reveal";

function About() {
  return (
    <section id="about" className="section about">
      <Reveal>
        <div className="section-label">
          <span>01 — ABOUT</span>
          <span>A LITTLE INTRODUCTION</span>
        </div>
      </Reveal>

      <Reveal delay={0.1} y={40}>
        <div className="about-content">
          <h2>
            I build things for
            <span> the digital world.</span>
          </h2>

          <p>
            I'm a software developer interested in building useful digital
            products, exploring modern web technologies, and understanding how
            things work behind the scenes.
          </p>

          <p>
            From frontend experiences to backend systems, I enjoy turning ideas
            into functional software.
          </p>
        </div>
      </Reveal>
    </section>
  );
}

export default About;
