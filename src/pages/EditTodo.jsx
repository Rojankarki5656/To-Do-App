import { useState, useEffect } from "react";
import { useTodos } from "../context/TodoContext";
import { useParams, useNavigate } from "react-router-dom";
import Header from "../components/Header";

export default function EditTodo() {
  const { id } = useParams();
  const { state, dispatch } = useTodos();
  const navigate = useNavigate();

  const task = state.tasks.find((t) => t.id === id);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDescription(task.description || "");
    }
  }, [task]);

  if (!task) {
    return <div className="p-6 text-center">Task not found.</div>;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    dispatch({
      type: "UPDATE_TASK",
      payload: {
        id,
        updates: { title, description },
      },
    });

    navigate("/");
  };

  return (
    <div>
      <Header />
      <main className="max-w-2xl mx-auto p-6">
        <h2 className="text-3xl font-bold mb-6">Edit Task</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* same form fields as AddTodo */}
          <div>
            <label className="block mb-1 font-medium">Title *</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <button
            type="submit"
            className="bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-700"
          >
            Save Changes
          </button>
        </form>
      </main>
    </div>
  );
}