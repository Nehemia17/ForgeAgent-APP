from typing import Any
from crewai.tools import BaseTool
import sys
from io import StringIO

class LocalPythonExecutorTool(BaseTool):
    name: str = "Local Python Executor"
    description: str = (
        "Executes Python code in the local environment (without Docker). "
        "Useful for running pandas and scikit-learn code. "
        "The input must be raw Python code. Use print() to output results."
    )

    def _run(self, code: str) -> str:
        old_stdout = sys.stdout
        redirected_output = sys.stdout = StringIO()
        try:
            # Clean up the code block if the LLM adds markdown backticks
            if code.startswith("```python"):
                code = code[9:]
            if code.startswith("```"):
                code = code[3:]
            if code.endswith("```"):
                code = code[:-3]
            
            exec(code.strip(), globals())
            output = redirected_output.getvalue()
            return output if output else "Code executed successfully with no output."
        except Exception as e:
            return f"Error executing code: {e}"
        finally:
            sys.stdout = old_stdout
