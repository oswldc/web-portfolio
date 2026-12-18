import MagneticLink from "../../components/animations/MagneticLink";
import MaskText from "../../components/animations/MaskText";
import ScrambleText from "../../components/animations/ScrambleText";
import VelocityMarquee from "../../components/animations/VelocityMarquee";

function Contact() {
  return (
    <section id="contact" className="contact-shell theme-blue">
      <div className="section contact">
        <div className="section-label">
          <ScrambleText text="05 — GET IN TOUCH" />
          <ScrambleText text="LET'S CONNECT" />
        </div>

        <div className="contact-content">
          <p className="eyebrow">
            <ScrambleText text="HAVE SOMETHING IN MIND?" />
          </p>

          <MaskText
            as="h2"
            lines={[
              "Let's create",
              <span className="accent" key="accent">
                something great.
              </span>,
            ]}
          />

          <MagneticLink
            href="https://linkedin.com/in/oswaldodaconceicao"
            target="_blank"
            rel="noreferrer"
            className="contact-link"
          >
            GET IN TOUCH ↗
          </MagneticLink>
        </div>

        <div className="social-links">
          <a href="https://github.com/oswldc" target="_blank" rel="noreferrer">
            GitHub ↗
          </a>

          <a
            href="https://linkedin.com/in/oswaldodaconceicao"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>

          <a
            href="https://discord.com/users/502783354010206218"
            target="_blank"
            rel="noreferrer"
          >
            Discord ↗
          </a>

          <a href="/resume/resume-oswaldo.pdf" download>
            Resume ↓
          </a>
        </div>

        <VelocityMarquee
          className="contact-marquee"
          text="LET'S TALK"
          baseVelocity={1.8}
          direction={-1}
        />
      </div>
    </section>
  );
}

export default Contact;
