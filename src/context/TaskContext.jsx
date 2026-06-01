import { createContext, useContext, useState, useMemo, useCallback } from "react";
import { useAuth } from "./AuthContext";

const TaskContext = createContext();

export function TaskProvider({ children }) {
  const { user } = useAuth();
  const storageKey = user ? `tm_tasks_${user.id}` : null;

  // Initialize tasks from localStorage synchronously (no useEffect needed)
  const [tasks, setTasks] = useState(() => {
    if (!storageKey) return [];
    const saved = localStorage.getItem(storageKey);
    return saved ? JSON.parse(saved) : [];
  });


  const addTask = useCallback(
    (task) => {
      setTasks((prev) => {
        const updated = [
          ...prev,
          { ...task, id: Date.now(), createdAt: new Date().toISOString() },
        ];
        if (storageKey) localStorage.setItem(storageKey, JSON.stringify(updated));
        return updated;
      });
    },
    [storageKey]
  );

  const updateTask = useCallback(
    (id, changes) => {
      setTasks((prev) => {
        const updated = prev.map((t) =>
          t.id === id ? { ...t, ...changes } : t
        );
        if (storageKey) localStorage.setItem(storageKey, JSON.stringify(updated));
        return updated;
      });
    },
    [storageKey]
  );

  const deleteTask = useCallback(
    (id) => {
      setTasks((prev) => {
        const updated = prev.filter((t) => t.id !== id);
        if (storageKey) localStorage.setItem(storageKey, JSON.stringify(updated));
        return updated;
      });
    },
    [storageKey]
  );

  const value = useMemo(
    () => ({ tasks, addTask, updateTask, deleteTask }),
    [tasks, addTask, updateTask, deleteTask]
  );

  return (
    <TaskContext.Provider value={value}>
      {children}
    </TaskContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useTasks = () => useContext(TaskContext);