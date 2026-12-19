import { nav, profile } from "../data.js";
export default function Footer() {
  return (
    <footer className="footer">
      <div className="content footer-inner">
        <a href="#home" className="logo logo-light">
          <span>Bis</span>Gyi
        </a>
        <ul>
          {nav.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`}>{n.label}</a>
            </li>
          ))}
        </ul>
        <p>
          © {new Date().getFullYear()} {profile.name}. Built with React and CSS.
        </p>
      </div>
    </footer>
  );
}
