# Shashank Singh Portfolio Knowledge

## Profile

Shashank Singh’s headline is “Backend Development & Applied AI | System Design.” He is a final-year B.Tech student in Computer Science and Engineering (AI) at the University of Lucknow, with expected graduation in June 2027. He builds backend APIs, real-time web apps, and applied AI tools using Python, TypeScript, and C++. His projects include CodeSync, a real-time collaborative code editor, Hotseat, a voice-based mock interview app, and Agentic Fraud Sentinel, which explains fraud predictions and routes flagged transactions for analyst review. He is open to graduate roles and internships in backend engineering, full-stack development, and applied AI.

## Education and Training

Shashank is pursuing B.Tech Computer Science (Artificial Intelligence) at the University of Lucknow, with expected graduation in June 2027. He began B.Tech in October 2023. He completed Class X in 2020 and Class XII in 2022 at Einstein Public School in Pratapgarh, Uttar Pradesh. He completed a 60-hour NIELIT Gorakhpur industrial training in Python, NumPy, Pandas, Matplotlib, and introductory machine learning from June to July 2025. His credentials include AWS Training & Certification Fundamentals of Machine Learning and Artificial Intelligence (June 2026), Samsung Innovation Campus Artificial Intelligence (October–December 2025), and NIELIT industrial training in Python programming and data science (June–July 2025).

## Experience

Shashank worked remotely on AI training and evaluation projects between April and November 2026. At Handshake AI Fellowship (July to October 2026), he was an AI Trainer. He authored RLHF STEM prompts and reference answers, wrote step-by-step golden solutions with supporting references, and evaluated AI-generated responses on generalist and STEM projects against prompt constraints and evaluation rubrics. His skills for this role were Prompt Engineering, Model Evaluation, Technical Writing, and Reinforcement Learning Human Feedback (RLHF). At AfterQuery (November 2026), he was an AI Trainer. He authored image-based STEM problems, wrote step-by-step golden solutions showing how to approach them, and provided reference answers. His skills for this role were Prompt Engineering and Technical Writing. At Ethara AI (April to May 2026), he worked as an LLM Post-Training Intern on generalist and evaluation projects. He prepared and annotated data for LLM post-training workflows across generalist and evaluation projects. He evaluated model responses for accuracy, relevance, completeness, safety and instruction adherence. He compared text and paired AI-generated image outputs using established evaluation rubrics and provided reasoned preference judgments. He performed quality assurance checks to maintain annotation consistency.

## Skills

Programming: Python, SQL, TypeScript, C++. Machine learning and AI: PyTorch, scikit-learn, XGBoost, SHAP, ONNX Runtime, LangGraph, LangChain. Data: PostgreSQL, Supabase, Redis, Qdrant, SQLite, Pandas, NumPy, Matplotlib and Excel. Backend and APIs: FastAPI, Flask, Fastify, REST APIs, WebSockets and Celery. Web: React, Next.js, Streamlit, Monaco and Yjs. Tools: Docker, Git, GitHub Actions, AWS, Vercel, Render and pytest.

## Projects Summary

His portfolio features six selected projects: CodeSync, Agentic Fraud Sentinel, Hotseat, TruthLens, CampusMind, and Learning Analytics Engine. CodeSync, CampusMind and Learning Analytics Engine have guest demos that visitors can use without signing in. Other projects listed below are additional GitHub repositories, not featured projects on the portfolio.
- Code Sentinel (Evidence-based integrity triage system for coding assessments)
- PatchPilot (AI-assisted C and C++ bug fixing with diff approval and build and test verification)
- Customer Churn Prediction (Interactive telecom churn predictor with an ANN classifier)
- DPI Engine (Deep packet inspection in C++)
- Your Own AI Vector Database (Local RAG pipeline & HNSW/KD-Tree)
- UPI Mesh (Offline-first FastAPI transaction backend)
- Restaurant Agent (Stateful AI ordering system)
- YouTube Scrapper (Multi-playlist RAG system)
- Agentic JobHunt (Automated job discovery)
- Hire Me AI (Resume parsing and recruiter chatbot)
- Conversational RAG Chatbot (Multi-turn PDF chat)
- AI Resume Screener (Automated Resume scoring)
- Home Price Suite (End-to-end ML REST API)
- SolarWind Forecaster (Geomagnetic storm forecasting from NASA and NOAA data)
- Sports Person Classifier (Computer vision classification)
- Posture Checker (MediaPipe real-time pose estimation)
- House Price Predictor (Random Forest regression for property prices)

