export default function Diet({ user, onChange, next }) {
  return (
    <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
      <h2 className="text-2xl font-bold mb-4">Step 3: Diet Preferences</h2>

      <div className="mb-4">
        <h3 className="mb-2 font-semibold">Diet Type</h3>
        {["veg", "non-veg", "vegan"].map((d) => (
          <button
            key={d}
            onClick={() => onChange("diet", d)}
            className={`mr-2 mb-2 px-4 py-2 rounded ${
              user.diet === d ? "bg-blue-500 text-white" : "bg-gray-200"
            }`}
          >
            {d.toUpperCase()}
          </button>
        ))}
      </div>

      <div className="mb-4">
        <h3 className="mb-2 font-semibold">Allergy</h3>
        {["none", "dairy", "gluten", "nuts"].map((a) => (
          <button
            key={a}
            onClick={() => onChange("allergy", a)}
            className={`mr-2 mb-2 px-4 py-2 rounded ${
              user.allergy === a ? "bg-green-500 text-white" : "bg-gray-200"
            }`}
          >
            {a.charAt(0).toUpperCase() + a.slice(1)}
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