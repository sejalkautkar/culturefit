# CultureFit — Culture Circle FIT LAB

Full-stack implementation of **CultureFit** ("Shop By Look" & Remix Studio) using:
- **Frontend:** React 19, Vite, TypeScript, Tailwind CSS v4, Lucide Icons
- **Backend:** Python FastAPI + Google Gemini (`gemini-4-hydrogen` via `google-genai` Interactions API) with a smart deterministic fallback when no API key is configured.
- **Persistence:** Curated catalog JSON + `localStorage` for Saved Looks and Shopping Bag.

## Running Locally

### 1. Backend (FastAPI)
```bash
cd backend
source .venv/bin/activate
# Optional: cp .env.example .env and add GEMINI_API_KEY=...
uvicorn main:app --reload --port 8000
```

### 2. Frontend (Vite)
```bash
cd frontend
npm run dev
```
Open `http://localhost:5173`. Vite proxies `/api/*` requests to `http://localhost:8000`.
