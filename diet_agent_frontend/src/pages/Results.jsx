import React from "react";

const Results = ({ user, plan, regenerate, swapFood }) => {
  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 p-6">
      <h2 className="text-4xl font-extrabold text-center text-white mb-8">Your Diet Plan</h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <div className="bg-gradient-to-r from-green-300 to-green-500 p-4 rounded-2xl shadow-lg text-white">
          <h3 className="font-bold text-lg">BMI</h3>
          <p className="text-2xl mt-2">{user.bmi || "24.5"}</p>
        </div>
        <div className="bg-gradient-to-r from-yellow-300 to-yellow-500 p-4 rounded-2xl shadow-lg text-white">
          <h3 className="font-bold text-lg">Calories</h3>
          <p className="text-2xl mt-2">{user.calories || "2200 kcal"}</p>
        </div>
        <div className="bg-gradient-to-r from-red-300 to-red-500 p-4 rounded-2xl shadow-lg text-white">
          <h3 className="font-bold text-lg">Protein</h3>
          <p className="text-2xl mt-2">{user.protein || "120g"}</p>
        </div>
        <div className="bg-gradient-to-r from-purple-300 to-purple-500 p-4 rounded-2xl shadow-lg text-white">
          <h3 className="font-bold text-lg">Estimated Cost</h3>
          <p className="text-2xl mt-2">₹{user.budget}</p>
        </div>
      </div>

      {/* Meal Cards */}
      <div className="space-y-4">
        {["breakfast", "lunch", "dinner", "snacks"].map(meal => (
          <div key={meal} className="bg-white p-4 rounded-2xl shadow-lg">
            <h3 className="text-xl font-bold capitalize mb-2">{meal}</h3>
            <ul className="list-disc pl-5">
              {plan?.[meal]?.foods?.map(f => (
                <li key={f.id}>{f.name} - {f.calories} kcal</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4 mt-6">
        <button onClick={regenerate} className="flex-1 bg-indigo-500 text-white px-6 py-3 rounded-full shadow-md hover:bg-indigo-600 hover:shadow-lg transition duration-300 font-bold">
          Regenerate Plan
        </button>
        <button onClick={swapFood} className="flex-1 bg-pink-500 text-white px-6 py-3 rounded-full shadow-md hover:bg-pink-600 hover:shadow-lg transition duration-300 font-bold">
          Swap a Food
        </button>
      </div>
    </div>
  );
};

export default Results;