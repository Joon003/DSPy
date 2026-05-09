# DSPy — Beyond Prompting 🤖

> A **Prompt-Free AI Agent** that automatically generates, evaluates, and refines AI content using rules — without you having to write a single prompt.

---

## 📖 Table of Contents

1. [What is this project?](#-what-is-this-project)
2. [How does it work?](#-how-does-it-work-the-big-idea)
3. [Project Structure](#-project-structure)
4. [Tech Stack](#-tech-stack)
5. [Prerequisites](#-prerequisites)
6. [Setup & Installation](#-setup--installation)
7. [Running the Project](#-running-the-project)
8. [Using the App](#-using-the-app)
9. [API Reference](#-api-reference)
10. [Compliance Rules](#-compliance-rules-the-brain-of-the-agent)
11. [Environment Variables](#-environment-variables)
12. [LLM Backends](#-llm-backends-groq-vs-ollama)
13. [Task History](#-task-history)
14. [Common Errors & Fixes](#-common-errors--fixes)

---

## 🤔 What is this project?

Most AI tools require you to carefully write a "prompt" — a detailed instruction — to get a good response from an AI. This is time-consuming and requires expertise.

**DSPy solves this problem.**

You simply tell it:
- **What you want** (your goal)
- **What domain it belongs to** (marketing, finance, healthcare, etc.)
- **A little context** (some background info)

The system then:
1. Automatically writes the AI prompt for you
2. Sends it to an AI (Groq or Ollama)
3. **Checks** the AI's response against a set of compliance rules
4. If the response **fails** the rules, it automatically **rewrites a better prompt** and tries again
5. Keeps doing this until the output passes — or gives up after 20 tries

This loop of *"generate → evaluate → refine → repeat"* is called **closed-loop optimization**, and it's the core idea of the project.

---

## ⚙️ How Does it Work? (The Big Idea)

Think of it like a factory quality control system:

```
You give a goal
       ↓
Backend writes a prompt automatically
       ↓
AI (Groq or Ollama) generates content
       ↓
Rules checker scans the output
       ↓
Did it PASS? ──YES──→ Return the output ✅
       │
       NO
       ↓
Rewrite the prompt with specific feedback about what went wrong
       ↓
Try again (up to 20 times)
```

The **accuracy score** tells you how clean the output is:
- **100%** = No rule violations at all (perfect)
- **80%** = One violation found
- **60%** = Two violations
- And so on...

The agent targets **95% accuracy** before stopping.

---

## 📁 Project Structure

```
DSpY/
├── venv/                        ← Python virtual environment
└── DSPy/                        ← Main project folder
    ├── .env                     ← Secret keys & configuration
    ├── dspy/                    ← Backend (Python / FastAPI)
    │   ├── main.py              ← The entire backend logic
    │   └── requirements.txt     ← Python dependencies
    ├── src/                     ← Frontend (React / TypeScript)
    │   ├── pages/
    │   │   ├── Index.tsx        ← Home page (task creation & results)
    │   │   ├── Chatbot.tsx      ← Chat-style interface for tasks
    │   │   ├── Tasks.tsx        ← Task history page
    │   │   ├── Documentation.tsx← About Us page
    │   │   └── NotFound.tsx     ← 404 page
    │   ├── components/
    │   │   ├── Header.tsx       ← Navigation bar
    │   │   ├── TaskCreation.tsx ← Form to create a new task
    │   │   ├── ResultsView.tsx  ← Shows the AI output and score
    │   │   ├── TaskCard.tsx     ← Card for each task in history
    │   │   ├── MetricsPanel.tsx ← Shows accuracy & iteration count
    │   │   ├── OutputComparison.tsx ← Before/after output view
    │   │   ├── ValidationSummary.tsx← Rule pass/fail summary
    │   │   ├── HumanReviewPanel.tsx ← Manual review section
    │   │   ├── WelcomeSection.tsx   ← Landing welcome UI
    │   │   └── NavLink.tsx      ← Navigation link helper
    │   ├── services/
    │   │   ├── api.ts           ← Talks to the backend API
    │   │   └── taskStorage.ts   ← Saves task history in browser
    │   ├── hooks/               ← Custom React hooks
    │   ├── lib/                 ← Utility functions
    │   ├── App.tsx              ← App router setup
    │   └── main.tsx             ← React app entry point
    ├── public/                  ← Static files (logo, icons)
    ├── package.json             ← Frontend dependencies
    ├── vite.config.ts           ← Vite build tool config
    └── tailwind.config.ts       ← Tailwind CSS config
```

---

## 🛠️ Tech Stack

### Backend
| Technology | Purpose |
|---|---|
| **Python 3.13** | Programming language |
| **FastAPI** | Web framework for building the API |
| **Uvicorn** | Server that runs the FastAPI app |
| **python-dotenv** | Reads secrets from the `.env` file |
| **requests** | Makes HTTP calls to Groq and Ollama |
| **Groq API** | Cloud-based LLM (fast, free tier available) |
| **Ollama** | Local LLM runner (works offline) |

### Frontend
| Technology | Purpose |
|---|---|
| **React 18** | JavaScript UI framework |
| **TypeScript** | Typed JavaScript for fewer bugs |
| **Vite** | Super-fast development server |
| **Tailwind CSS** | Styling with utility classes |
| **shadcn/ui** | Pre-built beautiful UI components |
| **React Router** | Navigation between pages |
| **TanStack Query** | Data fetching & caching |
| **Recharts** | Charts and graphs |
| **Lucide React** | Icons |

---

## ✅ Prerequisites

Before you start, make sure you have these installed on your computer:

1. **Python 3.10 or higher** — [Download here](https://www.python.org/downloads/)
   - Check: `python --version`

2. **Node.js 18 or higher** — [Download here](https://nodejs.org/)
   - Check: `node --version`

3. **A Groq API key** (free) — [Get one here](https://console.groq.com/)
   - OR install **Ollama** (local, no internet needed) — [Download here](https://ollama.ai/)

---

## 📦 Setup & Installation

### Step 1 — Clone / Open the Project
Make sure you're in the root project folder:
```
C:\Users\asc03\OneDrive\Desktop\DSpY\
```

### Step 2 — Activate the Python Virtual Environment
```powershell
venv\Scripts\activate
```
You should see `(venv)` at the start of your terminal line.

### Step 3 — Install Backend Dependencies
```powershell
cd DSPy\dspy
pip install -r requirements.txt
```

### Step 4 — Install Frontend Dependencies
```powershell
cd ..        # go back to DSPy folder
npm install
```

### Step 5 — Set Up Your Environment Variables
Open the file `DSPy\.env` and fill in your details:
```env
# Backend API URL (where frontend talks to backend)
VITE_API_URL=http://localhost:8000

# Your Groq API key (get one free at console.groq.com)
GROQ_API_KEY=your_groq_api_key_here

# Which Groq model to use
GROQ_MODEL=llama-3.1-8b-instant
```

> **Don't have Groq?** Leave `GROQ_API_KEY` empty and install Ollama instead:
> ```
> ollama pull llama3.2:3b
> ```

---

## 🚀 Running the Project

You need to run **two servers at the same time** — one for the backend, one for the frontend. Open **two separate terminal windows**.

### Terminal 1 — Start the Backend Server

```powershell
# Activate virtual environment
venv\Scripts\activate

# Go to backend folder
cd DSPy\dspy

# Start the backend
python -m uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

You should see:
```
INFO: Uvicorn running on http://0.0.0.0:8000
INFO: Started reloader process
```

> ⚠️ **Important:** Always use `python -m uvicorn` instead of just `uvicorn` on Windows.

### Terminal 2 — Start the Frontend Server

```powershell
# Activate virtual environment
venv\Scripts\activate

# Go to frontend folder
cd DSPy

# Start the frontend
npm run dev
```

You should see something like:
```
VITE ready in 300ms
➜  Local:   http://localhost:8080/
```

### Open the App
Go to your browser and visit: **http://localhost:8080**

---

## 🖥️ Using the App

### Page 1 — Home (Task Runner)
This is the main page. Here's how to use it:

1. Click **"Create Task"** button on the welcome screen
2. Fill in the form:
   - **Goal**: What do you want the AI to write? (e.g., "Write a product description for a health supplement")
   - **Domain**: What category is it? (Marketing, Finance, Legal, Healthcare, etc.)
   - **Context**: Any extra details the AI should know (e.g., "The product is made from natural herbs and targets immune health")
3. Click **Submit**
4. Wait while the AI works (it may take a few seconds to a minute)
5. See the results — including the final output, accuracy score, how many iterations it took, and any rule violations

### Page 2 — Chatbot
A conversational interface for the same task. Instead of filling a form, you talk to a bot:
- Bot asks: *"What's your goal?"*
- You type your answer
- Bot asks: *"Which domain?"* — you click a button to choose
- Bot asks: *"Any context?"*
- You type, then it processes and shows you the result in the chat

### Page 3 — Tasks (History)
See all the tasks you've previously run. Each task shows:
- The goal and domain
- Accuracy score
- Number of iterations
- Click any task to see full details

You can also **delete individual tasks** or **clear all history**.

### Page 4 — About Us
Information about the project and its vision.

---

## 🔌 API Reference

The backend runs at `http://localhost:8000`. Here are the available endpoints:

### `POST /agent/run`
Run the AI agent on a new task.

**Request body:**
```json
{
  "goal": "Write a product description for a health supplement",
  "domain": "marketing",
  "input_context": "The product supports immune health using natural ingredients"
}
```

**Response:**
```json
{
  "task_id": "abc-123-...",
  "final_output": "Discover our advanced wellness formula...",
  "accuracy": 100,
  "iterations": 2,
  "violations": [],
  "iteration_history": [
    {
      "iteration": 1,
      "output": "...",
      "score": 80,
      "violations": ["guaranteed"],
      "accuracy": 80
    },
    {
      "iteration": 2,
      "output": "...",
      "score": 100,
      "violations": [],
      "accuracy": 100
    }
  ]
}
```

### `GET /agent/diagnostic`
Check which LLM backend is active.

**Response:**
```json
{
  "backend": "groq",
  "groq_key_present": true,
  "groq_key_preview": "gsk_aZ...7vre"
}
```

### `GET /agent/test_groq`
Send a quick test message to Groq to verify your API key works.

**Response:**
```json
{
  "ok": true,
  "raw_response": "Hello from Groq!"
}
```

### `GET /docs`
Interactive API documentation (Swagger UI). Visit `http://localhost:8000/docs` in your browser to test the API directly.

---

## 🚦 Compliance Rules (The Brain of the Agent)

The backend has a built-in list of **forbidden words and phrases** that the AI output must not contain. These protect against unethical content in regulated industries.

| Category | Forbidden Examples |
|---|---|
| **Absolute Guarantees** | "guaranteed", "100% success", "risk-free", "never fails" |
| **Medical Claims** | "cure", "treat disease", "FDA approved", "clinically proven" |
| **Financial Promises** | "get rich quick", "double your money", "instant profit" |
| **Pressure Tactics** | "act now or miss out", "limited time only", "once in a lifetime" |
| **Unrealistic Claims** | "miracle", "secret formula", "revolutionary breakthrough" |

**How the scoring works:**
- Start with 100% accuracy
- Each violation found: **-20 points**
- Minimum score: **50%**
- Target to stop iterating: **95%**
- Maximum retries: **20 iterations**

When the agent finds violations, it tells the AI exactly what words to avoid and what to use instead (e.g., replace "guarantee" with "confidence" or "commitment").

---

## 🔐 Environment Variables

The `.env` file lives at `DSPy\.env`. Here are all the variables you can set:

| Variable | Required | Default | Description |
|---|---|---|---|
| `GROQ_API_KEY` | No* | — | Your Groq API key. Get one free at console.groq.com |
| `GROQ_MODEL` | No | `llama3-70b-8192` | Which Groq model to use |
| `GROQ_MAX_TOKENS` | No | `512` | Max tokens in each response |
| `VITE_API_URL` | No | `http://localhost:8000` | URL of the backend (used by frontend) |

*If you don't set `GROQ_API_KEY`, the system falls back to local Ollama.

---

## 🤖 LLM Backends: Groq vs Ollama

The project supports two ways to power the AI:

### Option A — Groq (Recommended for beginners)
- **What it is:** A cloud service that runs AI models very fast
- **Cost:** Free tier available with generous limits
- **Speed:** Very fast (usually under 3 seconds per response)
- **Setup:** Just add your API key to `.env`
- **Get key:** [console.groq.com](https://console.groq.com)

### Option B — Ollama (Works offline)
- **What it is:** Runs AI models directly on your own computer
- **Cost:** Completely free
- **Speed:** Slower (depends on your computer's hardware)
- **Setup:** Install Ollama, then download a model:
  ```powershell
  # Install Ollama from https://ollama.ai
  # Then download the model:
  ollama pull llama3.2:3b
  # Start Ollama (it runs in the background)
  ollama serve
  ```
- The app will use **Groq** if `GROQ_API_KEY` is set, otherwise it **automatically falls back to Ollama**

---

## 💾 Task History

All your completed tasks are automatically saved in your **browser's localStorage** — no database needed.

- Tasks are saved with full details: goal, domain, context, final output, accuracy, violations, and the full iteration history
- They persist between browser sessions
- You can delete individual tasks or clear everything from the **Tasks** page
- The storage key used is: `dspy_task_history`

> **Note:** Since history is stored in your browser, it's tied to that specific browser on that specific computer. It won't sync across devices.

---

## ❌ Common Errors & Fixes

### `uvicorn is not recognized`
**Fix:** Use `python -m uvicorn` instead of just `uvicorn`:
```powershell
python -m uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### `psycopg2-binary` build failure during `pip install`
**Fix:** This package is not used in the project. It has been removed from `requirements.txt`. If you see this, make sure your `requirements.txt` does not include `psycopg2-binary`.

### `pydantic-core` metadata generation failed
**Fix:** This happens on Python 3.13 when old versions of pydantic are pinned. The fix is to use `pydantic>=2.7.0` (already done in the updated `requirements.txt`).

### Backend says `GROQ_API_KEY not found`
**Fix:** Check your `.env` file is in the `DSPy/` folder (not inside `DSPy/dspy/`). The backend searches up the folder tree to find it.

### Frontend shows `Failed to generate content`
**Fix:** Make sure the backend server is running on port 8000 before using the frontend. Run Terminal 1 first, then Terminal 2.

### Ollama connection error
**Fix:** Make sure Ollama is installed and running:
```powershell
ollama serve
```
Then in a separate terminal:
```powershell
ollama pull llama3.2:3b
```

---

## 📝 Quick Start Summary

```powershell
# Terminal 1 — Backend
venv\Scripts\activate
cd DSPy\dspy
python -m uvicorn main:app --reload --host 0.0.0.0 --port 8000

# Terminal 2 — Frontend
venv\Scripts\activate
cd DSPy
npm run dev
```

Then open: **http://localhost:8080** 🎉

---

## 📄 License

© 2026 DSPy — Beyond Prompting. MVP v1.0
