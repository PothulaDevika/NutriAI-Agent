import React from "react";

const Results = ({ user, plan, regenerate }) => {
  const bmi = plan?.bmi;
  const calories = plan?.calories;
  const mealPlan = plan?.plan;
  const insights = plan?.insights;

  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 p-6">
      <h2 className="text-4xl font-extrabold text-center text-white mb-8">
        Your Diet Plan
      </h2>

      {/* Metric Cards */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-gradient-to-r from-green-300 to-green-500 p-4 rounded-2xl shadow-lg text-white">
          <h3 className="font-bold text-lg">BMI</h3>
          <p className="text-2xl mt-2">{bmi?.bmi}</p>
          <p className="text-sm">{bmi?.status}</p>
        </div>

        <div className="bg-gradient-to-r from-yellow-300 to-yellow-500 p-4 rounded-2xl shadow-lg text-white">
          <h3 className="font-bold text-lg">Calories</h3>
          <p className="text-2xl mt-2">{calories?.tdee} kcal</p>
        </div>

        <div className="bg-gradient-to-r from-red-300 to-red-500 p-4 rounded-2xl shadow-lg text-white">
          <h3 className="font-bold text-lg">Protein Target</h3>
          <p className="text-2xl mt-2">{calories?.protein_target}g</p>
        </div>

        <div className="bg-gradient-to-r from-purple-300 to-purple-500 p-4 rounded-2xl shadow-lg text-white">
          <h3 className="font-bold text-lg">Estimated Cost</h3>
          {user.category === "hostel" ? (
            <>
              <p className="text-2xl mt-2">₹0 / day</p>
              <p className="text-xs mt-1 opacity-80">Covered in mess fee</p>
            </>
          ) : user.category === "home" ? (
            <>
              <p className="text-2xl mt-2">₹0 / day</p>
              <p className="text-xs mt-1 opacity-80">Home cooked — no extra cost</p>
            </>
          ) : (
            <>
              <p className="text-2xl mt-2">₹{mealPlan?.total_cost}</p>
              <p className="text-xs mt-1 opacity-80">Ingredient cost estimate</p>
            </>
          )}
        </div>
      </div>

      {/* User Profile Strip */}
      <div className="bg-white bg-opacity-20 rounded-2xl p-3 mb-6 flex flex-wrap gap-2">
        <span className="bg-white text-purple-700 px-3 py-1 rounded-full text-sm font-semibold">{user.name}</span>
        <span className="bg-white text-purple-700 px-3 py-1 rounded-full text-sm font-semibold">{user.age} yrs</span>
        <span className="bg-white text-purple-700 px-3 py-1 rounded-full text-sm font-semibold capitalize">{user.gender}</span>
        <span className="bg-white text-purple-700 px-3 py-1 rounded-full text-sm font-semibold capitalize">{user.category}</span>
        <span className="bg-white text-purple-700 px-3 py-1 rounded-full text-sm font-semibold capitalize">{user.diet}</span>
        <span className="bg-white text-purple-700 px-3 py-1 rounded-full text-sm font-semibold capitalize">Goal: {user.goal}</span>
        <span className="bg-white text-purple-700 px-3 py-1 rounded-full text-sm font-semibold">₹{user.budget}/day</span>
      </div>

      {/* Meal Cards */}
      <div className="space-y-4 mb-6">
        {["breakfast", "lunch", "dinner", "snacks"].map((meal) => (
          <div key={meal} className="bg-white p-4 rounded-2xl shadow-lg">
            <h3 className="text-xl font-bold capitalize mb-3 text-purple-700">
              {meal} — {mealPlan?.[meal]?.total_kcal} kcal
            </h3>
            {mealPlan?.[meal]?.foods?.length > 0 ? (
              <ul className="space-y-1">
                {mealPlan[meal].foods.map((f, i) => (
                  <li key={i} className="flex justify-between text-sm border-b pb-1">
                    <span>{f.name}</span>
                    <span className="text-gray-500">
                      {f.calories} kcal | P: {f.protein}g | ₹{f.price_inr}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-400 text-sm">No foods found for this meal</p>
            )}
            <div className="flex justify-between mt-2">
              <span className="text-sm text-gray-500">
                P: {mealPlan?.[meal]?.total_protein}g | 
                C: {mealPlan?.[meal]?.total_carbs}g | 
                F: {mealPlan?.[meal]?.total_fat}g
              </span>
              <span className="text-sm text-gray-600 font-semibold">
                Meal cost: ₹{mealPlan?.[meal]?.cost}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Daily Summary */}
      <div className="bg-white p-4 rounded-2xl shadow-lg mb-6">
        <h3 className="text-xl font-bold text-indigo-700 mb-3">📊 Daily Summary</h3>
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div className="flex justify-between border-b pb-1">
            <span className="text-gray-600">Total Calories</span>
            <span className="font-semibold">
              {["breakfast","lunch","dinner","snacks"]
                .reduce((sum, m) => sum + (mealPlan?.[m]?.total_kcal || 0), 0)} kcal
            </span>
          </div>
          <div className="flex justify-between border-b pb-1">
            <span className="text-gray-600">Target</span>
            <span className="font-semibold">{calories?.tdee} kcal</span>
          </div>
          <div className="flex justify-between border-b pb-1">
            <span className="text-gray-600">Total Protein</span>
            <span className="font-semibold">
              {["breakfast","lunch","dinner","snacks"]
                .reduce((sum, m) => sum + (mealPlan?.[m]?.total_protein || 0), 0)}g
            </span>
          </div>
          <div className="flex justify-between border-b pb-1">
            <span className="text-gray-600">Target</span>
            <span className="font-semibold">{calories?.protein_target}g</span>
          </div>
        </div>
      </div>

      {/* AI Insights */}
      {insights && (
        <div className="bg-white p-4 rounded-2xl shadow-lg mb-6">
          <h3 className="text-xl font-bold text-indigo-700 mb-2">
            🤖 AI Diet Tips
          </h3>
          <p className="text-gray-700 whitespace-pre-line">{insights}</p>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex flex-col gap-3 mt-4">
        <button
          onClick={regenerate}
          className="w-full bg-indigo-500 text-white px-6 py-3 rounded-full shadow-md hover:bg-indigo-600 font-bold"
        >
          🔄 Regenerate Plan
        </button>
        <button
          onClick={() => window.location.reload()}
          className="w-full bg-gray-500 text-white px-6 py-3 rounded-full shadow-md hover:bg-gray-600 font-bold"
        >
          ← Start Over
        </button>
      </div>
    </div>
  );
};

export default Results;