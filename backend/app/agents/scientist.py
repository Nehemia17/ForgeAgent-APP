"""
Agent B – The ML Scientist
Uses Qwen2.5-Coder-32B via vLLM on AMD MI300X to train baseline models
(Random Forest/XGBoost) and return evaluation metrics.
"""

from __future__ import annotations

from crewai import Agent, LLM

from app.config import get_settings
from app.tools import LocalPythonExecutorTool


def _build_llm() -> LLM:
    """Instantiate the Code LLM via vLLM on AMD MI300X."""
    cfg = get_settings()
    return LLM(
        model=cfg.agent_b_model,
        base_url=cfg.code_llm_base_url,
        api_key=cfg.vllm_api_key,
        temperature=0.2,
        max_tokens=4096,
        timeout=300,
    )


def create_scientist_agent() -> Agent:
    """Factory that returns the ML Scientist agent."""
    return Agent(
        role="Machine Learning Scientist",
        goal=(
            "Using the cleaned CSV produced by the Architect, train a "
            "baseline predictive model. Automatically detect whether the "
            "target column requires classification or regression. "
            "Use Random Forest as the primary algorithm and XGBoost as a "
            "comparison. Return metrics: Accuracy & F1 for classification, "
            "R² & RMSE for regression. Include a brief model card."
        ),
        backstory=(
            "You are an applied ML researcher who has shipped dozens of "
            "models to production. You favour interpretable baselines and "
            "always split data properly (80/20 stratified). You write "
            "scikit-learn & XGBoost code that is clean and reproducible."
        ),
        llm=_build_llm(),
        verbose=True,
        allow_code_execution=False,
        tools=[LocalPythonExecutorTool()],
        max_iter=8,
    )
