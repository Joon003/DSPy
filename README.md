# Aura AI - Prompt-Free AI Agent

A full-stack application combining a React/TypeScript frontend with a DSPy-powered FastAPI backend for intelligent content generation.

## Project Overview

This project integrates:
- **Frontend**: React + Vite + TypeScript + TailwindCSS + shadcn-ui
- **Backend**: FastAPI + DSPy + Ollama (AI Agent Optimizer)

## Quick Start

### Prerequisites

- Node.js 18+ and npm
- Python 3.8+
- [Ollama](https://ollama.ai/) installed and running
- Llama3.2:3b model: `ollama pull llama3.2:3b`

### Installation

1. **Clone and navigate to the project:**
   ```sh
   cd c:\Users\Bhanu Srivastava\Desktop\Projects\aura-ai
   ```

2. **Install frontend dependencies:**
   ```sh
   npm install
   ```

3. **Install backend dependencies:**
   ```sh
   cd dspy
   backend\venv\Scripts\activate
   pip install -r requirements.txt
   ```

### Running the Application

**Terminal 1 - Start Backend:**
```sh
cd dspy
start_backend.bat
```

**Terminal 2 - Start Frontend:**
```sh
npm run dev
```

- **Frontend**: http://localhost:8080
- **Backend API**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs

For detailed setup and troubleshooting, see [INTEGRATION.md](INTEGRATION.md).

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/features/custom-domain#custom-domain)
