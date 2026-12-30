<div align="center">

# Portfolio - Developer Portfolio & RAG Assistant

**A fast, responsive developer portfolio built with Next.js, featuring a RAG-powered AI chatbot that answers questions about my experience and projects**

![Next.js](https://img.shields.io/badge/Next.js-Static%20Site-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-Frontend-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Python](https://img.shields.io/badge/Python-RAG%20Chatbot-3776AB?style=for-the-badge&logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-Backend%20API-009688?style=for-the-badge&logo=fastapi&logoColor=white)
![Render](https://img.shields.io/badge/Render-API%20Host-46E3B7?style=for-the-badge&logo=render&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Live%20Site-222222?style=for-the-badge&logo=githubpages&logoColor=white)

</div>

---

> **Live Deployments:**
> * **Interactive Portfolio:** [shashank17singh.github.io](https://shashank17singh.github.io/)

---

## Verified scope and validation

- **Functional / data scope:** The [selected-project component](next_portfolio/src/components/Projects.tsx) presents 6 projects; [chatbot knowledge](api/portfolio_knowledge.md) distinguishes selected projects from other repositories.
- **Automated validation:** 23 pytest tests passed for chatbot logic ([GitHub Actions run, 2026-12-24](https://github.com/Shashank17singh/shashank17singh.github.io/actions/runs/51624897042), commit `9ac9308`). No measured statement or branch coverage percentage was verified.
- **Measurement limits:** Project-specific figures refer to each linked repository's evaluation or CI evidence. The portfolio itself has no verified end-to-end traffic, latency or availability benchmark.

## Overview

This repository contains the source code for my personal developer portfolio, detailing my engineering experience, technical skills, and six selected open-source projects across applied AI, backend engineering and real-time web applications.

The portfolio is architected as a Next.js single-page application statically exported to GitHub Pages. Continuous Integration and deployment are automated via GitHub Actions on every push to `main`. An integrated Retrieval-Augmented Generation (RAG) assistant, hosted on Render, allows visitors to chat with an AI agent grounded strictly in my verified Resume and project artifacts.

---

## Architecture Overview

```mermaid
graph TD
    subgraph "Frontend (GitHub Pages)"
    A[Visitor] -->|Interacts| B(Next.js Portfolio UI)
    B -->|Ask Question| C[Chat Widget]
    end

    subgraph "Backend API (Render)"
    C -->|POST /chat| D(Flask Server)
    D --> E{System Prompt: Portfolio Context}
    F[(ChromaDB)] -->|Context| E
    E -->|Groq LLM| G[Grounded Answer]
    G -->|Response| C
    end

    subgraph "CI/CD"
    H[Push to main] --> I[GitHub Actions]
    I -->|next build + export| B
    end

    classDef io fill:#f9f0ff,stroke:#8a2be2,stroke-width:2px,color:#000;
    classDef core fill:#e1f5fe,stroke:#0288d1,stroke-width:2px,color:#000;
    classDef logic fill:#e8f5e9,stroke:#388e3c,stroke-width:2px,color:#000;

    class A,B,C,G io;
    class D,F core;
    class E logic;
```

---

## Features

| Feature | Description |
| ------- | ----------- |
| **Responsive Design** | Fluid typography and layout scaling seamlessly across mobile, tablet, and widescreen viewports |
| **Selected Projects** | Six project rows with badges, technical summaries, source repositories and demo links |
| **Responsive Navigation** | Mobile menu, section links and persistent light/dark theme |
| **Light and Dark Themes** | System theme detection and a manual toggle |
| **Grounded AI Assistant** | RAG-backed chatbot providing verifiable answers about technical projects and work experience |
| **Automated Publishing** | Automated GitHub Actions workflow compiling static Next.js assets to GitHub Pages on push |

---

## Technology Stack

| Component | Technology |
| --------- | ---------- |
| Frontend Framework | Next.js 16 (Static Export), React 19, TypeScript |
| Web Hosting | GitHub Pages |
| CI/CD Pipeline | GitHub Actions |
| Backend API | Python 3.11+, Flask |
| LLM Inference | Groq API (`openai/gpt-oss-20b`) |
| Embeddings | Hugging Face (`sentence-transformers/all-MiniLM-L6-v2`) |
| Vector Store | ChromaDB |
| API Hosting | Render |
| Testing & Linting | pytest, ruff, ESLint |

---

## Project Structure

```
shashank17singh.github.io/
├── next_portfolio/         # Next.js frontend application
│   ├── src/app/            # Page, layout and styles
│   ├── src/components/     # Chat widget, projects and navigation
│   └── package.json        # Frontend dependencies
├── api/                    # Flask backend service
│   ├── app.py              # Flask server and /chat endpoint
│   ├── ingest.py           # Document chunker and ChromaDB ingestion pipeline
│   ├── Dockerfile          # Container configuration for Render
│   └── requirements.txt    # Python backend dependencies
├── tests/
│   ├── conftest.py
│   └── test_chat_logic.py  # Unit tests for RAG chat processing
├── .github/workflows/
│   └── deploy.yml          # Automated static export and GitHub Pages deployment
├── render.yaml             # Render infrastructure blueprint
└── README.md
```

---

## Setup and Installation

### Frontend

```bash
cd next_portfolio
npm install
npm run dev
```

The application starts locally at `http://localhost:3000`.

To generate the static production export:

```bash
npm run build
```

Configure the backend URL in `next_portfolio/.env.local`:

```bash
NEXT_PUBLIC_API_URL=http://localhost:5000
```

### Backend (Chatbot API)

```bash
cd api
pip install -r requirements.txt
echo "GROQ_API_KEY=your_api_key_here" > .env
python ingest.py
python app.py
```

The Flask API listens locally at `http://localhost:5000`.

---

## Running the Tests

Execute automated Python backend tests:

```bash
pytest tests/
```

Run static code analysis:

```bash
ruff check .
```

---

## Deployment

- **Frontend:** Automatically built and published to GitHub Pages via `.github/workflows/deploy.yml` on pushes to `main`.
- **Backend:** Packaged via Docker and deployed on Render with scoped CORS origins.

Live production URL: [shashank17singh.github.io](https://shashank17singh.github.io/)

---

## Operational Considerations & Limitations

- **Static Edge Distribution**: The portfolio web client is statically pre-rendered for instant global edge delivery via GitHub Pages; live interactive AI services connect to decoupled microservice APIs.
- **RAG Grounding Invariants**: The chatbot retrieves portfolio knowledge and is instructed to answer only from that context; generated responses can still be imperfect.

---

## Connect with Me

- **LinkedIn**: [Shashank Singh](https://www.linkedin.com/in/shashank17singh/)
- **GitHub**: [@Shashank17singh](https://github.com/Shashank17singh)
- **Email**: [shashanksingh1709@gmail.com](https://mail.google.com/mail/?view=cm&fs=1&to=shashanksingh1709@gmail.com)

---

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.
