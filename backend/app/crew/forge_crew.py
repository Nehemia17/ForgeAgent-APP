"""
ForgeAgent AI – Crew Orchestration
Assembles agents and tasks into a CrewAI Crew, runs the sequential pipeline,
and yields SSE-compatible log events for real-time streaming.
"""

from __future__ import annotations

import json
import logging
import traceback
from datetime import datetime
from pathlib import Path
from typing import AsyncGenerator

from crewai import Crew, Process

from app.agents import (
    create_architect_agent,
    create_scientist_agent,
    create_strategist_agent,
)
from app.tasks import (
    create_cleaning_task,
    create_modeling_task,
    create_strategy_task,
)
from app.schemas import AgentName, ForgeLogEvent, Status

logger = logging.getLogger("forgeagent")


def _emit(
    agent: AgentName,
    status: Status,
    message: str,
    data: dict | None = None,
) -> str:
    """Create a JSON-serialised SSE log event."""
    event = ForgeLogEvent(
        agent=agent,
        status=status,
        message=message,
        timestamp=datetime.utcnow(),
        data=data,
    )
    return event.model_dump_json()


async def run_forge_pipeline(csv_path: str) -> AsyncGenerator[str, None]:
    """
    Execute the full ForgeAgent pipeline and yield SSE events.

    This is an async generator consumed by the /forge SSE endpoint.
    CrewAI itself runs synchronously, so we wrap the blocking call and
    emit progress events around each phase.

    Yields:
        JSON strings conforming to the ForgeLogEvent schema.
    """
    cleaned_csv_path = csv_path.replace(".csv", "_cleaned.csv")

    # ── Phase 0: Startup ─────────────────────────────────────────────────
    yield _emit(
        AgentName.SYSTEM,
        Status.STARTED,
        f"Pipeline initiated for {Path(csv_path).name}",
        {"file": csv_path},
    )

    try:
        # ── Phase 1: Build agents ────────────────────────────────────────
        yield _emit(
            AgentName.SYSTEM,
            Status.STARTED,
            "Initialising agents and connecting to LLM server...",
        )

        architect = create_architect_agent()
        scientist = create_scientist_agent()
        strategist = create_strategist_agent()

        # ── Phase 2: Architect cleans data ───────────────────────────────
        yield _emit(
            AgentName.ARCHITECT,
            Status.CODING,
            "Analysing raw CSV and writing cleaning code...",
        )

        cleaning_task = create_cleaning_task(architect, csv_path)

        cleaning_crew = Crew(
            agents=[architect],
            tasks=[cleaning_task],
            process=Process.sequential,
            verbose=True,
        )

        cleaning_result = cleaning_crew.kickoff()

        yield _emit(
            AgentName.ARCHITECT,
            Status.COMPLETED,
            "Data cleaning complete.",
            {"result": str(cleaning_result)},
        )

        # ── Phase 3: Scientist trains models ─────────────────────────────
        yield _emit(
            AgentName.SCIENTIST,
            Status.TRAINING,
            "Loading cleaned data and training baseline models...",
        )

        modeling_task = create_modeling_task(scientist, cleaned_csv_path)

        modeling_crew = Crew(
            agents=[scientist],
            tasks=[modeling_task],
            process=Process.sequential,
            verbose=True,
        )

        modeling_result = modeling_crew.kickoff()

        yield _emit(
            AgentName.SCIENTIST,
            Status.COMPLETED,
            "Model training and evaluation complete.",
            {"result": str(modeling_result)},
        )

        # ── Phase 4: Strategist writes summary ──────────────────────────
        yield _emit(
            AgentName.STRATEGIST,
            Status.ANALYZING,
            "Synthesising results into executive summary...",
        )

        strategy_task = create_strategy_task(strategist)

        # Provide context from the prior tasks so the Strategist can see
        # the cleaning report and model card.
        strategy_task.context = [cleaning_task, modeling_task]

        strategy_crew = Crew(
            agents=[strategist],
            tasks=[strategy_task],
            process=Process.sequential,
            verbose=True,
        )

        strategy_result = strategy_crew.kickoff()

        yield _emit(
            AgentName.STRATEGIST,
            Status.COMPLETED,
            "Executive summary generated.",
            {"result": str(strategy_result)},
        )

        # ── Phase 5: Done ────────────────────────────────────────────────
        yield _emit(
            AgentName.SYSTEM,
            Status.COMPLETED,
            "ForgeAgent pipeline finished successfully.",
            {
                "cleaning_report": str(cleaning_result),
                "model_card": str(modeling_result),
                "executive_summary": str(strategy_result),
            },
        )

    except Exception as exc:
        logger.exception("Pipeline failed")
        yield _emit(
            AgentName.SYSTEM,
            Status.ERROR,
            f"Pipeline error: {exc}",
            {"traceback": traceback.format_exc()},
        )
