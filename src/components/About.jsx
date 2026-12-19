import photo from "../assets/bismark.webp";
import { profile } from "../data.js";
export default function About() {
  return (
    <section id="about" className="content about-card" data-reveal>
      <div className="about-photo">
        <img src={photo} alt="" loading="lazy" />
        <p className="about-badge"><strong>{profile.name}</strong><span>Aspiring Software Developer</span></p>
      </div>
      <div className="about-text">
        <h2>I'm learning to build software people find easy to use.</h2>
        <p>I study Computer Science at Ghana Communication Technology University, with a growing focus on{" "}
          <span className="hl">software development, web technologies and user-centred design</span>.</p>
        <p>I'm building practical experience through academic and personal projects, from web application
          interfaces to a multi-service platform concept. I want to create useful, accessible software,
          keep sharpening my problem-solving, and learn through collaborative, project-based work.</p>
        <a className="btn btn-ghost" href="#journey">My experience</a>
      </div>
    </section>);
}
