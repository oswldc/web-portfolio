import Reveal from "../../components/animations/Reveal";
import MagneticLink from "../../components/animations/MagneticLink";

function Contact() {
  return (
    <section id="contact" className="section contact">
      <Reveal>
        <div className="section-label">
          <span>04 — GET IN TOUCH</span>
          <span>LET'S CONNECT</span>
        </div>
      </Reveal>

      <Reveal delay={0.1} y={40}>
        <div className="contact-content">
          <p className="eyebrow">HAVE SOMETHING IN MIND?</p>

          <h2>
            Let's create
            <br />
            <span>something great.</span>
          </h2>

          <MagneticLink
            href="mailto:your-email@example.com"
            className="contact-link"
          >
            GET IN TOUCH ↗
          </MagneticLink>
        </div>
      </Reveal>

      <Reveal delay={0.2}>
        <div className="social-links">
          <a href="https://github.com/oswldc" target="_blank" rel="noreferrer">
            GitHub ↗
          </a>

          <a href="YOUR_LINKEDIN_URL" target="_blank" rel="noreferrer">
            LinkedIn ↗
          </a>
        </div>
      </Reveal>
    </section>
  );
}

export default Contact;
