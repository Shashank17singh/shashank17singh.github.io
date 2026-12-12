const experiences = [
  {
    role: "AI Trainer",
    company: "Handshake AI Fellowship, AfterQuery, Outlier, Ethara AI, remote",
    duration: "Apr to Nov 2026",
    points: [
      "Handshake AI Fellowship (Jul to Oct 2026): created STEM prompts and provided answers, detailed golden solutions, and supporting references. Evaluated AI-generated responses on generalist projects.",
      "AfterQuery (Nov 2026): wrote image-grounded STEM problems with worked derivations and ground truth.",
      "Outlier (Aug to Sep 2026): compared paired AI-generated audio answers to a prompt on multiple quality criteria.",
      "Ethara AI (Apr to May 2026): compared paired AI-generated images for a prompt on multiple quality criteria.",
    ],
    tech: ["AI evaluation", "STEM problem writing"],
  },
];

const certificates = [
  { name: "Samsung Innovation Campus", what: "Artificial Intelligence certificate", href: "https://github.com/Shashank17singh/SIC-Project/blob/master/SIC%20Certificate.pdf" },
  { name: "NIELIT, Gorakhpur", what: "Industrial Training in Python Programming and Data Science", href: "https://drive.google.com/file/d/1kk1SUFNe4xAvoG1cc0OdTIEVkdTTp0H2/view" },
  { name: "AWS Academy", what: "Fundamentals of ML and AI", href: "https://drive.google.com/file/d/1BIk7_Sc7RUaW5huU4AEgFMzN3jCe4OmH/view?usp=sharing" },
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
                  <p className="small muted">{cert.what}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
