import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="bg-indigo-600 text-white p-4 shadow">
      <div className="max-w-4xl mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold">
          <Link to="/">To-Do App</Link>
        </h1>
        <nav className="space-x-6">
          <Link to="/" className="hover:underline">Home</Link>
          <Link to="/add" className="bg-white text-indigo-600 px-4 py-2 rounded hover:bg-gray-100">
            + Add Task
          </Link>
        </nav>
      </div>
    </header>
  );
}