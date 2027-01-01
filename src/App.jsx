import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Experience from "./components/Experience.jsx";
import Skills from "./components/Skills.jsx";
import Projects from "./components/Projects.jsx";
import Education from "./components/Education.jsx";
import Certifications from "./components/Certifications.jsx";
import Publications from "./components/Publications.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import { SmoothCursor } from "@/components/ui/smooth-cursor";
import SiteBackground from "./components/SiteBackground.jsx";

export default function App() {
  return (
    <div className="relative isolate min-h-screen">
      <SiteBackground />
      <div className="smooth-cursor-layer" aria-hidden="true">
        <SmoothCursor />
      </div>
      <a href="#main-content" className="sr-only rounded-md bg-black p-3 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100]">Skip to content</a>
      <main id="main-content" className="relative z-10">
        <Hero />
        <div className="flow-root" data-background-content>
          <About />
          <Experience />
          <Skills />
          <Projects />
          <Education />
          <Certifications />
          <Publications />
          <Contact />
        </div>
      </main>
      <Footer />
    </div>
  );
}
