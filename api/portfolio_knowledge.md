# Shashank Singh Portfolio Knowledge

## Profile

Shashank Singh’s headline is “Backend Development & Applied AI | System Design.” He is a final-year B.Tech student in Computer Science and Engineering (AI) at the University of Lucknow, with expected graduation in May 2027. He builds backend APIs, real-time web apps, and applied AI tools using Python, TypeScript, and C++. His projects include CodeSync, a real-time collaborative code editor, Hotseat, a voice-based mock interview app, and Agentic Fraud Sentinel, which explains fraud predictions and routes flagged transactions for analyst review. He is open to graduate roles and internships in backend engineering, full-stack development, and applied AI.

## Education and Training

Shashank is pursuing B.Tech Computer Science (Artificial Intelligence) at the University of Lucknow, with expected graduation in May 2027. He began B.Tech in October 2023. He completed Class X in 2020 and Class XII in 2022 at Einstein Public School in Pratapgarh, Uttar Pradesh. He completed a 60-hour NIELIT Gorakhpur industrial training in Python, NumPy, Pandas, Matplotlib, and introductory machine learning from June to July 2025. His credentials include AWS Training & Certification Fundamentals of Machine Learning and Artificial Intelligence (June 2026), Samsung Innovation Campus Artificial Intelligence (October–December 2025), and NIELIT industrial training in Python programming and data science (June–July 2025).

## Experience

Shashank worked remotely on AI training and evaluation projects between April and November 2026. At Handshake AI Fellowship (October 2026), he was an AI Trainer. He created STEM prompts and reference answers, wrote step-by-step golden solutions with supporting references, and evaluated AI-generated responses on generalist projects. His skills for this role were Prompt Engineering, Model Evaluation, and Technical Writing. At AfterQuery (November 2026), he was an AI Trainer. He authored image-based STEM problems, wrote step-by-step golden solutions showing how to approach them, and provided reference answers. His skills for this role were Prompt Engineering and Technical Writing. At Ethara AI (April to May 2026), he worked as an LLM Post-Training Intern on generalist and evaluation projects. He prepared and annotated data for LLM post-training workflows across generalist and evaluation projects. He evaluated model responses for accuracy, relevance, completeness, safety and instruction adherence. He compared model responses using established evaluation rubrics and provided reasoned preference judgments. He performed quality assurance checks to maintain annotation consistency.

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

Hotseat is a spoken mock interview built with Next.js and TypeScript. It reads your Resume, asks questions built from it, follows up on your answers, and generates scored reports with delivery metrics. Speech is transcribed with Whisper and the questions run on Groq. It includes 7 company practice tracks with 12 original scenarios each (84 total) and 15-question practice rounds. GitHub: https://github.com/Shashank17singh/Hotseat. Live demo: https://hotseat-black-chi.vercel.app/.

## CodeSync

CodeSync is a browser code editor where a whole room types in one file at once, with live cursors, chat, history, sandboxed code runs, and an online judge. It is built with React, TypeScript, Yjs, Fastify, PostgreSQL, Redis, and gVisor for the sandbox. A single local in-memory load-test run with 500 simulated users at 1 edit/s each recorded 39 ms p95 collaboration latency and 100% delivery. Redis and PostgreSQL were represented by in-memory stand-ins; this is not a production benchmark. GitHub: https://github.com/Shashank17singh/CodeSync. Visitors can [create or join a guest room](https://codesync-team.vercel.app/guest) without signing in.

## CampusMind

CampusMind is an enterprise academic AI assistant and RAG platform built around University of Lucknow document collections covering 7 faculties and 60+ departments. It answers questions from official university documents with citations, and plans study schedules and reminders through specialized LangGraph agents. Built with Python, FastAPI, LangGraph, React, Supabase PostgreSQL 17 (pgvector), and Qdrant. GitHub: https://github.com/Shashank17singh/CampusMind. Visitors can try the sample course chat and planner in the [guest demo](https://campusmind-uol.vercel.app/demo).

## DPI Engine

