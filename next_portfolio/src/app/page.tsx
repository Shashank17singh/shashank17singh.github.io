import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Contact } from "@/components/Contact";
import { Chatbot } from "@/components/Chatbot";

const EMAIL = "mailto:shashanksingh1709@gmail.com";

export default function Home() {
  return (
    <>
      <main id="main">
        <section id="hero" className="hero">
          <div className="container hero__grid">
            <div className="hero__text">
              <h1>Shashank Singh</h1>
              <p className="lead">Final-year B.Tech CSE (AI) student building applied AI, data-driven backends and real-time applications.</p>
              <div className="actions">
                <a href="#projects" className="btn btn--primary">View work</a>
                <a href="https://drive.google.com/file/d/11gQvjD-2AcimDXsaDe0kD3SA_xHDAXK7/view" target="_blank" rel="noopener noreferrer" className="btn">View résumé</a>
              </div>
            </div>
            <figure className="shot">
              <div className="shot__frame" data-slot="hero" data-kind="product" data-alt="TruthLens forensic platform with multi-modal inspection and explainability evidence">
                <img
                  src="/work/truthlens.png"
                  width={2880}
                  height={1800}
                  alt="TruthLens forensic platform showing deepfake detection results and explainability evidence"
                  fetchPriority="high"
                />
              </div>
              <figcaption className="caption">TruthLens, live on Vercel: multi-modal deepfake detection with explainability and signed audit reports.</figcaption>
            </figure>
          </div>
        </section>

        <Projects />
        <About />
        <Skills />
        <Experience />
        <Contact />
      </main>

      <footer className="colophon">
        <div className="container">
          <p suppressHydrationWarning>
            © {new Date().getFullYear()} Shashank Singh
          </p>
          <ul style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-md) var(--space-lg)" }}>
            <li><a href="https://github.com/Shashank17singh" target="_blank" rel="noopener noreferrer">GitHub</a></li>
            <li><a href="https://linkedin.com/in/shashank17singh" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            <li><a href="https://codolio.com/profile/Shashank17singh" target="_blank" rel="noopener noreferrer">Codolio</a></li>
            <li><a href="https://leetcode.com/u/Shashank17singh/" target="_blank" rel="noopener noreferrer">LeetCode</a></li>
            <li><a href={EMAIL}>Email</a></li>
            <li><a href="tel:+917905851722">Phone</a></li>
          </ul>
        </div>
      </footer>
      <Chatbot />
    </>
  );
}
