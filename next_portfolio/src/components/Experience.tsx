const experiences = [
  {
    role: "AI Trainer",
    company: "AfterQuery · Remote",
    duration: "November 2026",
    points: [
      "Authored multimodal STEM prompts requiring visual interpretation and subject knowledge.",
      "Wrote step-by-step golden solutions showing how to approach each problem, and provided reference answers.",
    ],
  },
  {
    role: "AI Trainer",
    company: "Handshake AI Fellowship · Remote",
    duration: "July – October 2026",
    points: [
      "Authored RLHF STEM prompts and reference answers, and wrote step-by-step golden solutions with supporting references.",
      "Evaluated AI-generated responses on generalist and STEM projects against prompt constraints and evaluation rubrics.",
    ],
  },
  {
    role: "LLM Post-Training Intern",
    company: "Ethara AI · Remote",
    duration: "April – May 2026",
    points: [
      "Prepared and annotated data for LLM post-training workflows across generalist and evaluation projects.",
      "Evaluated model responses for accuracy, relevance, completeness, safety and instruction adherence.",
      "Compared text and paired AI-generated image outputs using established evaluation rubrics and provided reasoned preference judgments.",
      "Performed quality assurance checks to maintain annotation consistency.",
    ],
  },
];

const certificates = [
  { name: "AWS Training & Certification", what: "Fundamentals of Machine Learning and Artificial Intelligence", date: "June 2026", href: "https://drive.google.com/file/d/1BIk7_Sc7RUaW5huU4AEgFMzN3jCe4OmH/view" },
  { name: "Samsung Innovation Campus", what: "Artificial Intelligence", date: "October–December 2025", href: "https://drive.google.com/file/d/1ki-rynCThSec0uBKHNF42doLZuCazLy6/view" },
  { name: "NIELIT, Gorakhpur", what: "Industrial Training in Python Programming and Data Science", date: "June–July 2025", href: "https://drive.google.com/file/d/1kk1SUFNe4xAvoG1cc0OdTIEVkdTTp0H2/view" },
];

export function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="head">
          <h2>Experience and Training</h2>
        </div>
        <div className="two-col">
          <div style={{ display: "grid", gap: "var(--space-xl)" }}>
            {experiences.map((exp) => (
              <article key={exp.company}>
                <h3 className="block-title">{exp.role}</h3>
                <p className="muted">{exp.company}</p>
                <p className="when">{exp.duration}</p>
                <ul className="points">
                  {exp.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </article>
            ))}
          </div>
          <div>
            <h3 className="block-title">Certificates</h3>
            <ul className="ruled">
              {certificates.map((cert) => (
                <li key={cert.name} style={{ paddingBlock: "var(--space-md)" }}>
                  <a href={cert.href} target="_blank" rel="noopener noreferrer">{cert.name}</a>
                  <p className="small muted">{cert.what} · {cert.date}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
