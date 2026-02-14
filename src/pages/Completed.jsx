import { useTodos } from "../context/TodoContext";
import TodoItem from "../components/TodoItem";

export default function Completed() {
  const { state } = useTodos();

  const completed = state.todos.filter((t) => t.completed);

  return (
    <div className="max-w-2xl mx-auto p-4">
      <h2 className="text-lg font-bold mb-4">
        Completed Tasks
      </h2>

      {completed.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  );
}