DPI Engine is a C++17 deep packet inspection engine that analyzes PCAP captures, reconstructs TCP and UDP flows, classifies traffic using TLS SNI and HTTP Host inspection, and supports configurable blocking rules. GitHub: https://github.com/Shashank17singh/DPI-Engine.

## Your Own AI Vector Database

Your Own AI is a C++ vector database with HNSW, KD-Tree, and brute-force search, plus an Ollama-backed local RAG pipeline, REST API, benchmarks, and a PCA visualization. GitHub: https://github.com/Shashank17singh/Your-Own-AI.

## UPI Mesh

UPI Mesh is an offline-first FastAPI backend for UPI-style transactions using RSA-2048 and AES-256-GCM cryptography, a simulated Bluetooth mesh network, and ciphertext-hash idempotency. GitHub: https://github.com/Shashank17singh/UPI-Mesh. Live demo: https://upi-mesh.duckdns.org/.

## TruthLens

TruthLens is a multimodal AI detection and forensic analysis platform. Detection scores are signals, not proof of manipulation or authorship. It analyzes images, speech and text using models including ConvNeXt/DCT, wav2vec 2.0 and a RoBERTa/statistics ensemble, with explainability tools such as Grad-CAM heatmaps and frequency spectra. The served image model reports 0.981 AUC on the GenImage test split, but performance drops on unseen generators; the text detector can falsely flag non-native writing. Built with PyTorch, ONNX Runtime (CPU-first inference), FastAPI, Celery, React 18, and a Manifest V3 Chrome extension. It generates cryptographically tamper-evident PDF reports verifiable via HMAC-SHA256 signatures and public QR code endpoints. GitHub: https://github.com/Shashank17singh/TruthLens. Live demo: https://truthlens-forensic.vercel.app/. Demo account instructions are in its GitHub README.

## Learning Analytics Engine

Learning Analytics Engine generates practice assessments from topics and extracted PDF text using Gemini, OpenAI, Groq or Anthropic. It has timed placement practice for 13 companies, configurable aptitude, technical, coding, system design and HR sections, cohort dashboards, predictive student analytics and Supabase PostgreSQL telemetry. GitHub: https://github.com/Shashank17singh/Learning-Analytics-Engine. The [guest demo](https://learning-analytics-engine.streamlit.app/?demo=1) shows sample cohort results and includes a practice question.

## Restaurant Agent

Restaurant Agent is a stateful AI restaurant-ordering system with LangGraph, Gemini, FastAPI, Pydantic tool calling, multi-turn memory, and a Streamlit frontend. GitHub: https://github.com/Shashank17singh/Restaurant-Agent. Live demo: https://restaurants-agents.streamlit.app/.

## YouTube Scrapper

YouTube Scrapper is a multi-playlist RAG system that returns grounded answers with video timestamps using BAAI/bge-m3 embeddings, Qdrant, and asynchronous Faster-Whisper transcription. GitHub: https://github.com/Shashank17singh/Youtube-Scrapper. Live demo: https://youtubescrapper-mb60.onrender.com/.

## Agentic JobHunt

Agentic JobHunt automates job discovery through public ATS APIs, deterministic filtering, and two-stage LLM Resume matching that prepares tailored application kits. GitHub: https://github.com/Shashank17singh/JobHunt.

## Hire Me AI

Hire Me AI is a FastAPI application that parses PDF Resume files into Pydantic schemas and provides a Gemini-powered, fact-grounded recruiter chatbot. GitHub: https://github.com/Shashank17singh/Hire-Me-AI. Live demo: https://hiremeai-dn64.onrender.com/.

## Agentic Fraud Sentinel

