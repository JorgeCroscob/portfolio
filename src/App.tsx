import ParticlesBackground from "./components/ParticlesBackground";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Certifications from "./sections/Certifications";
import Contact from "./sections/Contact";

export default function App() {
  return (
    <>
      <ParticlesBackground />
      <main className="container">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Certifications />
        <Contact />
      </main>
      <footer className="footer">
        Feito com React + tsparticles • {new Date().getFullYear()}
      </footer>
    </>
  );
}
