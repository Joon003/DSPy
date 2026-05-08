from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import requests
import uuid
from typing import Dict, Any
import os
from dotenv import load_dotenv, find_dotenv

# Load environment from the nearest .env (searches up the tree). This ensures
# the project's .env at the repository root is found even if the server is
# started from the `dspy` subfolder.
load_dotenv(find_dotenv())

# Diagnostic: print which LLM backend will be used at startup
if os.getenv("GROQ_API_KEY"):
    print("GROQ_API_KEY detected: using GROQ API for LLM calls")
else:
    print("GROQ_API_KEY not found: falling back to local Ollama")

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

# -------------------- LLM CALLS (GROQ + Ollama fallback) --------------------
def call_groq(prompt: str) -> str:
    api_key = os.getenv("GROQ_API_KEY")
    if not api_key:
        raise Exception("GROQ_API_KEY is not set in the environment")

    api_url = "https://api.groq.com/openai/v1/chat/completions"
    model = os.getenv("GROQ_MODEL", "llama3-70b-8192")

    headers = {
        "Authorization": f"Bearer {api_key}",
        "Content-Type": "application/json"
    }

    payload = {
        "model": model,
        "messages": [
            {"role": "user", "content": prompt}
        ],
        "temperature": 0.7,
        "max_tokens": int(os.getenv("GROQ_MAX_TOKENS", "512"))
    }

    try:
        response = requests.post(api_url, headers=headers, json=payload, timeout=30)
        response.raise_for_status()
        data = response.json()

        return data["choices"][0]["message"]["content"]

    except requests.exceptions.HTTPError as e:
        raise Exception(f"Groq API error: {response.text}")
    except requests.exceptions.Timeout:
        raise Exception("Groq request timed out.")
    except KeyError:
        raise Exception(f"Unexpected Groq response format: {data}")

def call_local_ollama(prompt: str) -> str:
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


def call_llm(prompt: str) -> str:
    # Prefer GROQ if API key is present, otherwise fallback to local Ollama
    if os.getenv("GROQ_API_KEY"):
        return call_groq(prompt)
    return call_local_ollama(prompt)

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
            output = call_llm(base_prompt)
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


@app.get("/agent/diagnostic")
def agent_diagnostic():
    try:
        groq_present = bool(os.getenv("GROQ_API_KEY"))
        backend = "groq" if groq_present else "ollama"
        key_preview = None
        if groq_present:
            k = os.getenv("GROQ_API_KEY") or ""
            key_preview = (k[:6] + "..." + k[-6:]) if len(k) > 12 else "*****"

        return {
            "backend": backend,
            "groq_key_present": groq_present,
            "groq_key_preview": key_preview
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/agent/test_groq")
def agent_test_groq():
    """Temporary diagnostic endpoint: calls Groq directly with a small test prompt
    and returns the raw response or error to help debugging."""
    try:
        if not os.getenv("GROQ_API_KEY"):
            raise Exception("GROQ_API_KEY not set; cannot test Groq")

        sample_prompt = "Say hello from Groq. Respond with short plain text."
        resp = call_groq(sample_prompt)
        return {"ok": True, "raw_response": resp}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
