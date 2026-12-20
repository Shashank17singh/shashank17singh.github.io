const skills = [
  { category: "Programming", items: ["Python", "SQL", "TypeScript", "C++"] },
  { category: "Machine learning and AI", items: ["PyTorch", "scikit-learn", "XGBoost", "SHAP", "ONNX Runtime", "LangGraph", "LangChain"] },
  { category: "Data and databases", items: ["PostgreSQL", "Supabase", "Redis", "Qdrant", "SQLite", "Pandas", "NumPy", "Matplotlib", "Excel"] },
  { category: "Backend and APIs", items: ["FastAPI", "Flask", "Fastify", "REST APIs", "WebSockets", "Celery"] },
  { category: "Web applications", items: ["React", "Next.js", "Streamlit", "Monaco Editor", "Yjs"] },
  { category: "Cloud and development tools", items: ["Docker", "Git", "GitHub Actions", "AWS", "Vercel", "Render", "pytest"] },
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
