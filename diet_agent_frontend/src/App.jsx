import { useState } from "react";
import Profile from "./pages/Profile.jsx";
import Body from "./pages/Body.jsx";
import Diet from "./pages/Diet.jsx";
import Budget from "./pages/Budget.jsx";
import Results from "./pages/Results.jsx";

function App() {
  const [step, setStep] = useState(1);
  const [plan, setPlan] = useState(null);
  const [user, setUser] = useState({
    name: "",
    age: "",
    gender: "",
    category: "",
    weight: "",
    height: "",
    activity: "",
    goal: "",
    diet: "",
    allergy: "",
    budget: 200,
  });

  const handleChange = (field, value) => {
    setUser({ ...user, [field]: value });
  };

  const handleSubmit = (data) => {
    setPlan(data);
    setStep(5);
  };

  const handleRegenerate = async () => {
    try {
      const BASE = import.meta.env.VITE_API_URL || "http://localhost:8001";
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
      const res = await fetch(`${BASE}/regenerate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      setPlan(data);
    } catch (err) {
      alert("Regenerate failed: " + err.message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      {step === 1 && <Profile  user={user} onChange={handleChange} next={() => setStep(2)} />}
      {step === 2 && <Body     user={user} onChange={handleChange} next={() => setStep(3)} />}
      {step === 3 && <Diet     user={user} onChange={handleChange} next={() => setStep(4)} />}
      {step === 4 && <Budget   user={user} onChange={handleChange} onSubmit={handleSubmit} />}
      {step === 5 && <Results  user={user} plan={plan} regenerate={handleRegenerate} />}
    </div>
  );
}

export default App;