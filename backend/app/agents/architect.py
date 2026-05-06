"""
Agent A – The Architect
Uses Qwen2.5-Coder-32B via vLLM on AMD MI300X to write and execute
Python/Pandas code that cleans a raw CSV.
"""

from __future__ import annotations

from crewai import Agent, LLM

from app.config import get_settings
from app.tools import LocalPythonExecutorTool


def _build_llm() -> LLM:
    """Instantiate the Code LLM via vLLM on AMD MI300X."""
    cfg = get_settings()
    return LLM(
        model=cfg.agent_a_model,
        base_url=cfg.code_llm_base_url,
        api_key=cfg.vllm_api_key,
        temperature=0.1,       # deterministic code generation
        max_tokens=4096,
        timeout=300,           # vLLM lokal lebih stabil, tapi tetap beri margin
    )


def create_architect_agent() -> Agent:
    """Factory that returns the Architect agent."""
    return Agent(
        role="Senior Data Architect",
        goal=(
            "Analyse the uploaded CSV file, identify data quality issues, "
            "and produce a clean version using Python and Pandas. "
            "Handle missing values with appropriate imputation strategies "
            "(mean/median for numeric, mode for categorical), fix dtypes, "
            "and remove duplicate rows."
        ),
        backstory=(
            "You are a meticulous data engineer with 12 years of experience "
            "building ETL pipelines for Fortune 500 companies. You write "
            "clean, production-grade Python code and always validate your "
            "output before passing it downstream."
        ),
        llm=_build_llm(),
        verbose=True,
        allow_code_execution=False,
        tools=[LocalPythonExecutorTool()],
        max_iter=8,
    )
