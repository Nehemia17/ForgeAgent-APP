"""
ForgeAgent AI – Pydantic Schemas
Request / response models and the SSE log envelope.
"""

from __future__ import annotations

from datetime import datetime
from enum import Enum
from typing import Any, Optional

from pydantic import BaseModel, Field


# ── Enums ────────────────────────────────────────────────────────────────

class AgentName(str, Enum):
    ARCHITECT = "Architect"
    SCIENTIST = "Scientist"
    STRATEGIST = "Strategist"
    SYSTEM = "System"


class Status(str, Enum):
    STARTED = "started"
    CODING = "coding"
    TRAINING = "training"
    ANALYZING = "analyzing"
    COMPLETED = "completed"
    ERROR = "error"


# ── SSE Event Payload ────────────────────────────────────────────────────

class ForgeLogEvent(BaseModel):
    """JSON payload streamed over SSE for every pipeline event."""

    agent: AgentName
    status: Status
    message: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)
    data: Optional[dict[str, Any]] = None

    class Config:
        use_enum_values = True


# ── API Response Models ──────────────────────────────────────────────────

class UploadResponse(BaseModel):
    """Returned after a successful CSV upload."""

    filename: str
    file_path: str
    rows: int
    columns: int
    column_names: list[str]
    message: str = "File uploaded successfully. POST to /forge to start the pipeline."


class HealthResponse(BaseModel):
    status: str = "healthy"
    service: str = "ForgeAgent AI"
    version: str = "0.1.0"
