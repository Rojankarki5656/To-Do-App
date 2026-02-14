import { useTodos } from "../context/TodoContext";
import { Link } from "react-router-dom";

export default function TodoItem({ task }) {
  const { dispatch } = useTodos();

  return (
    <div className={`p-4 bg-white rounded-lg shadow flex justify-between items-center ${task.completed ? "completed" : ""}`}>
      <div>
        <h3 className="font-medium">{task.title}</h3>
        {task.description && <p className="text-sm text-gray-600">{task.description}</p>}
      </div>
      <div className="flex items-center space-x-3">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => dispatch({ type: "TOGGLE_COMPLETE", payload: task.id })}
          className="h-5 w-5"
        />
        <Link to={`/edit/${task.id}`} className="text-blue-600 hover:underline">Edit</Link>
        <button
          onClick={() => dispatch({ type: "DELETE_TASK", payload: task.id })}
          className="text-red-600 hover:text-red-800"
        >
          Delete
        </button>
      </div>
    </div>
  );
}