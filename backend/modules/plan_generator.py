def generate_plan(tdee, filtered_df):
    splits = {
        "breakfast": 0.25,
        "lunch":     0.35,
        "dinner":    0.30,
        "snacks":    0.10
    }

    plan = {}
    total_cost = 0

    for meal, pct in splits.items():
        target_cal = tdee * pct

        # Get foods for this meal type and shuffle for variety
        meal_foods = filtered_df[
            filtered_df["meal_type"] == meal
        ].copy().sample(frac=1).reset_index(drop=True)

        selected = []
        total_cal = 0
        meal_cost = 0

        for _, row in meal_foods.iterrows():
            if total_cal + row["calories"] <= target_cal * 1.15:
                item = row.to_dict()
                selected.append(item)
                total_cal += row["calories"]
                meal_cost += row["price_inr"]

        plan[meal] = {
            "foods": selected,
            "total_kcal": round(total_cal),
            "total_protein": round(sum(f["protein"] for f in selected), 1),
            "total_carbs":   round(sum(f["carbs"]   for f in selected), 1),
            "total_fat":     round(sum(f["fat"]      for f in selected), 1),
            "cost":          meal_cost
        }
        total_cost += meal_cost

    plan["total_cost"] = total_cost
    return plan