## Hotseat

Hotseat is a spoken mock interview built with Next.js and TypeScript. It reads your Resume, asks questions built from it, follows up on your answers, and generates scored reports with delivery metrics. Speech is transcribed with Whisper and the questions run on Groq. It includes 7 company practice tracks with 12 original scenarios each (84 total) and 15-question practice rounds. GitHub Actions on 24 December 2026 recorded 348 unit tests and 122 Playwright browser tests passing; these are test results, not hiring-outcome metrics. GitHub: https://github.com/Shashank17singh/Hotseat. Live demo: https://hotseat-black-chi.vercel.app/.

## CodeSync

CodeSync is a browser code editor where a whole room types in one file at once, with live cursors, chat, history, sandboxed code runs, and an online judge. It is built with React, TypeScript, Yjs, Fastify, PostgreSQL, Redis, and gVisor for the sandbox. A single 20-second local in-memory load-test run with 500 simulated users in 10 rooms at 1 edit/s each recorded 39 ms p95 collaboration latency and all 470,498 expected deliveries. Redis and PostgreSQL were represented by in-memory stand-ins; this is not a production benchmark. GitHub: https://github.com/Shashank17singh/CodeSync. Visitors can [create or join a guest room](https://codesync-team.vercel.app/guest) without signing in.

## CampusMind

CampusMind is an academic AI assistant and RAG platform built around University of Lucknow public documents. The evaluation manifest catalogues 34 document sources and 67 unverified draft questions. On 18 December 2026, CI recorded 1,234 backend tests passed (1 skipped, 2 deselected; non-model selection) and 34 frontend tests passed. Synthetic retrieval smoke scores are not validated results. It answers questions from official university documents with citations, and plans study schedules and reminders through specialized LangGraph agents. Built with Python, FastAPI, LangGraph, React, Supabase PostgreSQL 17 (pgvector), and Qdrant. GitHub: https://github.com/Shashank17singh/CampusMind. Visitors can try the sample course chat and planner in the [guest demo](https://campusmind-uol.vercel.app/demo).

## DPI Engine

DPI Engine is a C++17 deep packet inspection engine that analyzes PCAP captures, reconstructs TCP and UDP flows, classifies traffic using TLS SNI and HTTP Host inspection, and supports configurable blocking rules. A CTest extractor target passed in CI; no measured packet throughput or classification accuracy is claimed. GitHub: https://github.com/Shashank17singh/DPI-Engine.

## Your Own AI Vector Database

Your Own AI is a C++ vector database with HNSW, KD-Tree, and brute-force search, plus an Ollama-backed local RAG pipeline, REST API, runtime comparison endpoint, and a PCA visualization. A CTest vector-engine target passed in CI; no recorded latency or throughput result is available. GitHub: https://github.com/Shashank17singh/Your-Own-AI.

## UPI Mesh

UPI Mesh is an offline-first FastAPI backend for UPI-style transactions using RSA-2048 and AES-256-GCM cryptography, a simulated Bluetooth mesh network, and ciphertext-hash idempotency. The API defines 9 application routes under /api/, and 39 pytest tests passed in the Python 3.12 CI job on 18 December 2026. No live payment capacity is claimed. GitHub: https://github.com/Shashank17singh/UPI-Mesh. Live demo: https://upi-mesh.duckdns.org/.

## TruthLens

TruthLens is a multimodal AI detection and forensic analysis platform. Detection scores are signals, not proof of manipulation or authorship. It analyzes images, speech and text using models including ConvNeXt/DCT, wav2vec 2.0 and a RoBERTa/statistics ensemble, with explainability tools such as Grad-CAM heatmaps and frequency spectra. The configured image v2.0.0 model recorded 0.981 ROC-AUC on 9,910 GenImage test images and 0.906 on 10,500 samples including unseen BigGAN. Configured wav2vec2 v1.0.0 recorded 0.960 ROC-AUC on 61,406 clips including unseen attack types. These are saved offline evaluation results. The text detector can falsely flag non-native writing. Built with PyTorch, ONNX Runtime (CPU-first inference), FastAPI, Celery, React 18, and a Manifest V3 Chrome extension. It generates cryptographically tamper-evident PDF reports verifiable via HMAC-SHA256 signatures and public QR code endpoints. GitHub: https://github.com/Shashank17singh/TruthLens. Live demo: https://truthlens-forensic.vercel.app/. Select Instant Demo to explore without a shared login.

