# 🔥 ForgeAgent AI

**Autonomous Multi-Agent Data Engineering System**

> Upload a CSV → Three AI agents collaborate to **clean**, **model**, and **analyse** it — all streamed in real-time via SSE.

---

## Architecture

```
┌──────────┐     POST /upload      ┌──────────────────────────────────────────┐
│  Client  │ ───────────────────► │  FastAPI Server                          │
│ (curl /  │     POST /forge (SSE) │                                          │
│  browser)│ ◄─────────────────── │  ┌────────────┐  ┌──────────┐  ┌───────┐ │
└──────────┘                       │  │ Architect  │→│ Scientist│→│Strate-│ │
                                   │  │ DeepSeek   │  │ DeepSeek │  │ gist  │ │
                                   │  │ Coder      │  │ Coder    │  │Llama3 │ │
                                   │  └────────────┘  └──────────┘  └───────┘ │
                                   │       ↕               ↕            ↕     │
                                   │  ┌──────────────────────────────────────┐ │
                                   │  │   Ollama / vLLM  (AMD ROCm)        │ │
                                   │  └──────────────────────────────────────┘ │
                                   └──────────────────────────────────────────┘
```

## Agents

| Agent | Role | LLM | Capability |
|-------|------|-----|------------|
| 🏗️ **Architect** | Data Cleaning | DeepSeek-Coder | Pandas code execution, imputation, dedup |
| 🔬 **Scientist** | ML Training | DeepSeek-Coder | Random Forest + XGBoost, auto-detect task type |
| 📊 **Strategist** | Executive Summary | Llama 3 (70B) | Markdown business report |

## Quick Start

### Prerequisites

- Python 3.10+
- [Ollama](https://ollama.ai) running with AMD ROCm (or vLLM)
- Pull the required models:

```bash
ollama pull deepseek-coder-v2:latest
ollama pull llama3:70b
```

### Installation

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate        # Windows
# source .venv/bin/activate   # Linux/Mac

pip install -r requirements.txt
```

### Configuration

Copy and edit the environment file:

```bash
cp .env.example .env
# Edit .env to match your Ollama/vLLM server address
```

### Run

```bash
python -m app.main
# or
uvicorn app.main:app --reload --port 8000
```

## API Endpoints

### `GET /health`
Liveness probe.

### `POST /upload`
Upload a CSV file. Returns metadata and the `file_path` needed for `/forge`.

```bash
curl -X POST http://localhost:8000/upload \
  -F "file=@data/sample.csv"
```

### `POST /forge?file_path=<path>`
Start the pipeline. Returns an **SSE stream** of real-time agent logs.

```bash
curl -N "http://localhost:8000/forge?file_path=/path/to/uploaded.csv"
```

Each SSE event is JSON:

```json
{
  "agent": "Architect",
  "status": "coding",
  "message": "Applying median imputation to 3 columns...",
  "timestamp": "2026-05-05T12:00:00Z",
  "data": {}
}
```

### `GET /docs`
Interactive Swagger UI.

## Project Structure

```
backend/
├── app/
│   ├── __init__.py
│   ├── main.py              # FastAPI app, routes, SSE endpoint
│   ├── config.py             # Pydantic settings (reads .env)
│   ├── schemas.py            # Request/response models
│   ├── agents/
│   │   ├── __init__.py
│   │   ├── architect.py      # Agent A – data cleaning
│   │   ├── scientist.py      # Agent B – ML training
│   │   └── strategist.py     # Agent C – executive summary
│   ├── tasks/
│   │   ├── __init__.py
│   │   └── pipeline.py       # CrewAI task definitions
│   └── crew/
│       ├── __init__.py
│       └── forge_crew.py     # Crew orchestration + SSE emitter
├── requirements.txt
├── .env
├── .env.example
└── README.md
```

## Tech Stack

- **FastAPI** – async web framework
- **CrewAI** – multi-agent orchestration
- **sse-starlette** – Server-Sent Events
- **Pandas** – data manipulation
- **scikit-learn / XGBoost** – ML baselines
- **Ollama / vLLM** – local LLM inference on **AMD ROCm™**

## License

MIT – Built for hackathon speed 🚀
