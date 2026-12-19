import { projects, profile } from "../data.js";
export default function Projects() {
  return (
    <section id="projects" className="content section">
      <div className="section-head" data-reveal>
        <h2 className="section-title">Projects</h2>
        <p className="muted">
          Personal projects where I plan interfaces, structure and user
          journeys.
        </p>
      </div>
      <div className="project-grid">
        {projects.map((p, i) => (
          <article
            key={p.name}
            className={`project-card tone-${i}`}
            data-reveal
            style={{ "--d": `${i * 120}ms` }}
          >
            <div className="project-art" aria-hidden="true">
              <span>{p.name.charAt(0)}</span>
            </div>
            <div className="project-body">
              <p className="project-kind">
                {p.kind}
                {p.status && (
                  <em className={`status ${p.status.toLowerCase()}`}>
                    {p.status}
                  </em>
                )}
              </p>
              <h3>{p.name}</h3>
              <p className="muted">
                {p.text ??
                  "Details for this project are coming soon. Ask me about it."}
              </p>
              {!p.text && (
                <a
                  className="btn btn-outline"
                  href={`mailto:${profile.email}?subject=Kente%20Pattern%20Generator`}
                >
                  Ask about it
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