## Learning Analytics Engine

Learning Analytics Engine generates practice assessments from topics and extracted PDF text using Gemini, OpenAI, Groq or Anthropic. It has timed placement practice for 13 company profiles, 6 company practice modes, and no-AI daily drills across 4 aptitude skills, with cohort dashboards and Supabase PostgreSQL telemetry. CI on 24 December 2026 recorded 154 passing pytest tests; no real student-population size or predictive accuracy is claimed. GitHub: https://github.com/Shashank17singh/Learning-Analytics-Engine. The [guest demo](https://learning-analytics-engine.streamlit.app/?demo=1) shows sample cohort results and includes a practice question.

## Restaurant Agent

Restaurant Agent is a stateful AI restaurant-ordering simulation with a 5-node LangGraph flow, Groq, FastAPI, Pydantic tool calling, multi-turn memory, and a Streamlit frontend. CI recorded 10 passing tests and 3 skipped. GitHub: https://github.com/Shashank17singh/Restaurant-Agent. Live demo: https://restaurants-agents.streamlit.app/.

## YouTube Scrapper

YouTube Scrapper imports public videos and playlists, generates approximate timestamped transcripts with Gemini, and answers from the imported content. An optional pre-indexed lecture collection uses faster-whisper and Qdrant separately. CI recorded 38 passing tests; the 4 refusal-check evaluation entries are not a completed retrieval benchmark. GitHub: https://github.com/Shashank17singh/Youtube-Scrapper. Live demo: https://youtubescrapper-mb60.onrender.com/.

## Agentic JobHunt

Agentic JobHunt automates job discovery through 3 ATS integrations (Greenhouse, Lever and Ashby), with 18 configured company boards, deterministic filtering, and two-stage LLM Resume matching. CI recorded 62 passing tests; configured boards are not live vacancy counts. GitHub: https://github.com/Shashank17singh/JobHunt.

## Hire Me AI

Hire Me AI is a FastAPI application that parses PDF Resume files into Pydantic schemas and provides a Groq-powered, Resume-grounded recruiter chatbot. It implements 3 app routes and CI recorded 13 passing tests. GitHub: https://github.com/Shashank17singh/Hire-Me-AI. Live demo: https://hiremeai-dn64.onrender.com/.

## Agentic Fraud Sentinel

Agentic Fraud Sentinel is a card fraud-detection system developed using the IEEE-CIS dataset of 590,540 transactions. An Optuna-tuned XGBoost model with a chronological split and SMOTE on training rows scores 0.8875 ROC-AUC and 0.5110 PR-AUC on 118,108 chronologically held-out test transactions, catching 47% of fraud at 55% precision. A LangGraph workflow explains each score with SHAP, applies policy rules and pauses risky cases for an analyst to approve or deny. The FastAPI service tracks drift, latency and live precision and recall from outcome feedback; replaying 1,000 real labelled transactions gave 50% precision and 40% recall. The dashboard also includes a TF-IDF/logistic-regression news screener that evaluates writing style, not factual truth. GitHub: https://github.com/Shashank17singh/Agentic-Fraud-Sentinel. Live demo: https://agentic-fraud-sentinel.streamlit.app/.

## Conversational RAG Chatbot

Conversational RAG Chatbot is a multi-turn PDF chat application using Streamlit, LangChain, Groq, and ChromaDB. CI recorded 8 passing tests; no fixed evaluation corpus or measured response latency is claimed. GitHub: https://github.com/Shashank17singh/Conversational-RAG-Chatbot. Live demo: https://conversational-rag-chatbot-pdf.streamlit.app/.

## AI Resume Screener

AI Resume Screener is a Streamlit application for automated Resume scoring and skill-gap analysis with Pydantic schemas, caching, retry handling, and Groq. Supports PDF and DOCX; CI recorded 11 passing tests. No ranking-accuracy or hiring-outcome benchmark is claimed. GitHub: https://github.com/Shashank17singh/AI-Resume-Screener. Live demo: https://screen-resumes-ai.streamlit.app/.

## Home Price Suite

Home Price Suite is an end-to-end machine-learning application with a Flask REST API, Nginx reverse proxy, and a feature-engineered linear regression model. The committed Bengaluru CSV contains 13,320 raw rows and the feature schema has 244 inputs; CI recorded 10 passing tests. GitHub: https://github.com/Shashank17singh/Home-Prices-Suite. Live demo: https://home-prices-api.duckdns.org/.

## SolarWind Forecaster

