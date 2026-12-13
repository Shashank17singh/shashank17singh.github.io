const skills = [
  { category: "Programming", items: ["Python", "TypeScript", "C++", "SQL"] },
  { category: "Backend and databases", items: ["FastAPI", "Fastify", "PostgreSQL", "Redis", "REST APIs", "WebSockets"] },
  { category: "Web development", items: ["React", "Next.js", "Monaco Editor", "Yjs", "Streamlit"] },
  { category: "Machine learning and AI", items: ["XGBoost", "scikit-learn", "SHAP", "LangGraph", "Whisper", "Groq"] },
  { category: "Development tools", items: ["Docker", "Git", "GitHub Actions", "pytest"] },
  { category: "Systems and networking", items: ["C++17", "Multithreading", "libpcap", "TCP/UDP", "TLS/SNI"] },
];

export function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="head">
          <h2>What I build with</h2>
        </div>
        <ul className="rows">
          {skills.map((group) => (
            <li key={group.category}>
              <h3>{group.category}</h3>
              <ul className="inline-list">
                {group.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
