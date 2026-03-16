export default function Profile({ user, onChange, next }) {
  return (
    <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
      <h2 className="text-2xl font-bold mb-4">Step 1: Profile</h2>

      <input
        type="text"
        placeholder="Name"
        value={user.name}
        onChange={(e) => onChange("name", e.target.value)}
        className="border p-2 rounded w-full mb-2"
      />

      <input
        type="number"
        placeholder="Age"
        value={user.age}
        onChange={(e) => onChange("age", e.target.value)}
        className="border p-2 rounded w-full mb-4"
      />

      <div className="mb-4">
        <h3 className="mb-2 font-semibold">Gender</h3>
        {["male", "female"].map((g) => (
          <button
            key={g}
            onClick={() => onChange("gender", g)}
            className={`mr-2 mb-2 px-4 py-2 rounded ${
              user.gender === g ? "bg-blue-500 text-white" : "bg-gray-200"
            }`}
          >
            {g.charAt(0).toUpperCase() + g.slice(1)}
          </button>
        ))}
      </div>

      <div className="mb-4">
        <h3 className="mb-2 font-semibold">Living Category</h3>
        {["hostel", "home", "bachelor"].map((c) => (
          <button
            key={c}
            onClick={() => onChange("category", c)}
            className={`mr-2 mb-2 px-4 py-2 rounded ${
              user.category === c ? "bg-green-500 text-white" : "bg-gray-200"
            }`}
          >
            {c.charAt(0).toUpperCase() + c.slice(1)}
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