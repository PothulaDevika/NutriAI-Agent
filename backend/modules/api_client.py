import os
import requests
from dotenv import load_dotenv

load_dotenv()

def get_ai_insights(profile: dict, plan: dict) -> str:
    try:
        api_key = os.getenv("ANTHROPIC_API_KEY")
        if not api_key:
            raise ValueError("ANTHROPIC_API_KEY not found in .env")

        prompt = (
            f"User profile: {profile['name']}, {profile['age']} years old, "
            f"{profile['weight']}kg, {profile['height']}cm, "
            f"goal: {profile['goal']}, diet: {profile['diet']}, "
            f"budget: Rs.{profile['budget']}/day, "
            f"living situation: {profile['category']}. "
            f"Give exactly 2 short practical personalized Indian diet tips. "
            f"Keep total response under 80 words. Number them 1. and 2."
        )

        headers = {
            "x-api-key": api_key,
            "anthropic-version": "2023-06-01",
            "content-type": "application/json"
        }

        body = {
            "model": "claude-sonnet-4-6",
            "max_tokens": 150,
            "messages": [{"role": "user", "content": prompt}]
        }

        res = requests.post(
            "https://api.anthropic.com/v1/messages",
            json=body,
            headers=headers,
            timeout=10
        )
        res.raise_for_status()
        return res.json()["content"][0]["text"]

    except Exception as e:
        print(f"Claude API error: {e}")
        # Fallback static tips
        return (
            "1. Eat meals at consistent times daily — this regulates metabolism "
            "and reduces unnecessary snacking.\n"
            "2. Drink 2-3 litres of water throughout the day, especially before meals, "
            "to aid digestion and control portion sizes."
        )