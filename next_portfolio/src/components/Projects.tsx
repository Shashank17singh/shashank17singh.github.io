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
    title: "CodeSync",
    description: "Collaborative IDE with Yjs editing, live cursors and sandboxed code execution. One 20-second local in-memory test with 500 simulated users at 1 edit/s each recorded 39 ms p95 latency and all expected updates delivered.",
    tech: ["React", "TypeScript", "Yjs", "Fastify", "Neon Postgres", "Redis", "gVisor"],
    github: "https://github.com/Shashank17singh/CodeSync",
    demo: "https://codesync-team.vercel.app/guest",
    demoLabel: "Guest Demo",
    live: true,
  },
  {
    title: "Agentic Fraud Sentinel",
    description: "Explainable XGBoost fraud detection on 590,540 IEEE-CIS transactions: 0.8875 ROC-AUC on 118,108 chronologically held-out transactions, with 54.8% precision and 47.2% recall at the validation-selected threshold. SHAP and LangGraph support analyst review.",
    tech: ["Python", "XGBoost", "LangGraph", "SHAP", "FastAPI", "Docker"],
    github: "https://github.com/Shashank17singh/Agentic-Fraud-Sentinel",
    demo: "https://agentic-fraud-sentinel.streamlit.app/",
    live: true,
  },
  {
    title: "Hotseat",
    description: "Voice-based mock interviews with Resume-based questions, adaptive follow-ups and scored feedback. Includes 7 company practice tracks and 84 original scenarios; 348 unit and 122 browser tests passed in CI.",
    tech: ["Next.js", "TypeScript", "Groq", "Whisper"],
    github: "https://github.com/Shashank17singh/Hotseat",
    demo: "https://hotseat-black-chi.vercel.app/",
    live: true,
  },
  {
    title: "TruthLens",
    description: "AI-content detection across images, audio and text. The configured image model recorded 0.981 ROC-AUC on 9,910 GenImage test images, dropping to 0.906 on a set including unseen BigGAN. Scores are signals, not proof. Try Instant Demo.",
    tech: ["PyTorch", "ONNX Runtime", "FastAPI", "React", "TypeScript", "Celery"],
    github: "https://github.com/Shashank17singh/TruthLens",
    demo: "https://truthlens-forensic.vercel.app/",
    live: true,
  },
  {
    title: "CampusMind",
    description: "Multi-agent academic assistant with cited RAG answers, hybrid search, study planning and summarization. The evaluation corpus catalogue lists 34 public university document sources; 1,234 backend and 34 frontend tests passed in CI. Retrieval quality is not yet independently validated.",
    tech: ["Python", "FastAPI", "LangGraph", "React", "Supabase", "Qdrant"],
    github: "https://github.com/Shashank17singh/CampusMind",
    demo: "https://campusmind-uol.vercel.app/demo",
    demoLabel: "Guest Demo",
    live: true,
  },
  {
    title: "Learning Analytics Engine",
    description: "AI-assisted assessments and cohort analytics with Supabase PostgreSQL. Includes 13 company practice profiles and no-AI daily aptitude drills across 4 skills; 154 automated tests passed in CI.",
    tech: ["Python", "Streamlit", "Supabase", "PostgreSQL", "Pandas", "scikit-learn"],
    github: "https://github.com/Shashank17singh/Learning-Analytics-Engine",
    demo: "https://learning-analytics-engine.streamlit.app/?demo=1",
    demoLabel: "Guest Demo",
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
  Hotseat: (
    <svg width="22" height="22" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="32" height="32" rx="7" fill="#24130f" />
      <rect x="0.75" y="0.75" width="30.5" height="30.5" rx="6.25" stroke="rgba(251,146,60,0.25)" strokeWidth="1.5" />
      <rect x="13" y="6" width="6" height="14" rx="3" stroke="#fb923c" strokeWidth="2" />
      <path d="M10 13V17A6 6 0 0 0 22 17V13M16 23V26M12 26H20" stroke="#fb923c" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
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
          <h2>Selected Projects</h2>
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
                      aria-label={`${project.demoLabel ?? "Live Demo"} for ${project.title}`}
                    >
                      {project.demoLabel ?? "Live Demo"}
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
