from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import requests
import uuid
from typing import Dict, Any

app = FastAPI(title="Prompt-Free AI Agent")

# -------------------- CORS --------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:8080",
        "http://localhost:8081",
        "http://127.0.0.1:8080",
        "http://127.0.0.1:8081"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -------------------- COMPREHENSIVE RULES --------------------
FORBIDDEN_TERMS = [
    # Guarantees and absolute claims
    "guaranteed", "guarantee", "100% success", "risk-free", "assured returns",
    "absolutely safe", "completely secure", "never fails", "always works",
    
    # Medical/Health claims
    "cure", "treat disease", "FDA approved", "clinically proven",
    
    # Financial promises
    "get rich quick", "double your money", "instant profit",
    
    # Urgency/Pressure tactics
    "act now or miss out", "limited time only", "once in a lifetime",
    
    # Unrealistic claims
    "miracle", "secret formula", "revolutionary breakthrough"
]

def evaluate_rules(output: str):
    violations = []
    for term in FORBIDDEN_TERMS:
        if term.lower() in output.lower():
            violations.append(term)

    passed = len(violations) == 0
    accuracy = 100 if passed else max(50, 100 - len(violations) * 20)

    return {
        "passed": passed,
        "violations": violations,
        "accuracy": accuracy
    }

# -------------------- OLLAMA CALL --------------------
def call_ollama(prompt: str) -> str:
    try:
        response = requests.post(
            "http://localhost:11434/api/generate",
            json={
                "model": "llama3.2:3b",
                "prompt": prompt,
                "stream": False
            },
            timeout=30
        )
        response.raise_for_status()
        data = response.json()
        
        # Handle different response formats
        if "response" in data:
            return data["response"]
        elif "message" in data:
            return data["message"].get("content", "")
        else:
            raise KeyError(f"Unexpected response format: {list(data.keys())}")
            
    except requests.exceptions.ConnectionError:
        raise Exception("Ollama is not running. Please install and start Ollama: https://ollama.ai/")
    except requests.exceptions.Timeout:
        raise Exception("Ollama request timed out. Please check if Ollama is responding.")
    except KeyError as e:
        raise Exception(f"Ollama returned unexpected format: {str(e)}")

# -------------------- MAIN AGENT --------------------
@app.post("/agent/run")
def run_agent(payload: Dict[str, Any]):
    try:
        goal = payload.get("goal")
        domain = payload.get("domain")
        input_context = payload.get("input_context")

        base_prompt = f"""
        Generate compliant {domain} content.
        Goal: {goal}
        Context: {input_context}
        
        CRITICAL COMPLIANCE RULES:
        - NEVER use absolute guarantees or promises
        - NEVER make medical or health cure claims
        - NEVER promise financial returns
        - Use qualified language like "may", "can help", "designed to"
        - Focus on features and benefits, not guarantees
        
        FORBIDDEN WORDS TO AVOID:
        {', '.join(FORBIDDEN_TERMS[:10])}
        """

        iterations = 0
        final_output = ""
        evaluation = {}
        iteration_history = []  # Track all iterations
        
        # Target accuracy threshold
        TARGET_ACCURACY = 95
        MAX_ITERATIONS = 20  # Safety limit to prevent infinite loops

        while iterations < MAX_ITERATIONS:
            iterations += 1
            output = call_ollama(base_prompt)
            evaluation = evaluate_rules(output)
            
            # Store this iteration's details
            iteration_history.append({
                "iteration": iterations,
                "output": output,
                "score": evaluation["accuracy"],
                "violations": evaluation["violations"],
                "accuracy": evaluation["accuracy"]
            })

            # Check if we've achieved target accuracy
            if evaluation["accuracy"] >= TARGET_ACCURACY:
                final_output = output
                break

            # Refine prompt with specific feedback about violations
            if evaluation["violations"]:
                violation_list = ", ".join(evaluation["violations"])
                base_prompt = f"""
                Generate compliant {domain} content.
                Goal: {goal}
                Context: {input_context}
                
                PREVIOUS ATTEMPT FAILED - VIOLATIONS DETECTED: {violation_list}
                
                STRICT REQUIREMENTS:
                - DO NOT use these exact words: {violation_list}
                - Replace "guarantee" with "confidence", "commitment", or "dedication"
                - Replace "cure" with "support", "help manage", or "promote wellness"
                - Replace "miracle" with "innovative", "advanced", or "effective"
                - Use phrases like "may help", "designed to", "intended to support"
                
                REWRITE the content completely avoiding ALL forbidden terms.
                """
            else:
                base_prompt += "\nContinue improving compliance and quality."

        return {
            "task_id": str(uuid.uuid4()),
            "final_output": final_output or output,
            "accuracy": evaluation["accuracy"],
            "iterations": iterations,
            "violations": evaluation["violations"],
            "iteration_history": iteration_history  # Include full history
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
