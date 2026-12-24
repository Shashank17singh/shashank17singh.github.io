export function About() {
  return (
    <section id="about" className="section section--tight">
      <div className="container statement-row">
        <div>
          <h2>About Me</h2>
        </div>
        <div style={{ display: "grid", gap: "var(--space-md)" }}>
          <p>I’m a final-year B.Tech student in Computer Science and Engineering (AI) at the University of Lucknow. I build backend APIs, real-time web apps, and applied AI tools. I work with Python, TypeScript, and C++.</p>
          <p>I built CodeSync, a real-time collaborative code editor, and Hotseat, a voice-based mock interview app. I also built Agentic Fraud Sentinel to explain fraud predictions and route flagged transactions for analyst review.</p>
          <p>I’m open to graduate roles and internships in backend engineering, full-stack development, and applied AI.</p>
          <div>
            <h3>Education</h3>
            <p>University of Lucknow · B.Tech CSE (AI)<br />October 2023 – June 2027 (expected)</p>
            <p>Einstein Public School, Pratapgarh, Uttar Pradesh<br />Class XII (2022) · Class X (2020)</p>
          </div>
        </div>
      </div>
    </section>
  );
}
