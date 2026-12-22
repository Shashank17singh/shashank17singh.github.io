const skills = [
  { category: "Backend and APIs", items: ["FastAPI", "Flask", "Fastify", "REST APIs", "WebSockets", "Celery"] },
  { category: "Programming", items: ["Python", "SQL", "TypeScript", "C++"] },
  { category: "Machine Learning and AI", items: ["PyTorch", "scikit-learn", "XGBoost", "SHAP", "ONNX Runtime", "LangGraph", "LangChain"] },
  { category: "Web Applications", items: ["React", "Next.js", "Streamlit", "Monaco Editor", "Yjs"] },
  { category: "Data and Databases", items: ["PostgreSQL", "Supabase", "Redis", "Qdrant", "SQLite", "pandas", "NumPy", "Matplotlib", "Excel"] },
  { category: "Cloud and Development Tools", items: ["Docker", "Git", "GitHub Actions", "AWS", "Vercel", "Render", "pytest"] },
];

export function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="head">
          <h2>Technical Skills</h2>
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
