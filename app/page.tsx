import Nav from "@/components/Nav";
import SectionRail from "@/components/SectionRail";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
// Achievements section is on hold for now; component is kept as is for later use.
// import Achievements from "@/components/Achievements";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import EmbeddingField from "@/components/EmbeddingField";
import ScrollToTop from "@/components/ScrollToTop";

export default function Home() {
  return (
    <div className="grain relative">
      {/* Fixed to the viewport so the retrieval field stays put behind every section as you scroll. */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <EmbeddingField />
        <div className="absolute inset-0 bg-ink-900/60" />
      </div>

      <Nav />
      <SectionRail />
      <main>
        <Hero />
        <About />
        <Services />
        <Projects />
        <Skills />
        {/* <Achievements /> */}
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}
