from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from modules.calculator import calculate_bmi, calculate_tdee
from modules.food_filter import food_filter
from modules.plan_generator import generate_plan
from modules.api_client import get_ai_insights

app = FastAPI(title="AI Diet Recommendation Agent")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class UserProfile(BaseModel):
    name:     str
    age:      int   = Field(..., ge=10, le=80)
    gender:   str
    weight:   float = Field(..., ge=30, le=200)
    height:   float = Field(..., ge=100, le=220)
    activity: str
    goal:     str
    diet:     str
    allergy:  str
    category: str
    budget:   int   = Field(..., ge=50, le=500)


@app.get("/health")
def health():
    return {"status": "ok"}


@app.post("/generate-plan")
def generate(profile: UserProfile):
    try:
        bmi_data     = calculate_bmi(profile.weight, profile.height)
        calorie_data = calculate_tdee(
            profile.age, profile.weight, profile.height,
            profile.gender, profile.activity, profile.goal
        )
        foods = food_filter(
            profile.diet, profile.category,
            profile.allergy, profile.budget
        )

        if foods.empty:
            raise HTTPException(
                status_code=400,
                detail="No foods match your filters. Try a higher budget or different preferences."
            )

        plan     = generate_plan(calorie_data["tdee"], foods)
        insights = get_ai_insights(profile.dict(), plan)

        return {
            "bmi":      bmi_data,
            "calories": calorie_data,
            "plan":     plan,
            "insights": insights
        }

    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/regenerate")
def regenerate(profile: UserProfile):
    return generate(profile)


@app.get("/weekly-plan")
def weekly_plan(
    diet: str, category: str, allergy: str, budget: int,
    weight: float = 70, age: int = 25,
    gender: str = "male", activity: str = "moderate", goal: str = "maintain"
):
    try:
        calorie_data = calculate_tdee(age, weight, 170, gender, activity, goal)
        foods = food_filter(diet, category, allergy, budget)

        if foods.empty:
            raise HTTPException(status_code=400, detail="No foods match filters.")

        weekly = []
        for day in range(1, 8):
            daily_plan = generate_plan(calorie_data["tdee"], foods)
            weekly.append({"day": day, "plan": daily_plan})

        return {"weekly_plan": weekly}

    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))