"""
ForgeAgent AI – Task Definitions
Each function returns a CrewAI Task wired to a specific agent.
Tasks are chained sequentially: clean → model → summarise.
"""

from __future__ import annotations

from crewai import Task, Agent


def create_cleaning_task(agent: Agent, csv_path: str) -> Task:
    """
    Task for Agent A (Architect): clean the raw CSV.
    
    The agent receives the file path and must:
    1. Load the CSV with Pandas
    2. Profile the data (shape, dtypes, missing-value counts)
    3. Apply cleaning (imputation, dedup, type fixes)
    4. Save the cleaned CSV to the same directory with a '_cleaned' suffix
    5. Return a structured cleaning report
    """
    return Task(
        description=(
            f"You have a raw CSV file at: {csv_path}\n\n"
            "Perform the following steps using Python and Pandas:\n"
            "1. Load the CSV and print its shape, dtypes, and missing-value counts.\n"
            "2. For numeric columns with missing values, apply **median** imputation.\n"
            "3. For categorical columns with missing values, apply **mode** imputation.\n"
            "4. Remove duplicate rows.\n"
            "5. Attempt to convert object columns to more specific dtypes where possible.\n"
            "6. Save the cleaned dataframe as a new CSV file by replacing '.csv' "
            "   with '_cleaned.csv' in the original path.\n"
            "7. Return a structured report containing:\n"
            "   - Original shape vs. cleaned shape\n"
            "   - Number of missing values handled per column\n"
            "   - Number of duplicates removed\n"
            "   - The cleaned CSV file path\n"
        ),
        expected_output=(
            "A structured cleaning report in plain text with: "
            "original shape, cleaned shape, columns cleaned, duplicates removed, "
            "and the absolute path to the cleaned CSV file."
        ),
        agent=agent,
    )


def create_modeling_task(agent: Agent, csv_path: str) -> Task:
    """
    Task for Agent B (Scientist): train baseline models on the cleaned data.
    
    The agent receives the cleaned CSV path from the Architect's output and must:
    1. Load the cleaned CSV
    2. Auto-detect the target column (last column by default)
    3. Determine classification vs. regression
    4. Train Random Forest + XGBoost
    5. Return a model card with metrics
    """
    return Task(
        description=(
            f"The cleaned CSV is located at: {csv_path}\n\n"
            "Perform the following steps:\n"
            "1. Load the cleaned CSV into a Pandas DataFrame.\n"
            "2. Use the **last column** as the target variable.\n"
            "3. Determine if the problem is **classification** (target has ≤20 unique "
            "   values or is categorical) or **regression** (target is continuous numeric).\n"
            "4. Split the data 80/20 (stratified for classification).\n"
            "5. One-hot encode categorical features, impute any remaining NaN.\n"
            "6. Train a **Random Forest** and an **XGBoost** model.\n"
            "7. Evaluate:\n"
            "   - Classification → Accuracy, F1 (weighted), Precision, Recall\n"
            "   - Regression → R², RMSE, MAE\n"
            "8. Return a model card containing:\n"
            "   - Problem type detected\n"
            "   - Feature count and sample count\n"
            "   - Metrics for both models\n"
            "   - Which model performed better\n"
        ),
        expected_output=(
            "A model card in plain text listing: problem type, dataset stats, "
            "Random Forest metrics, XGBoost metrics, and a recommendation on "
            "which model to use."
        ),
        agent=agent,
    )


def create_strategy_task(agent: Agent) -> Task:
    """
    Task for Agent C (Strategist): write a C-suite executive summary.
    
    This task automatically receives context from the previous tasks 
    (cleaning report + model card) via CrewAI's sequential pipeline.
    """
    return Task(
        description=(
            "Using the data cleaning report from the Architect and the model "
            "metrics from the ML Scientist, write a polished **executive summary** "
            "in Markdown format.\n\n"
            "Structure your summary as follows:\n"
            "# ForgeAgent AI – Executive Summary\n\n"
            "## 1. Data Quality Assessment\n"
            "- Summarise key data issues found and how they were resolved.\n\n"
            "## 2. Predictive Modeling Results\n"
            "- Present model performance in a Markdown table.\n"
            "- Explain what the metrics mean in business terms.\n\n"
            "## 3. Key Findings\n"
            "- Top 3-5 actionable insights.\n\n"
            "## 4. Recommendations\n"
            "- Strategic next steps for the business.\n\n"
            "## 5. Risks & Limitations\n"
            "- Data caveats and model limitations.\n\n"
            "Keep the tone professional but accessible to non-technical stakeholders."
        ),
        expected_output=(
            "A complete executive summary in Markdown format with all five "
            "sections filled in based on the upstream results."
        ),
        agent=agent,
    )
