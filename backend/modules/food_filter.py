import pandas as pd
import os

def food_filter(diet_type, category, allergy, budget):
    # Build path to foods.csv
    base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    csv_path = os.path.join(base_dir, "data", "foods.csv")
    
    df = pd.read_csv(csv_path)

    # Filter by diet type
    if diet_type.lower() == "non-veg":
        df = df[df["diet_type"].isin(["non-veg", "veg", "vegan"])]
    elif diet_type.lower() == "veg":
        df = df[df["diet_type"].isin(["veg", "vegan"])]
    elif diet_type.lower() == "vegan":
        df = df[df["diet_type"] == "vegan"]

    # Filter by living type
    df = df[df["living_type"].isin([category.lower(), "both"])]

    # Filter by allergy
    if allergy and allergy.lower() != "none":
        df = df[~df["allergens"].str.contains(allergy.lower(), na=False)]

    # Filter by budget (each food max 40% of daily budget)
    df = df[df["price_inr"] <= budget * 0.4]

    return df