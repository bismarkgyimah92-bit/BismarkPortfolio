import { experience, education, learning, interests } from "../data.js";
export default function Journey() {
  return (
    <section id="journey" className="band-soft">
      <div className="content section journey">
        <h2 className="section-title" data-reveal>
          Experience & education
        </h2>
        <div className="journey-grid">
          <div className="panel" data-reveal style={{ "--d": "0ms" }}>
            <h3>Experience</h3>
            <ul className="timeline">
              {experience.map((e) => (
                <li key={e.org}>
                  <strong>{e.role}</strong>
                  <span>{e.org}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="panel" data-reveal style={{ "--d": "100ms" }}>
            <h3>Education</h3>
            <p>
              <strong>{education.degree}</strong>
              <br />
              <span className="muted">{education.school}, Ghana</span>
            </p>
            <p className="muted small">Study areas: {education.areas}</p>
          </div>
          <div className="panel" data-reveal style={{ "--d": "200ms" }}>
            <h3>Additional learning</h3>
            <ul className="learn">
              {learning.map((l) => (
                <li key={l.name}>
                  {l.name}
                  {l.done === true && <em className="status done">Done</em>}
                  {l.done === false && (
                    <em className="status ongoing">In progress</em>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <div className="panel" data-reveal style={{ "--d": "300ms" }}>
            <h3>Professional interests</h3>
            <ul className="chips">
              {interests.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
