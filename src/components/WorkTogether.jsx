import { profile } from "../data.js";
export default function WorkTogether() {
  return (
    <section className="band-dark">
      <div className="cta" data-reveal>
        <h2>Have a project or opportunity in mind?</h2>
        <p>I'm open to internships, collaborative projects and junior roles in software and front-end development.</p>
        <a className="btn btn-primary" href={`mailto:${profile.email}`}>Email me</a>
      </div>
    </section>);
}
