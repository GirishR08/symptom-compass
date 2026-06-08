# 🧭 Symptom Compass

**Your 30-day health pattern, decoded.**

Symptom Compass helps people with chronic conditions (fibromyalgia, migraines, chronic fatigue, long COVID) discover the hidden patterns controlling their symptoms — something doctors don't have time to find and existing apps don't try to show.

## The Problem

60M+ Americans with chronic conditions collect years of health data but have no tool to synthesize it into actionable insights. They know *something* is making them worse — but not what, or when.

## The Solution

Enter 30 days of symptom severity + daily factors (sleep, stress, activity, weather sensitivity). Symptom Compass:

1. **Runs correlation analysis** to find which factors most strongly predict your symptom flares
2. **Renders The Compass** — a radar chart comparing your factor profiles on flare days vs. good days
3. **Generates Insight Cards** — plain-English pattern summaries with your actual numbers
4. **Delivers Personalized Recommendations** — ranked by predicted impact on *your* data, not population statistics

## Demo

[Live demo](https://symptom-compass.vercel.app) · [Video walkthrough](#)

**Sample patient:** Alex Chen, 32 — Fibromyalgia — 30 days of data

## Tech Stack

- **Frontend:** Next.js 14 + TypeScript + Tailwind CSS
- **Charts:** Recharts (RadarChart for The Compass, ComposedChart for Timeline)
- **Analysis:** Client-side Pearson correlation (pandas/scipy-inspired, pure TypeScript)
- **Deployment:** Vercel
- **Backend (optional):** FastAPI + Python (scipy) — `backend/main.py`

## Running Locally

```bash
# Frontend
cd frontend
npm install
npm run dev
# → Open http://localhost:3000

# Backend (optional — analysis also runs client-side)
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
# → API at http://localhost:8000/docs
```

## Screenshots

*[Add screenshots here before submission]*

## Built For

[Hack for Humanity | Summer 2026](https://hack-for-humanity-summer-26.devpost.com/) — AI for Mental and Physical Health

## License

MIT
