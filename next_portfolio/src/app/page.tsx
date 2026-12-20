import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Contact } from "@/components/Contact";
import { Chatbot } from "@/components/Chatbot";

const EMAIL = "https://mail.google.com/mail/?view=cm&fs=1&to=shashanksingh1709@gmail.com";

export default function Home() {
  return (
    <>
      <main id="main">
        <section id="hero" className="hero">
          <div className="container hero__grid">
            <div className="hero__text">
              <h1>Shashank Singh</h1>
              <p className="lead">Final-year CS student. I build C++ engines, Python backends and applied AI tools.</p>
              <div className="actions">
                <a href="#projects" className="btn btn--primary">View work</a>
                <a href={EMAIL} target="_blank" rel="noopener noreferrer" className="btn">Contact me</a>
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
            <li><a href={EMAIL} target="_blank" rel="noopener noreferrer">Email</a></li>
            <li><a href="tel:+917905851722">Phone</a></li>
          </ul>
        </div>
      </footer>
      <Chatbot />
    </>
  );
}
