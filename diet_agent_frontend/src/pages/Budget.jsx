import axios from "axios";

export default function Budget({ user, onChange, onSubmit }) {
  const handleGenerate = async () => {
    try {
      const payload = {
        name:     user.name,
        age:      parseInt(user.age),
        gender:   user.gender,
        weight:   parseFloat(user.weight),
        height:   parseFloat(user.height),
        activity: user.activity,
        goal:     user.goal,
        diet:     user.diet,
        allergy:  user.allergy,
        category: user.category,
        budget:   parseInt(user.budget)
      };

      console.log("Sending:", payload);

      const BASE = import.meta.env.VITE_API_URL || "http://localhost:8001";
      const res = await axios.post(`${BASE}/generate-plan`, payload);

      console.log("Response:", res.data);
      onSubmit(res.data);

    } catch (err) {
      console.error("Error:", err);
      alert("Error: " + (err.response?.data?.detail || err.message));
    }
  };

  return (
    <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
      <h2 className="text-2xl font-bold mb-4">Step 4: Budget</h2>

      <input
        type="range"
        min="50"
        max="500"
        value={user.budget}
        onChange={(e) => onChange("budget", e.target.value)}
        className="w-full mb-4"
      />
      <p className="mb-4">Selected Budget: ₹{user.budget}</p>

      <div className="flex justify-between mb-4">
        {[150, 250, 400].map((b) => (
          <button
            key={b}
            onClick={() => onChange("budget", b)}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            ₹{b}
          </button>
        ))}
      </div>

      <button
        onClick={handleGenerate}
        className="bg-green-500 text-white px-6 py-2 rounded hover:bg-green-600 w-full font-bold text-lg"
      >
        Generate Plan
      </button>
    </div>
  );
}