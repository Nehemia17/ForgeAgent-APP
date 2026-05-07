# 🚀 ForgeAgent AI

![ForgeAgent Banner](https://img.shields.io/badge/AI_Powered-Data_Science_Pipeline-blue?style=for-the-badge) ![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js) ![FastAPI](https://img.shields.io/badge/FastAPI-0.109-009688?style=for-the-badge&logo=fastapi) ![vLLM](https://img.shields.io/badge/vLLM-ROCm_AMD-red?style=for-the-badge)

**ForgeAgent AI** is a fully autonomous, multi-agent AI system designed to handle end-to-end data science workflows. It leverages **CrewAI** orchestrated by a self-hosted **Qwen 2.5 32B** Large Language Model running on a dedicated AMD MI300X Cloud GPU.

Forget manual data cleaning and model building—just upload your dataset, and let the AI Crew do the heavy lifting!

---

## 🌟 Key Features

- 🧠 **100% Local / Self-Hosted LLM**: No reliance on OpenAI or third-party APIs. Powered by Qwen 32B running on `vLLM` via AMD ROCm Docker.
- 🧑‍💻 **Multi-Agent Orchestration (CrewAI)**:
  - 🧹 **Data Engineer**: Cleans data, handles missing values, and removes duplicates.
  - 🔬 **Machine Learning Scientist**: Trains predictive models (Random Forest, XGBoost) and evaluates performance.
  - 📈 **Chief Strategy Analyst**: Synthesizes the results into a professional, actionable Markdown Executive Summary.
- ⚡ **Modern Stack**: Blazing fast backend with **FastAPI** and a sleek, responsive frontend built with **Next.js** & Tailwind CSS.

---

## 🏗️ System Architecture

1. **Frontend**: Next.js App (Deployed on Vercel)
2. **Backend**: FastAPI Server (Deployed on DigitalOcean)
3. **AI Inference Engine**: Dual vLLM Instances running inside Docker (AMD ROCm image) serving API on ports `8001` and `8002`.

---

## 🛠️ Quick Start (Local Development)

### 1. Prerequisites
- Node.js (v18+)
- Python (3.10+)
- An active vLLM Inference Server (or replace `.env` with cloud APIs like Groq/OpenAI if you don't have a GPU).

### 2. Backend Setup (FastAPI)
```bash
cd backend
python -m venv .venv
source .venv/bin/activate  # Or `.venv\Scripts\activate` on Windows
pip install -r requirements.txt

# Configure your environment variables
cp .env.example .env
# Edit .env to point to your vLLM server IP (e.g., http://129.212.180.31:8001/v1)

# Run the backend
python -m app.main
```

### 3. Frontend Setup (Next.js)
```bash
cd frontend
npm install

# Run the development server
npm run dev
```
Navigate to `http://localhost:3000` to see the app in action!

---

## ☁️ Deployment Guide (Hackathon Strategy)

This project uses a cost-effective "Snapshot & Destroy" strategy on DigitalOcean to save cloud credits.

1. **vLLM GPU Server**: Runs on a DO Droplet (AMD MI300X). Managed via Docker.
2. **FastAPI**: Runs on the same DO Droplet to ensure local disk access for the AI agents writing CSV files.
3. **Next.js**: Pushed to GitHub and deployed seamlessly via Vercel.

---

## 📝 License
Built for the Hackathon. Open Source under the MIT License.
