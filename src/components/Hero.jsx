import { useEffect, useRef } from "react";
import photo from "../assets/bismark.webp";
import Cubes from "./Cubes.jsx";
import { profile, stats } from "../data.js";
import "../styles/hero.css";

export default function Hero() {
  const heroRef = useRef(null);
  const WhatsappLink = "https://wa.me/+233559487829";
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return undefined;
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = heroRef.current;
      if (!el) return;
      const p = Math.min(1, Math.max(0, window.scrollY / el.offsetHeight));
      el.style.setProperty("--scroll", p.toFixed(3));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="home" className="hero" ref={heroRef}>
      <div className="hero-bg" aria-hidden="true">
        {/* Faces match the page background; aqua edges glow against the dark */}
        <Cubes
          gridSize={16}
          gap={0.14}
          faceColor="#0a1428"
          edgeColor="#3fbfb9"
          edgeWidth={1}
          shading={0.9}
          maxAngle={45}
          radius={3}
          rippleColor="#f5c341"
          rippleSpeed={1.2}
        />
      </div>
      <div className="content hero-grid">
        <div className="hero-text">
          <h1 data-reveal>Hello, I'm {profile.name}</h1>
          <p className="hero-lead" data-reveal style={{ "--d": "120ms" }}>
            I'm a Computer Science student at GCTU and an aspiring software
            developer based in {profile.location}. I enjoy planning clear,
            user-centred interfaces and turning ideas into useful, accessible
            software.
          </p>
          <div className="hero-actions" data-reveal style={{ "--d": "240ms" }}>
            <a
              className="btn btn-primary"
              href={WhatsappLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              Say hello
            </a>
            <a className="btn btn-ghost" href="#projects">
              See my projects
            </a>
          </div>
          <dl className="stats" data-reveal style={{ "--d": "360ms" }}>
            {stats.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="hero-photo" data-reveal style={{ "--d": "150ms" }}>
          <img
            src={photo}
            alt="Bismark Gyimah in an aqua pebble-print shirt"
            width="1086"
            height="1448"
          />
        </div>
      </div>
      <a
        className="scroll-cue"
        href="#about"
        aria-label="Scroll to About section"
      >
        <span />
      </a>
    </section>
  );
}
