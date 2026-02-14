import { useTodos } from "../context/TodoContext";

export default function FilterBar() {
  const { state, dispatch } = useTodos();

  return (
    <div className="flex flex-col sm:flex-row gap-4 mb-6">
      <div className="flex space-x-4">
        {["all", "active", "completed"].map((f) => (
          <button
            key={f}
            onClick={() => dispatch({ type: "SET_FILTER", payload: f })}
            className={`px-4 py-2 rounded ${state.filter === f ? "bg-indigo-600 text-white" : "bg-gray-200"}`}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>
      <input
        type="text"
        placeholder="Search tasks..."
        value={state.search}
        onChange={(e) => dispatch({ type: "SET_SEARCH", payload: e.target.value })}
        className="flex-1 px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />
    </div>
  );
}