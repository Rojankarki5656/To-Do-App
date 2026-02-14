import TodoItem from "./TodoItem";
import { useTodos } from "../context/TodoContext";

export default function TodoList() {
  const { state } = useTodos();

  let filteredTasks = state.tasks;

  // Apply status filter
  if (state.filter === "active") {
    filteredTasks = filteredTasks.filter((t) => !t.completed);
  } else if (state.filter === "completed") {
    filteredTasks = filteredTasks.filter((t) => t.completed);
  }

  // Apply search
  if (state.search.trim()) {
    const term = state.search.toLowerCase();
    filteredTasks = filteredTasks.filter((t) =>
      t.title.toLowerCase().includes(term)
    );
  }

  if (filteredTasks.length === 0) {
    return <p className="text-center text-gray-500 mt-10">No tasks found.</p>;
  }

  return (
    <div className="space-y-3 mt-6">
      {filteredTasks.map((task) => (
        <TodoItem key={task.id} task={task} />
      ))}
    </div>
  );
}