"""
ForgeAgent AI – FastAPI Application
Main entry point: CSV upload, SSE-powered /forge pipeline, and health check.
"""

from __future__ import annotations

import logging
import tempfile
import uuid
from pathlib import Path

import pandas as pd
from fastapi import FastAPI, File, HTTPException, Query, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from sse_starlette.sse import EventSourceResponse

from app.config import get_settings
from app.crew import run_forge_pipeline
from app.schemas import HealthResponse, UploadResponse

# ── Logging ──────────────────────────────────────────────────────────────

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s │ %(name)-16s │ %(levelname)-7s │ %(message)s",
)
logger = logging.getLogger("forgeagent")

# ── FastAPI app ──────────────────────────────────────────────────────────

app = FastAPI(
    title="ForgeAgent AI",
    description=(
        "Autonomous multi-agent data engineering system. "
        "Upload a CSV and let three AI agents clean, model, and summarise it."
    ),
    version="0.1.0",
    docs_url="/docs",
    redoc_url="/redoc",
)

# CORS – wide open for hackathon; lock down in production
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ── Lifespan Events ─────────────────────────────────────────────────────

@app.on_event("startup")
async def startup_event() -> None:
    cfg = get_settings()
    cfg.ensure_upload_dir()
    logger.info("ForgeAgent AI starting up")
    logger.info("  Upload dir    : %s", cfg.upload_dir)
    logger.info("  Code LLM URL  : %s", cfg.code_llm_base_url)
    logger.info("  Text LLM URL  : %s", cfg.text_llm_base_url)
    logger.info("  Agent A Model : %s", cfg.agent_a_model)
    logger.info("  Agent B Model : %s", cfg.agent_b_model)
    logger.info("  Agent C Model : %s", cfg.agent_c_model)


# ── Routes ───────────────────────────────────────────────────────────────

@app.get("/health", response_model=HealthResponse, tags=["System"])
async def health_check():
    """Basic liveness probe."""
    return HealthResponse()


@app.post("/upload", response_model=UploadResponse, tags=["Data"])
async def upload_csv(file: UploadFile = File(...)):
    """
    Upload a CSV file for processing.

    The file is saved to the configured temporary directory with a unique
    prefix to avoid collisions.  Returns metadata about the uploaded file.
    """
    # ── Validation ───────────────────────────────────────────────────────
    if not file.filename:
        raise HTTPException(status_code=400, detail="No filename provided.")

    if not file.filename.lower().endswith(".csv"):
        raise HTTPException(
            status_code=400,
            detail="Only CSV files are supported. Please upload a .csv file.",
        )

    cfg = get_settings()
    max_bytes = cfg.max_upload_size_mb * 1024 * 1024

    # Read the file content
    try:
        content = await file.read()
    except Exception as exc:
        raise HTTPException(
            status_code=500,
            detail=f"Failed to read uploaded file: {exc}",
        )

    if len(content) > max_bytes:
        raise HTTPException(
            status_code=413,
            detail=f"File exceeds the {cfg.max_upload_size_mb} MB limit.",
        )

    if len(content) == 0:
        raise HTTPException(status_code=400, detail="Uploaded file is empty.")

    # ── Save to temp directory ───────────────────────────────────────────
    upload_dir = cfg.ensure_upload_dir()
    unique_name = f"{uuid.uuid4().hex[:8]}_{file.filename}"
    save_path = upload_dir / unique_name

    try:
        save_path.write_bytes(content)
    except OSError as exc:
        raise HTTPException(
            status_code=500,
            detail=f"Failed to save file to disk: {exc}",
        )

    # ── Quick profile ────────────────────────────────────────────────────
    try:
        df = pd.read_csv(save_path)
    except Exception as exc:
        save_path.unlink(missing_ok=True)
        raise HTTPException(
            status_code=422,
            detail=f"File is not a valid CSV: {exc}",
        )

    logger.info(
        "Uploaded %s → %s (%d rows × %d cols)",
        file.filename, save_path, len(df), len(df.columns),
    )

    return UploadResponse(
        filename=unique_name,
        file_path=str(save_path.resolve()),
        rows=len(df),
        columns=len(df.columns),
        column_names=df.columns.tolist(),
    )


@app.get("/forge", tags=["Pipeline"])
async def forge_pipeline(file_path: str = Query(..., description="Absolute path to the uploaded CSV")):
    """
    **Start the ForgeAgent pipeline via Server-Sent Events (SSE).**

    Pass the `file_path` returned by `/upload` as a query parameter.
    The response is an SSE stream; each event is a JSON object with the
    schema `{"agent", "status", "message", "timestamp", "data"}`.

    ### Example

    ```bash
    curl -N "http://localhost:8000/forge?file_path=/path/to/file.csv"
    ```
    """
    # ── Validate path ────────────────────────────────────────────────────
    csv_path = Path(file_path)

    if not csv_path.exists():
        raise HTTPException(
            status_code=404,
            detail=f"File not found: {file_path}. Upload a CSV first via /upload.",
        )

    if not csv_path.suffix.lower() == ".csv":
        raise HTTPException(
            status_code=400,
            detail="The file_path must point to a .csv file.",
        )

    logger.info("Starting ForgeAgent pipeline for %s", csv_path.name)

    # ── SSE stream ───────────────────────────────────────────────────────
    async def event_generator():
        async for event_json in run_forge_pipeline(str(csv_path.resolve())):
            yield {"event": "forge_log", "data": event_json}

    return EventSourceResponse(event_generator())


# ── Entry point ──────────────────────────────────────────────────────────

if __name__ == "__main__":
    import uvicorn

    cfg = get_settings()
    uvicorn.run(
        "app.main:app",
        host=cfg.host,
        port=cfg.port,
        reload=True,
    )
