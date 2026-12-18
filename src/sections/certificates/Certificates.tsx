import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

import "../Certificates.css";

import MaskText from "../../components/animations/MaskText";
import ScrambleText from "../../components/animations/ScrambleText";
import { useMediaQuery } from "../../hooks/useMediaQuery";

interface Certificate {
  title: string;
  issuer: string;
  date: string;
  image: string;
  href?: string;
}

const CERTIFICATES: Certificate[] = [
  {
    title: "Bangkit Academy Certification",
    issuer: "Bangkit Academy",
    date: "Jul 2024",
    image: "/certification/bangkit.png",
  },
  {
    title: "Menjadi Google Cloud Engineer",
    issuer: "Dicoding Indonesia",
    date: "May 2024",
    image: "/certification/MGCE.png",
    href: "https://www.dicoding.com/certificates/JMZV39OWQPN9",
  },
  {
    title: "System Administration and IT Infrastructure Services",
    issuer: "Google · Coursera",
    date: "Feb 2024",
    image: "/certification/SystemAdministration.png",
    href: "https://www.coursera.org/account/accomplishments/certificate/SMPRF3S8QQ6M",
  },
  {
    title:
      "Google Cloud Computing Foundations: Cloud Computing Fundamentals",
    issuer: "Google Cloud Skill Boost",
    date: "Mar 2024",
    image: "/certification/fundamentals.png",
    href: "https://www.cloudskillsboost.google/public_profiles/1098a9a8-330e-41ab-aa4c-e2b4ba5f006a/badges/8237344?utm_medium=social&utm_source=linkedin&utm_campaign=ql-social-share",
  },
];

const DESKTOP_QUERY = "(min-width: 901px)";

export default function Certificates() {
  const shouldReduceMotion = useReducedMotion();

  const isDesktop = useMediaQuery(DESKTOP_QUERY);

  const railEnabled = !shouldReduceMotion && isDesktop;

  const railRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const [distance, setDistance] = useState(0);

  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(() => scrollYProgress.get() * -distance);

  useEffect(() => {
    if (!railEnabled) return;

    const track = trackRef.current;
    const viewport = viewportRef.current;
    if (!track || !viewport) return;

    const measure = () =>
      setDistance(Math.max(0, track.scrollWidth - viewport.clientWidth));

    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(track);
    observer.observe(viewport);

    return () => observer.disconnect();
  }, [railEnabled]);

  return (
    <section id="certificates" className="certificates-section theme-paper">
      <div className="certificates-container">
        <div className="certificates-header">
          <div>
            <span className="certificates-eyebrow">
              <ScrambleText text="04 / CERTIFICATES" />
            </span>

            <MaskText
              as="h2"
              className="certificates-title"
              lines={[
                "Proof of",
                <span className="accent" key="accent">
                  learning.
                </span>,
              ]}
            />
          </div>

          <p className="certificates-intro">
            Certifications and courses that shaped how I build, ship, and
            understand the systems behind my work.
          </p>
        </div>
      </div>

      <div
        ref={railRef}
        className={`certificates-rail${
          railEnabled ? "" : " certificates-rail--static"
        }`}
        style={
          railEnabled
            ? { height: `calc(100vh + ${distance}px)` }
            : undefined
        }
      >
        <div className="certificates-pin">
          <div className="certificates-viewport" ref={viewportRef}>
            <motion.div
              className="certificates-track"
              ref={trackRef}
              style={railEnabled ? { x } : undefined}
            >
              {CERTIFICATES.map((certificate, index) => (
                <motion.article
                  className="certificate-card"
                  key={certificate.title}
                  initial={
                    shouldReduceMotion ? false : { opacity: 0, y: 30 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.07,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <div className="certificate-image">
                    <img
                      src={certificate.image}
                      alt={`${certificate.title} certificate`}
                      loading="lazy"
                    />
                  </div>

                  <div className="certificate-body">
                    <span className="certificate-issuer">
                      {certificate.issuer}
                    </span>

                    <h3>{certificate.title}</h3>

                    <div className="certificate-meta">
                      <span>Issued: {certificate.date}</span>

                      {certificate.href && (
                        <a
                          className="certificate-verify"
                          href={certificate.href}
                          target="_blank"
                          rel="noreferrer"
                        >
                          VERIFY ↗
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </div>

          {railEnabled && (
            <div className="certificates-rail-footer">
              <span className="certificates-rail-hint">SCROLL TO EXPLORE →</span>

              <div className="certificates-rail-progress" aria-hidden="true">
                <motion.span style={{ scaleX: scrollYProgress }} />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
