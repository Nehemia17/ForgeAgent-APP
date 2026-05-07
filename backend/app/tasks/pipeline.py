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
            "Using the raw data cleaning report and the ML model metrics, "
            "write a highly polished, C-suite **executive summary** in Markdown format.\n\n"
            "CRITICAL INSTRUCTIONS:\n"
            "1. DO NOT just copy-paste the technical metrics. You must translate the numbers into BUSINESS IMPACT.\n"
            "2. DO NOT include phrases like 'The provided Python script processes' or 'Certainly! Below is the final answer'.\n"
            "3. Speak directly to the board of directors. Focus on actionable insights, revenue implications, and strategic advantages.\n\n"
            "Structure your summary EXACTLY as follows:\n"
            "# ForgeAgent AI – Executive Business Summary\n\n"
            "## 1. Executive Overview\n"
            "- A brief 2-sentence summary of the overall business health based on the data.\n\n"
            "## 2. Data Health & Reliability\n"
            "- Explain the data quality in business terms (e.g. 'We cleaned X records, ensuring our strategic decisions are based on 100% accurate data').\n\n"
            "## 3. Predictive Insights (The 'So What?')\n"
            "- Explain the model's performance (e.g., Random Forest vs XGBoost) but focus on WHY this matters for the business.\n"
            "- What does an accuracy of X% mean for our bottom line?\n\n"
            "## 4. Strategic Recommendations\n"
            "- Top 3 actionable business steps we must take immediately based on these findings.\n\n"
            "## 5. Potential Risks\n"
            "- What business risks remain? What data are we missing?\n\n"
            "Use a highly professional, McKinsey-style tone."
        ),
        expected_output=(
            "A complete executive summary in Markdown format that focuses on business value, "
            "strategic recommendations, and avoids purely technical robotic explanations."
        ),
        agent=agent,
    )
