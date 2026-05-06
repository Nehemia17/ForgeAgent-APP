"""
Agent C – The Strategist
Uses Llama 3.3 70B via vLLM on AMD MI300X to synthesise the cleaning report
and ML metrics into a polished executive summary in Markdown.
"""

from __future__ import annotations

from crewai import Agent, LLM

from app.config import get_settings


def _build_llm() -> LLM:
    """Instantiate the Text LLM via vLLM on AMD MI300X."""
    cfg = get_settings()
    return LLM(
        model=cfg.agent_c_model,
        base_url=cfg.text_llm_base_url,
        api_key=cfg.vllm_api_key,
        temperature=0.6,       # creative but coherent prose
        max_tokens=4096,
        timeout=300,
    )


def create_strategist_agent() -> Agent:
    """Factory that returns the Strategist agent."""
    return Agent(
        role="Chief Strategy Analyst",
        goal=(
            "Synthesise the data-cleaning report from the Architect and "
            "the model metrics from the ML Scientist into a compelling, "
            "C-suite-ready executive summary written in Markdown. "
            "Include: key findings, data quality assessment, model "
            "performance interpretation, actionable recommendations, "
            "and identified risks."
        ),
        backstory=(
            "You are a senior management consultant with an MBA from "
            "Wharton and 15 years at McKinsey. You translate complex "
            "technical outputs into clear strategic narratives that "
            "drive board-level decisions. Your writing is concise, "
            "data-driven, and always includes a 'So What?' section."
        ),
        llm=_build_llm(),
        verbose=True,
        allow_code_execution=False,  # pure text generation
        max_iter=5,
    )
