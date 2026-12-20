export function About() {
  return (
    <section id="about" className="section section--tight">
      <div className="container statement-row">
        <div>
          <h2>About me</h2>
          <p className="statement">Applied AI, backend development and real-time software.</p>
        </div>
        <div style={{ display: "grid", gap: "var(--space-md)" }}>
          <p>
            I am a final-year B.Tech Computer Science and Engineering (AI) student at the University of Lucknow, graduating in May 2027.
            I build machine learning systems, APIs, conversational AI tools and collaborative web applications using Python, TypeScript and SQL.
          </p>
          <div>
            <h3>Education</h3>
            <p>University of Lucknow · B.Tech CSE (AI)<br />October 2023 – May 2027 (expected)</p>
            <p>Einstein Public School, Pratapgarh, Uttar Pradesh<br />Class XII (2022) · Class X (2020)</p>
          </div>
        </div>
      </div>
    </section>
  );
}
