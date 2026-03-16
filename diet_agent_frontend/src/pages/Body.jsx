export default function Body({ user, onChange, next }) {
  return (
    <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
      <h2 className="text-2xl font-bold mb-4">Step 2: Body Stats</h2>

      <input
        type="number"
        placeholder="Weight (kg)"
        value={user.weight}
        onChange={(e) => onChange("weight", e.target.value)}
        className="border p-2 rounded w-full mb-2"
      />
      <input
        type="number"
        placeholder="Height (cm)"
        value={user.height}
        onChange={(e) => onChange("height", e.target.value)}
        className="border p-2 rounded w-full mb-4"
      />

      <div className="mb-4">
        <h3 className="mb-2 font-semibold">Activity Level</h3>
        {["sedentary", "moderate", "active"].map((act) => (
          <button
            key={act}
            onClick={() => onChange("activity", act)}
            className={`mr-2 mb-2 px-4 py-2 rounded ${
              user.activity === act ? "bg-blue-500 text-white" : "bg-gray-200"
            }`}
          >
            {act.charAt(0).toUpperCase() + act.slice(1)}
          </button>
        ))}
      </div>

      <div className="mb-4">
        <h3 className="mb-2 font-semibold">Goal</h3>
        {["loss", "maintain", "gain"].map((g) => (
          <button
            key={g}
            onClick={() => onChange("goal", g)}
            className={`mr-2 mb-2 px-4 py-2 rounded ${
              user.goal === g ? "bg-green-500 text-white" : "bg-gray-200"
            }`}
          >
            {g.charAt(0).toUpperCase() + g.slice(1)}
          </button>
        ))}
      </div>

      <button
        className="bg-purple-500 text-white px-6 py-2 rounded hover:bg-purple-600"
        onClick={next}
      >
        Next
      </button>
    </div>
  );
}