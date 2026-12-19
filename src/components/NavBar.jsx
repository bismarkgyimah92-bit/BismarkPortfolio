import { useEffect, useState } from "react";
import { nav } from "../data.js";
import "../styles/navbar.css";
export default function NavBar() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const WhatsappLink = "https://wa.me/+233559487829";
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    nav.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);
  return (
    <header className={`navbar${scrolled ? " is-scrolled" : ""}`}>
      <div className="content navbar-inner">
        <a
          href="#home"
          className="logo"
          aria-label="Bismark Gyimah, back to top"
        >
          <span>Bis</span>Gyi
        </a>
        <button
          className="menu-btn"
          aria-expanded={open}
          aria-controls="nav-menu"
          onClick={() => setOpen(!open)}
        >
          <span className="sr-only">Menu</span>
          <i />
          <i />
          <i />
        </button>
        <nav id="nav-menu" className={open ? "open" : ""}>
          <ul>
            {nav.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  className={active === n.id ? "active" : ""}
                  aria-current={active === n.id ? "true" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a className="btn btn-primary nav-cta" href={WhatsappLink}>
          Contact me
        </a>
      </div>
    </header>
  );
}
