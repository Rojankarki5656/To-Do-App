const TASKS_KEY = "tasks";

export const getTasksFromStorage = () => {
  try {
    const data = localStorage.getItem(TASKS_KEY);

    if (!data || data === "undefined") return [];

    return JSON.parse(data);
  } catch (error) {
    console.error("Error reading tasks:", error);
    return [];
  }
};

export const saveTasksToStorage = (tasks) => {
  localStorage.setItem(TASKS_KEY, JSON.stringify(tasks || []));
};
