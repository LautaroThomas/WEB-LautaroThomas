import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import TechMarquee from "./components/TechMarquee";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import CommandPalette from "./components/CommandPalette";
import WhatsAppButton from "./components/WhatsAppButton";
import { useReveal } from "./hooks/useReveal";
import { useSmoothScroll } from "./hooks/useSmoothScroll";

export default function App() {
  useSmoothScroll();
  useReveal();

  return (
    <>
      <div className="grain" aria-hidden="true" />
      <Navbar />
      <main>
        <Hero />
        <About />
        <TechMarquee />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
      <CommandPalette />
    </>
  );
}
