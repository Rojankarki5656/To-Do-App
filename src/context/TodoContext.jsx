import { createContext, useContext, useReducer, useEffect } from "react";
import { getTasksFromStorage, saveTasksToStorage } from "../utils/storage";

const initialState = {
  tasks: [],
  filter: "all",       // all | active | completed
  search: "",
};

const todoReducer = (state, action) => {
  switch (action.type) {
    case "SET_TASKS":
      return { ...state, tasks: action.payload };
    case "ADD_TASK":
      return { ...state, tasks: [...state.tasks, action.payload] };
    case "UPDATE_TASK":
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.payload.id ? { ...t, ...action.payload.updates } : t
        ),
      };
    case "DELETE_TASK":
      return {
        ...state,
        tasks: state.tasks.filter((t) => t.id !== action.payload),
      };
    case "TOGGLE_COMPLETE":
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.payload ? { ...t, completed: !t.completed } : t
        ),
      };
    case "SET_FILTER":
      return { ...state, filter: action.payload };
    case "SET_SEARCH":
      return { ...state, search: action.payload };
    default:
      return state;
  }
};

const TodoContext = createContext();

export const TodoProvider = ({ children }) => {
  const [state, dispatch] = useReducer(todoReducer, initialState);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = getTasksFromStorage();
    if (saved.length > 0) {
      dispatch({ type: "SET_TASKS", payload: saved });
    }
  }, []);

  // Save to localStorage whenever tasks change
  useEffect(() => {
    saveTasksToStorage(state.tasks);
  }, [state.tasks]);

  return (
    <TodoContext.Provider value={{ state, dispatch }}>
      {children}
    </TodoContext.Provider>
  );
};

export const useTodos = () => useContext(TodoContext);