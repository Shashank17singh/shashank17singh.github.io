type Project = {
  title: string;
  description: string;
  tech: string[];
  github: string;
  demo: string | null;
  demoLabel?: string;
  live: boolean;
};

const projects: Project[] = [
  {
    title: "Agentic Fraud Sentinel",
    description: "Card fraud detection trained on 590,540 IEEE-CIS transactions. Achieved 0.8875 ROC-AUC on a chronological holdout, with SHAP explanations, LangGraph analyst review and live monitoring. Includes news screening.",
    tech: ["Python", "XGBoost", "LangGraph", "SHAP", "FastAPI", "Docker"],
    github: "https://github.com/Shashank17singh/Agentic-Fraud-Sentinel",
    demo: "https://agentic-fraud-sentinel.streamlit.app/",
    live: true,
  },
  {
    title: "TruthLens",
    description: "Multimodal AI-content detection for images, audio and text, with Grad-CAM and frequency analysis, ONNX inference and tamper-evident PDF reports. Use Instant Demo to explore without signing up.",
    tech: ["PyTorch", "ONNX Runtime", "FastAPI", "React", "TypeScript", "Celery"],
    github: "https://github.com/Shashank17singh/TruthLens",
    demo: "https://truthlens-forensic.vercel.app/",
    live: true,
  },
  {
    title: "CodeSync",
    description: "A browser-based collaborative IDE with conflict-free Yjs editing, live cursors, offline reconnection, version history, AI review, sandboxed code execution and an online judge.",
    tech: ["React", "TypeScript", "Yjs", "Fastify", "Neon Postgres", "Redis", "gVisor"],
    github: "https://github.com/Shashank17singh/CodeSync",
    demo: "https://codesync-team.vercel.app/guest",
    demoLabel: "Guest demo",
    live: true,
  },
  {
    title: "CampusMind",
    description: "A multi-agent academic assistant for university documents with cited RAG answers, hybrid search, study planning, reminders and document summarization. Explore the sample course in guest mode.",
    tech: ["Python", "FastAPI", "LangGraph", "React", "Supabase", "Qdrant"],
    github: "https://github.com/Shashank17singh/CampusMind",
    demo: "https://campusmind-uol.vercel.app/demo",
    demoLabel: "Guest demo",
    live: true,
  },
  {
    title: "Learning Analytics Engine",
    description: "AI-assisted assessments, company-specific placement practice and cohort analytics. Stores quiz telemetry in Supabase PostgreSQL and analyzes scores, timing and mastery with Pandas and scikit-learn.",
    tech: ["Python", "Streamlit", "Supabase", "PostgreSQL", "Pandas", "scikit-learn"],
    github: "https://github.com/Shashank17singh/Learning-Analytics-Engine",
    demo: "https://learning-analytics-engine.streamlit.app/?demo=1",
    demoLabel: "Guest demo",
    live: true,
  },
];

const PROJECT_ICONS: Record<string, React.ReactNode> = {
  "Agentic Fraud Sentinel": (
    <svg width="22" height="22" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="32" height="32" rx="7" fill="#0d0d0f" />
      <rect x="0.75" y="0.75" width="30.5" height="30.5" rx="6.25" stroke="rgba(239,68,68,0.25)" strokeWidth="1.5" />
      <rect x="6.5" y="10" width="19" height="12.5" rx="2" stroke="#ef4444" strokeWidth="2" />
      <path d="M6.5 14H25.5" stroke="#ef4444" strokeWidth="2" />
      <path d="M10 19H14" stroke="rgba(255,255,255,0.5)" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
  TruthLens: (
    <svg width="22" height="22" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="32" height="32" rx="7" fill="#0b1120" />
      <rect x="0.75" y="0.75" width="30.5" height="30.5" rx="6.25" stroke="rgba(56,189,248,0.25)" strokeWidth="1.5" />
      <path d="M16 6.5L8.5 10V15.5C8.5 20.5 11.8 24.8 16 26C20.2 24.8 23.5 20.5 23.5 15.5V10L16 6.5Z" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12.5 15.5L15 18L20 13" stroke="#10b981" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  CodeSync: (
    <svg width="22" height="22" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="32" height="32" rx="7" fill="#1c1a17" />
      <rect x="0.75" y="0.75" width="30.5" height="30.5" rx="6.25" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5" />
      <path d="M11 10L5.5 16L11 22M21 10L26.5 16L21 22M18 9L14 23" stroke="#d29a3c" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  CampusMind: (
    <svg width="22" height="22" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="32" height="32" rx="7" fill="#141020" />
      <rect x="0.75" y="0.75" width="30.5" height="30.5" rx="6.25" stroke="rgba(167,139,250,0.25)" strokeWidth="1.5" />
      <path d="M6.5 12L16 7.5L25.5 12L16 16.5L6.5 12Z" stroke="#a78bfa" strokeWidth="2" strokeLinejoin="round" />
      <path d="M10 14V20C13.5 23 18.5 23 22 20V14M25.5 12V19" stroke="#a78bfa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  "Learning Analytics Engine": (
    <svg width="22" height="22" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="32" height="32" rx="7" fill="#0b1920" />
      <rect x="0.75" y="0.75" width="30.5" height="30.5" rx="6.25" stroke="rgba(45,212,191,0.25)" strokeWidth="1.5" />
      <path d="M7.5 7.5V24.5H25" stroke="#2dd4bf" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="11" y="17" width="3.5" height="4.5" rx="0.7" fill="#2dd4bf" />
      <rect x="16" y="12.5" width="3.5" height="9" rx="0.7" fill="#2dd4bf" />
      <rect x="21" y="8" width="3.5" height="13.5" rx="0.7" fill="#2dd4bf" />
    </svg>
  ),
};

export function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="head">
          <h2>Selected projects</h2>
        </div>

        <ul className="ruled">
          {projects.map((project) => (
            <li key={project.title} className="work-row">
              <h3 className="work-row__title">
                {PROJECT_ICONS[project.title] && (
                  <span className="project-badge" aria-hidden="true">{PROJECT_ICONS[project.title]}</span>
                )}
                <a href={project.github} target="_blank" rel="noopener noreferrer">{project.title}</a>
              </h3>
              <div>
                <p className="work-row__what">{project.description}{project.title === "TruthLens" && <> If the model host is asleep, <a href="https://huggingface.co/spaces/shashank17singh/TruthLens" target="_blank" rel="noopener noreferrer">wake it here</a> before retrying.</>}</p>
                <p className="work-row__stack">{project.tech.join(", ")}</p>
              </div>
              <div className="work-row__side">
                <span className={project.live ? "tag tag--in" : "tag tag--out"}>{project.live ? "Live" : "Source"}</span>
                <div className="work-row__links">
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.demoLabel ?? "Live demo"} for ${project.title}`}
                    >
                      {project.demoLabel ?? "Live demo"}
                    </a>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
