"""
ForgeAgent AI – Configuration
Centralises all settings; reads from .env / environment variables.
LLM calls are routed to a local Ollama or vLLM server (AMD ROCm compatible).
"""

from __future__ import annotations

import os
from pathlib import Path
from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict
from dotenv import load_dotenv

load_dotenv()


class Settings(BaseSettings):
    """Application-wide settings loaded from the environment."""

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )

    # ── API Keys ─────────────────────────────────────────────────────────
    gemini_api_key: str = ""
    groq_api_key: str = ""

    # ── Model identifiers ────────────────────────────────────────────────
    agent_a_model: str = "gemini/gemini-2.5-flash"  # Atau gemini-1.5-flash
    agent_b_model: str = "gemini/gemini-2.5-flash"
    agent_c_model: str = "groq/llama-3.3-70b-versatile"

    # ── File handling ────────────────────────────────────────────────────
    upload_dir: str = "./tmp_uploads"
    max_upload_size_mb: int = 50

    # ── Server ───────────────────────────────────────────────────────────
    host: str = "0.0.0.0"
    port: int = 8000

    def ensure_upload_dir(self) -> Path:
        """Create the upload directory if it doesn't exist and return its path."""
        path = Path(self.upload_dir)
        path.mkdir(parents=True, exist_ok=True)
        return path


@lru_cache
def get_settings() -> Settings:
    """Return a cached singleton of the application settings."""
    return Settings()
