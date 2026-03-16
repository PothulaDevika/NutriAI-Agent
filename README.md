# NutriAI Agent

> A full-stack AI-powered diet recommendation system that generates personalized daily meal plans tailored for Indian users — built with FastAPI, React, and Claude AI.

[![FastAPI](https://img.shields.io/badge/FastAPI-0.100+-009688?style=flat&logo=fastapi)](https://fastapi.tiangolo.com)
[![React](https://img.shields.io/badge/React-18.0+-61DAFB?style=flat&logo=react)](https://reactjs.org)
[![Python](https://img.shields.io/badge/Python-3.11+-3776AB?style=flat&logo=python)](https://python.org)
[![Vite](https://img.shields.io/badge/Vite-5.0+-646CFF?style=flat&logo=vite)](https://vitejs.dev)
[![Claude AI](https://img.shields.io/badge/Claude-Sonnet_4-FF6B35?style=flat)](https://anthropic.com)

---

## Table of Contents

- [Overview](#overview)
- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [API Reference](#api-reference)
- [Nutrition Logic](#nutrition-logic)
- [Food Database Schema](#food-database-schema)
- [Known Limitations](#known-limitations)
- [Roadmap](#roadmap)

---

## Overview

NutriAI Agent solves a practical problem: most diet apps are either too expensive, not localized, or too generic for Indian users — especially students and young professionals with tight budgets.

The system takes a user's physical profile and preferences through a 4-step form, runs calorie calculations server-side, filters a curated Indian food database, and augments the output with personalized AI-generated tips via the Anthropic Claude API.

**Core capabilities:**

- Calculates BMI and TDEE using the Mifflin-St Jeor formula
- Distributes daily calories across 4 meals (25 / 35 / 30 / 10 split)
- Filters foods by diet type, living situation, allergies, and budget
- Calls Claude API for contextual diet insights with static fallback
- Adapts cost display based on living category (hostel / home / bachelor)

---

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        Browser                              │
│              React 18 + Vite  (port 5173)                   │
│                                                             │
│  Step1 → Step2 → Step3 → Step4 ──POST /generate-plan──►    │
│                                                    ▼        │
└─────────────────────────────────────────────────────────────┘
                                                    │
                                                    ▼
┌─────────────────────────────────────────────────────────────┐
│                   FastAPI  (port 8001)                      │
│                                                             │
│   main.py                                                   │
│     ├── calculator.py      BMI + TDEE (Mifflin-St Jeor)    │
│     ├── food_filter.py     Filter foods.csv                 │
│     ├── plan_generator.py  Distribute calories across meals │
│     └── api_client.py      Claude API + fallback            │
│                                                             │
│   External APIs                                             │
│     ├── Anthropic Claude   AI diet insights                 │
│     └── Nutritionix        Real-time nutrition data (opt.)  │
└─────────────────────────────────────────────────────────────┘
```

---

## Tech Stack

| Layer | Technology | Purpose |
|---|---|---|
| Frontend Framework | React 18 + Vite | UI and routing |
| Styling | Tailwind CSS | Utility-first styling |
| HTTP Client | Axios | API calls to backend |
| Backend Framework | FastAPI | REST API server |
| Runtime | Python 3.11 | Backend language |
| Data Processing | Pandas, NumPy | CSV filtering and calculations |
| AI Insights | Anthropic Claude API | Personalized diet tips |
| Nutrition Data | Nutritionix API | Real-time food macros (optional) |
| Config | python-dotenv | Environment variable management |

---

## Project Structure

```
diet_agent/
│
├── backend/
│   ├── data/
│   │   └── foods.csv                  # Curated Indian food database (78+ items)
│   │
│   ├── modules/
│   │   ├── __init__.py
│   │   ├── calculator.py              # BMI, BMR, TDEE functions
│   │   ├── food_filter.py             # Filter by diet type, living, allergy, budget
│   │   ├── plan_generator.py          # Calorie distribution + meal assembly
│   │   └── api_client.py              # Claude + Nutritionix API calls with fallback
│   │
│   ├── main.py                        # FastAPI app, CORS, Pydantic models, routes
│   ├── .env                           # Secret keys — never commit
│   ├── .env.example                   # Template for contributors
│   └── requirements.txt
│
├── diet_agent_frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Profile.jsx            # Step 1 — Name, age, gender, living category
│   │   │   ├── Body.jsx               # Step 2 — Weight, height, activity, goal
│   │   │   ├── Diet.jsx               # Step 3 — Diet type, allergies
│   │   │   ├── Budget.jsx             # Step 4 — Budget slider, API call, loading state
│   │   │   └── Results.jsx            # Dashboard — metrics, meals, AI tips, actions
│   │   │
│   │   └── App.jsx                    # Global state, step routing, regenerate handler
│   │
│   ├── .env                           # VITE_API_URL — never commit
│   ├── .env.example                   # Template for contributors
│   └── package.json
│
└── README.md
```

---

## Getting Started

### Prerequisites

- Python 3.11 or higher
- Node.js 18 or higher
- An Anthropic API key → [console.anthropic.com](https://console.anthropic.com)
- Git

---

### 1. Clone the repository

```bash
git clone https://github.com/PothulaDevika/NutriAI-Agent.git
cd NutriAI-Agent
```

---

### 2. Backend setup

```bash
cd backend

# Create and activate virtual environment
python -m venv venv
source venv/bin/activate        # Mac / Linux
venv\Scripts\activate           # Windows

# Install dependencies
pip install -r requirements.txt

# Configure environment
cp .env.example .env
# Edit .env and add your API keys
```

Start the development server:

```bash
uvicorn main:app --reload --port 8001
```

Verify at `http://localhost:8001/health` — should return `{"status": "ok"}`

Interactive API docs available at `http://localhost:8001/docs`

---

### 3. Frontend setup

```bash
cd diet_agent_frontend

# Install dependencies
npm install

# Configure environment
cp .env.example .env
# .env should contain: VITE_API_URL=http://localhost:8001
```

Start the development server:

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

---

### 4. Running both services

You need two terminals open simultaneously:

**Terminal 1 — Backend:**
```bash
cd backend && source venv/bin/activate && uvicorn main:app --reload --port 8001
```

**Terminal 2 — Frontend:**
```bash
cd diet_agent_frontend && npm run dev
```

---

## Environment Variables

### `backend/.env`

```env
# Required
ANTHROPIC_API_KEY=sk-ant-...

# Optional — falls back to foods.csv if not set
NUTRITIONIX_APP_ID=your_app_id
NUTRITIONIX_API_KEY=your_api_key
```

### `diet_agent_frontend/.env`

```env
VITE_API_URL=http://localhost:8001
```

> **Note:** Both `.env` files are git-ignored. Never commit API keys. Use `.env.example` as a reference template.

---

## API Reference

### `POST /generate-plan`

Generates a personalized daily meal plan.

**Request body:**

```json
{
  "name":     "Rahul",
  "age":      22,
  "gender":   "male",
  "weight":   68.0,
  "height":   172.0,
  "activity": "moderate",
  "goal":     "loss",
  "diet":     "veg",
  "allergy":  "none",
  "category": "hostel",
  "budget":   150
}
```

**Field reference:**

| Field | Type | Accepted values |
|---|---|---|
| gender | string | `male` `female` `other` |
| activity | string | `sedentary` `moderate` `active` |
| goal | string | `loss` `maintain` `gain` |
| diet | string | `veg` `non-veg` `vegan` |
| allergy | string | `none` `dairy` `gluten` `nuts` |
| category | string | `hostel` `home` `bachelor` |
| budget | integer | 50 – 500 |

**Response:**

```json
{
  "bmi": {
    "bmi": 23.0,
    "status": "Normal"
  },
  "calories": {
    "tdee": 2100,
    "protein_target": 92
  },
  "plan": {
    "breakfast": {
      "foods": [{ "name": "Vegetable poha", "calories": 180.5, "protein": 4.9, "price_inr": 20 }],
      "total_kcal": 525,
      "total_protein": 18.3,
      "total_carbs": 72.1,
      "total_fat": 12.4,
      "cost": 65
    },
    "lunch":   {},
    "dinner":  {},
    "snacks":  {},
    "total_cost": 245
  },
  "insights": "1. Eat meals at consistent times daily...\n2. Drink 2-3 litres of water..."
}
```

---

### `POST /regenerate`

Returns a new variation of the meal plan for the same profile. Internally shuffles food selection before filtering.

Same request and response shape as `/generate-plan`.

---

### `GET /weekly-plan`

Returns 7 different daily plans.

**Query parameters:** `diet`, `category`, `allergy`, `budget`, `weight`, `age`, `gender`, `activity`, `goal`

---

### `GET /health`

Returns `{"status": "ok"}`. Used for uptime checks.

---

## Nutrition Logic

### BMI

```
BMI = weight_kg / (height_m)²
```

| Range | Classification |
|---|---|
| < 18.5 | Underweight |
| 18.5 – 24.9 | Normal |
| 25 – 29.9 | Overweight |
| ≥ 30 | Obese |

---

### BMR — Mifflin-St Jeor Formula

```
Male:   BMR = (10 × weight) + (6.25 × height) − (5 × age) + 5
Female: BMR = (10 × weight) + (6.25 × height) − (5 × age) − 161
```

---

### TDEE

```
Sedentary  →  BMR × 1.200
Moderate   →  BMR × 1.375
Active     →  BMR × 1.550
```

---

### Goal Adjustment

```
Weight loss  →  TDEE − 300 kcal
Maintain     →  TDEE
Weight gain  →  TDEE + 300 kcal
```

---

### Protein Target

```
Protein (g) = body weight (kg) × 1.35
```

---

### Meal Calorie Distribution

```
Breakfast  →  25%
Lunch      →  35%
Dinner     →  30%
Snacks     →  10%
```

---

## Food Database Schema

File: `backend/data/foods.csv`

| Column | Type | Example |
|---|---|---|
| id | integer | 1 |
| name | string | Vegetable poha |
| meal_type | string | breakfast |
| calories | float | 180.5 |
| protein | float | 4.9 |
| carbs | float | 21.5 |
| fat | float | 8.1 |
| fiber | float | 3.8 |
| price_inr | integer | 20 |
| diet_type | string | veg |
| living_type | string | both |
| allergens | string | none |

**diet_type values:** `veg` `non-veg` `vegan`

**living_type values:** `hostel` `home` `both`

**allergens values:** `none` `dairy` `gluten` `nuts` — comma-separated for multiple

The database can be extended to 200+ items without any code changes. Adding new rows to `foods.csv` is all that is required.

---

## Known Limitations

- Food database is limited to 78 items. Low budget combined with restrictive filters may return no results. Minimum recommended budget is ₹150/day.
- The Nutritionix integration is scaffolded in `api_client.py` but not wired into the main meal plan flow. It is available for future use.
- Calorie totals per meal may slightly exceed targets by up to 15% due to discrete food item sizes.
- No user authentication. All state is session-only and lost on page refresh.

---

## Roadmap

- [ ] Weekly and monthly meal planning
- [ ] User authentication and saved meal history
- [ ] Real-time food price integration
- [ ] Regional cuisine support — South Indian, Punjabi, Bengali
- [ ] Grocery shopping list export
- [ ] Mobile app — React Native
- [ ] Fitness tracker integration
- [ ] Nutritionix API fully wired into meal plan generation
- [ ] Docker Compose setup for one-command local run

---

## Contributing

1. Fork the repository
2. Create a feature branch — `git checkout -b feature/your-feature`
3. Commit your changes — `git commit -m "feat: add your feature"`
4. Push to the branch — `git push origin feature/your-feature`
5. Open a Pull Request

Please do not commit `.env` files or API keys. Use `.env.example` as the reference template.

---

## License

This project is for educational purposes.

---

*Built with FastAPI + React + Claude AI*