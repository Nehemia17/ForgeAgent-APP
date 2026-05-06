"""
ForgeAgent AI – Configuration
Centralises all settings; reads from .env / environment variables.
Supports both local API providers and self-hosted vLLM on AMD ROCm.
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

    # ── API Keys (untuk fallback ke API pihak ketiga) ────────────────
    gemini_api_key: str = ""
    groq_api_key: str = ""

    # ── vLLM Server on AMD MI300X ────────────────────────────────────
    # URL vLLM server yang jalan di GPU droplet
    code_llm_base_url: str = "http://localhost:8001/v1"   # Qwen Coder
    text_llm_base_url: str = "http://localhost:8002/v1"   # Llama 3.3
    vllm_api_key: str = "forgeagent-secret-key"

    # ── Model identifiers (sesuai yang di-serve oleh vLLM) ──────────
    agent_a_model: str = "openai/Qwen/Qwen2.5-Coder-32B-Instruct-AWQ"
    agent_b_model: str = "openai/Qwen/Qwen2.5-Coder-32B-Instruct-AWQ"
    agent_c_model: str = "openai/Qwen/Qwen2.5-32B-Instruct-AWQ"

    # ── File handling ────────────────────────────────────────────────
    upload_dir: str = "./tmp_uploads"
    max_upload_size_mb: int = 50

    # ── Server ───────────────────────────────────────────────────────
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
