def calculate_bmi(weight_kg, height_cm):
    h = height_cm / 100
    bmi = round(weight_kg / (h ** 2), 1)
    
    if bmi < 18.5:
        status = "Underweight"
    elif bmi < 25:
        status = "Normal"
    elif bmi < 30:
        status = "Overweight"
    else:
        status = "Obese"
    
    return {"bmi": bmi, "status": status}


def calculate_tdee(age, weight, height, gender, activity, goal):
    # BMR using Mifflin-St Jeor formula
    if gender.lower() == "male":
        bmr = (10 * weight) + (6.25 * height) - (5 * age) + 5
    else:
        bmr = (10 * weight) + (6.25 * height) - (5 * age) - 161

    # Activity multiplier
    factors = {
        "sedentary": 1.2,
        "moderate":  1.375,
        "active":    1.55
    }
    tdee = bmr * factors.get(activity.lower(), 1.2)

    # Goal adjustment
    if goal.lower() == "loss":
        tdee -= 300
    elif goal.lower() == "gain":
        tdee += 300

    protein_target = round(weight * 1.35)

    return {
        "tdee": round(tdee),
        "protein_target": protein_target
    }