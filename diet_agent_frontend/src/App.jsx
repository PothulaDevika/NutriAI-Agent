import { useState } from "react";
import Profile from "./pages/Profile.jsx";
import Body from "./pages/Body.jsx";
import Diet from "./pages/Diet.jsx";
import Budget from "./pages/Budget.jsx";

function App() {
  const [step, setStep] = useState(1);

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

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      {step === 1 && <Profile user={user} onChange={handleChange} next={() => setStep(2)} />}
      {step === 2 && <Body user={user} onChange={handleChange} next={() => setStep(3)} />}
      {step === 3 && <Diet user={user} onChange={handleChange} next={() => setStep(4)} />}
      {step === 4 && <Budget user={user} onChange={handleChange} />}
    </div>
  );
}

export default App;