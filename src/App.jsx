import NavBar from "./components/NavBar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Skills from "./components/Skills.jsx";
import Projects from "./components/Projects.jsx";
import Journey from "./components/Journey.jsx";
import WorkTogether from "./components/WorkTogether.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import useScrollReveal from "./hooks/useScrollReveal.js";
export default function App() {
  useScrollReveal();
  return (
    <>
      <NavBar />
      <main>
        <div className="hero-wrap">
          <Hero />
          <About />
        </div>
        <Skills />
        <Projects />
        <Journey />
        <WorkTogether />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
