import { useState, useEffect } from "react";

export const useTasks = () => {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (author, text) => {
    if (!author || !text) return;
    const newTask = {
      id: Date.now(),
      author,
      text,
      completed: false
    };
    setTasks([newTask, ...tasks]); // añadimos al inicio para animación
  };

  const toggleComplete = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const searchTasks = (query) =>
    tasks.filter(
      task =>
        task.author.toLowerCase().includes(query.toLowerCase()) ||
        task.text.toLowerCase().includes(query.toLowerCase())
    );

  return { tasks, addTask, toggleComplete, deleteTask, searchTasks };
};