Agentic Fraud Sentinel is a card fraud-detection system developed using the IEEE-CIS dataset of 590,540 transactions. An Optuna-tuned XGBoost model with a chronological split and SMOTE on training rows scores 0.8875 ROC-AUC and 0.5110 PR-AUC on 118,108 chronologically held-out test transactions, catching 47% of fraud at 55% precision. A LangGraph workflow explains each score with SHAP, applies policy rules and pauses risky cases for an analyst to approve or deny. The FastAPI service tracks drift, latency and live precision and recall from outcome feedback; replaying 1,000 real labelled transactions gave 50% precision and 40% recall. The dashboard also includes a TF-IDF/logistic-regression news screener that evaluates writing style, not factual truth. GitHub: https://github.com/Shashank17singh/Agentic-Fraud-Sentinel. Live demo: https://agentic-fraud-sentinel.streamlit.app/.

## Conversational RAG Chatbot

Conversational RAG Chatbot is a multi-turn PDF chat application using Streamlit, LangChain, Gemini, and ChromaDB. GitHub: https://github.com/Shashank17singh/Conversational-RAG-Chatbot. Live demo: https://conversational-rag-chatbot-pdf.streamlit.app/.

## AI Resume Screener

AI Resume Screener is a Streamlit application for automated Resume scoring and skill-gap analysis with Pydantic schemas, caching, retry handling, and Gemini. GitHub: https://github.com/Shashank17singh/AI-Resume-Screener. Live demo: https://screen-Resume files-ai.streamlit.app/.

## Home Price Suite

Home Price Suite is an end-to-end machine-learning application with a Flask REST API, Nginx reverse proxy, and a feature-engineered linear regression model. GitHub: https://github.com/Shashank17singh/Home-Prices-Suite. Live demo: https://home-prices-api.duckdns.org/.

## SolarWind Forecaster

SolarWind Forecaster predicts renewable energy generation using rolling-window features, lag variables, and strict temporal train/test splitting. GitHub: https://github.com/Shashank17singh/SolarWind-Forecaster. Live demo: https://solarwind-forecaster.streamlit.app/.

## Sports Person Classifier

Sports Person Classifier uses OpenCV Haar Cascades and wavelet transforms with optimized SVM, Random Forest, and Logistic Regression models. GitHub: https://github.com/Shashank17singh/Sports-Person-Classifier. Live demo: https://sports-person-classifier-xi.vercel.app/.

## Posture Checker

Posture Checker is an AI physiotherapy application that uses MediaPipe pose estimation for real-time exercise-form feedback, joint-angle analysis, repetition counting, and corrections. GitHub: https://github.com/Shashank17singh/SIC-Project. Live demo: https://sic-project.streamlit.app/.

## House Price Predictor

House Price Predictor is a NIELIT capstone that predicts Mumbai property prices with a Random Forest Regressor trained on 76,000+ records. GitHub: https://github.com/Shashank17singh/NIELIT-Project. Live demo: https://nielit-project.streamlit.app/.

## Code Sentinel

Code Sentinel is an evidence-based integrity triage system for coding assessments, powered by MOSS-style fingerprinting, a Groq LLM investigator, and Streamlit. It gathers independent pieces of evidence for every submission. GitHub: https://github.com/Shashank17singh/Code-Sentinel. Live demo: https://code-sentinel.streamlit.app/.

## PatchPilot

PatchPilot is a Python command-line tool for fixing small bugs in C and C++ projects. The user describes a bug in plain English and reviews each proposed edit as a diff before approving it. PatchPilot builds with g++, Make, or CMake and runs the project's tests. If no attempt succeeds, it restores the original files. It supports Groq, Gemini, OpenRouter, and local models through Ollama. GitHub: https://github.com/Shashank17singh/PatchPilot. Streamlit demo: https://patchpilots.streamlit.app/.

## Customer Churn Prediction

Customer Churn Prediction is an interactive telecom churn predictor with an ANN classifier, providing per-customer explanations, batch scoring, and model diagnostics via a Streamlit app. GitHub: https://github.com/shashank17singh/Customer-Churn-Prediction. Live demo: https://customer-telecom-churn.streamlit.app.

## Contact

Email: shashanksingh1709@gmail.com. LinkedIn: https://www.linkedin.com/in/shashank17singh/. GitHub: https://github.com/Shashank17singh. Codolio: https://codolio.com/profile/Shashank17singh. Portfolio: https://shashank17singh.github.io/.