SolarWind Forecaster is a NASA/NOAA space weather pipeline for 15-minute geomagnetic storm forecasting. CI recorded 2 passing tests. Model metadata marked as a stub is excluded from performance claims. GitHub: https://github.com/Shashank17singh/SolarWind-Forecaster. Live demo: https://solarwind-forecaster.streamlit.app/.

## Sports Person Classifier

Sports Person Classifier uses OpenCV Haar Cascades and wavelet transforms with optimized SVM, Random Forest, and Logistic Regression models. The shipped class dictionary has 5 athlete classes and CI recorded 3 passing tests; original image count and held-out accuracy are unverified. GitHub: https://github.com/Shashank17singh/Sports-Person-Classifier. Live demo: https://sports-person-classifier-xi.vercel.app/.

## Posture Checker

Posture Checker is an AI physiotherapy application that uses MediaPipe pose estimation for real-time exercise-form feedback, joint-angle analysis, repetition counting, and corrections across 5 exercise types. CI recorded 7 passing Python and 20 browser-logic tests. This is not clinical validation. GitHub: https://github.com/Shashank17singh/SIC-Project. Live demo: https://sic-project.streamlit.app/.

## House Price Predictor

House Price Predictor is a NIELIT capstone that predicts Mumbai property prices with a Random Forest Regressor built using a committed Mumbai property CSV of 76,038 raw records before cleaning. CI recorded 7 passing tests. GitHub: https://github.com/Shashank17singh/NIELIT-Project. Live demo: https://nielit-project.streamlit.app/.

## Code Sentinel

Code Sentinel is an evidence-based integrity triage system for coding assessments, powered by MOSS-style fingerprinting, a Groq LLM investigator, and Streamlit. Its committed evaluation set contains 30 code samples (12 AI-generated, 18 human-labelled). CI recorded 29 passing tests and 68% Python statement coverage for the codesentinel package. Evidence is for triage, not proof of authorship. GitHub: https://github.com/Shashank17singh/Code-Sentinel. Live demo: https://code-sentinel.streamlit.app/.

## PatchPilot

PatchPilot is a Python command-line tool for fixing small bugs in C and C++ projects. The user describes a bug in plain English and reviews each proposed edit as a diff before approving it. PatchPilot builds with g++, Make, or CMake and runs the project's tests. If no attempt succeeds, it restores the original files. It supports Groq, Gemini, OpenRouter, and local models through Ollama. Its benchmark contains 10 seeded C++ bugs and hidden verification tests; CI recorded 276 passing tests. No completed model repair success-rate benchmark is claimed. GitHub: https://github.com/Shashank17singh/PatchPilot. Streamlit demo: https://patchpilots.streamlit.app/.

## Customer Churn Prediction

Customer Churn Prediction is an interactive telecom churn predictor with an ANN classifier, providing per-customer explanations, batch scoring, and model diagnostics via a Streamlit app. The committed CSV contains 7,043 customer records (1,869 churn-labelled); CI recorded 33 passing tests and 92% Python statement coverage for the churn package. GitHub: https://github.com/shashank17singh/Customer-Churn-Prediction. Live demo: https://customer-telecom-churn.streamlit.app.

## Economic Fraud News Classifier and group project

The standalone Multi Agent Fraud Detection Platform news classifier screens economic fraud news using TF-IDF and logistic regression. Its saved Kaggle metrics record 812 training and 202 held-out articles, 93.07% binary accuracy and 0.9974 ROC-AUC. It gives likely labels to 144/202 holdout articles (71.29% decision coverage); this is not factual verification or code coverage. GitHub: https://github.com/Shashank17singh/multi-agent-fraud-detection-platform-news-classifier. Live demo: https://economic-fraud-news-classifier.streamlit.app/. The separate Fraud-detection-platform repository is a copy of the group transaction-fraud project; its transaction model results are group-project results, not attributed to Shashank's individual news-classifier contribution.

## Jailbreak Lab

A controlled synthetic chatbot-guardrail evaluation with 4 fictional documents and 12 benign check questions. Nine test modules are present but no verified passing CI test run or guardrail success-rate claim is available. GitHub: https://github.com/Shashank17singh/Jailbreak.

## Contact

Email: shashanksingh1709@gmail.com. LinkedIn: https://www.linkedin.com/in/shashank17singh/. GitHub: https://github.com/Shashank17singh. Codolio: https://codolio.com/profile/Shashank17singh. Portfolio: https://shashank17singh.github.io/.
