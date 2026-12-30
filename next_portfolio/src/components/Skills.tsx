import { Cable, Cloud, Code2, Cpu, Database, GitBranch, Globe, Table } from "lucide-react";

type SkillIconConfig =
  | { kind: "simple"; slug: string; mono?: boolean }
  | { kind: "lucide"; icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }> };

const SKILL_ICONS: Record<string, SkillIconConfig> = {
  FastAPI: { kind: "simple", slug: "fastapi" },
  Flask: { kind: "simple", slug: "flask", mono: true },
  Fastify: { kind: "simple", slug: "fastify", mono: true },
  "REST APIs": { kind: "lucide", icon: Globe },
  WebSockets: { kind: "lucide", icon: Cable },
  Celery: { kind: "simple", slug: "celery" },
  Python: { kind: "simple", slug: "python" },
  SQL: { kind: "lucide", icon: Database },
  TypeScript: { kind: "simple", slug: "typescript" },
  "C++": { kind: "simple", slug: "cplusplus" },
  PyTorch: { kind: "simple", slug: "pytorch" },
  "scikit-learn": { kind: "simple", slug: "scikitlearn" },
  XGBoost: { kind: "lucide", icon: Cpu },
  SHAP: { kind: "lucide", icon: Cpu },
  "ONNX Runtime": { kind: "simple", slug: "onnx" },
  LangGraph: { kind: "lucide", icon: GitBranch },
  LangChain: { kind: "simple", slug: "langchain" },
  React: { kind: "simple", slug: "react" },
  "Next.js": { kind: "simple", slug: "nextdotjs", mono: true },
  Streamlit: { kind: "simple", slug: "streamlit" },
  "Monaco Editor": { kind: "lucide", icon: Code2 },
  Yjs: { kind: "lucide", icon: GitBranch },
  PostgreSQL: { kind: "simple", slug: "postgresql" },
  Supabase: { kind: "simple", slug: "supabase" },
  Redis: { kind: "simple", slug: "redis" },
  Qdrant: { kind: "lucide", icon: Database },
  SQLite: { kind: "simple", slug: "sqlite" },
  pandas: { kind: "simple", slug: "pandas" },
  NumPy: { kind: "simple", slug: "numpy" },
  Matplotlib: { kind: "lucide", icon: Table },
  Excel: { kind: "lucide", icon: Table },
  Docker: { kind: "simple", slug: "docker" },
  Git: { kind: "simple", slug: "git" },
  "GitHub Actions": { kind: "simple", slug: "githubactions" },
  AWS: { kind: "lucide", icon: Cloud },
  Vercel: { kind: "simple", slug: "vercel", mono: true },
  Render: { kind: "simple", slug: "render", mono: true },
  pytest: { kind: "simple", slug: "pytest" },
};

const skills = [
  { category: "Backend and APIs", items: ["FastAPI", "Flask", "Fastify", "REST APIs", "WebSockets", "Celery"] },
  { category: "Programming", items: ["Python", "SQL", "TypeScript", "C++"] },
  { category: "Machine Learning and AI", items: ["PyTorch", "scikit-learn", "XGBoost", "SHAP", "ONNX Runtime", "LangGraph", "LangChain"] },
  { category: "Web Applications", items: ["React", "Next.js", "Streamlit", "Monaco Editor", "Yjs"] },
  { category: "Data and Databases", items: ["PostgreSQL", "Supabase", "Redis", "Qdrant", "SQLite", "pandas", "NumPy", "Matplotlib", "Excel"] },
  { category: "Cloud and Development Tools", items: ["Docker", "Git", "GitHub Actions", "AWS", "Vercel", "Render", "pytest"] },
];

function SkillIcon({ name }: { name: string }) {
  const cfg = SKILL_ICONS[name];
  if (!cfg) return null;
  if (cfg.kind === "lucide") {
    const Icon = cfg.icon;
    return <Icon className="skill-icon" aria-hidden />;
  }
  return (
    <img
      src={`https://cdn.simpleicons.org/${cfg.slug}`}
      alt=""
      width={15}
      height={15}
      className={cfg.mono ? "skill-icon skill-icon--mono" : "skill-icon"}
      loading="lazy"
      aria-hidden="true"
    />
  );
}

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
                {group.items.map((item) => (
                  <li key={item} className="skill-item">
                    <SkillIcon name={item} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
