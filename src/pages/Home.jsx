import Header from "../components/Header";
import TodoList from "../components/TodoList";
import FilterBar from "../components/FilterBar";

export default function Home() {
  return (
    <div>
      <Header />
      <main className="max-w-4xl mx-auto p-6">
        <h2 className="text-3xl font-bold mb-6">Your Tasks</h2>
        <FilterBar />
        <TodoList />
      </main>
    </div>
  );
}