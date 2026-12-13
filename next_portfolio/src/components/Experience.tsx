const experiences = [
  {
    role: "AI Trainer",
    company: "AfterQuery, Handshake AI Fellowship, Ethara AI, remote",
    duration: "Apr to Nov 2026",
    points: [
      "AfterQuery (Nov 2026): wrote image-based problems for a STEM project and prepared worked derivations and reference answers.",
      "Handshake AI Fellowship (Oct 2026): created prompts, reference answers, and worked solutions for STEM projects, and evaluated AI-generated responses on generalist projects.",
      "Ethara AI (Apr to May 2026): compared AI-generated image pairs against shared prompts and multiple quality criteria on a generalist project.",
    ],
    tech: ["AI evaluation", "STEM problem writing"],
  },
];

const certificates = [
  { name: "AWS Academy", what: "Fundamentals of Machine Learning and Artificial Intelligence", date: "June 2026", href: "https://drive.google.com/file/d/1BIk7_Sc7RUaW5huU4AEgFMzN3jCe4OmH/view" },
  { name: "Samsung Innovation Campus", what: "Artificial Intelligence", date: "December 2025", href: "https://drive.google.com/file/d/1ki-rynCThSec0uBKHNF42doLZuCazLy6/view" },
  { name: "NIELIT, Gorakhpur", what: "Industrial Training in Python Programming and Data Science", date: "June–July 2025", href: "https://drive.google.com/file/d/1kk1SUFNe4xAvoG1cc0OdTIEVkdTTp0H2/view" },
];

export function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="head">
          <h2>Experience and training</h2>
        </div>
        <div className="two-col">
          <div>
            {experiences.map((exp) => (
              <article key={exp.role}>
                <h3 className="block-title">{exp.role}</h3>
                <p className="muted">{exp.company}</p>
                <p className="when">{exp.duration}</p>
                <ul className="points">
                  {exp.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
                <p className="small muted" style={{ marginTop: "var(--space-md)" }}>{exp.tech.join(", ")}</p>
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
