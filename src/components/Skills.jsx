import { skills } from "../data.js";
import "../styles/sections.css";
export default function Skills() {
  return (
    <section id="skills" className="band-soft">
      <div className="content split">
        <div data-reveal>
          <h2 className="section-title">Skills & tools</h2>
          <p className="muted">These are the languages, tools and practices I use in my coursework and projects.
            I'm currently learning React, and building this portfolio is part of that.</p>
        </div>
        <div className="skill-grid">{skills.map((s) => (
          <article key={s.group} className="skill-card" data-reveal style={{ "--d": `${skills.indexOf(s) * 90}ms` }}>
            <h3>{s.group}</h3>
            <ul className="chips">{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
          </article>))}
        </div>
      </div>
    </section>);
}
