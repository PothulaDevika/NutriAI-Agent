export default function Budget({ user, onChange }) {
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

      <button className="bg-green-500 text-white px-6 py-2 rounded hover:bg-green-600">
        Generate Plan
      </button>
    </div>
  );
}