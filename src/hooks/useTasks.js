import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const API_URL = "http://localhost:3001/tareas"; // 👈 Asegúrate que tu json-server tenga este recurso

export const useTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // 🔹 Cargar tareas al inicio
  useEffect(() => {
    const fetchTasks = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await axios.get(API_URL);
        setTasks(res.data);
      } catch (err) {
        setError("Error al cargar tareas");
        toast.error("No se pudieron cargar las tareas ❌");
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

  // 🔹 Agregar tarea
  const addTask = async (author, text) => {
    if (!author || !text) return;

    const newTask = { author, text, completed: false };

    try {
      const res = await axios.post(API_URL, newTask);
      setTasks([res.data, ...tasks]);
      toast.success("✅ Tarea agregada correctamente");
    } catch (err) {
      setError("Error al agregar tarea");
      toast.error("❌ No se pudo agregar la tarea");
    }
  };

  // 🔹 Marcar como completada
  const toggleComplete = async (id) => {
    const task = tasks.find((t) => t.id === id);
    if (!task) return;

    try {
      const res = await axios.patch(`${API_URL}/${id}`, {
        completed: !task.completed,
      });
      setTasks(tasks.map((t) => (t.id === id ? res.data : t)));
      toast.info(`Tarea ${task.completed ? "desmarcada" : "completada"} ✅`);
    } catch (err) {
      setError("Error al actualizar tarea");
      toast.error("❌ No se pudo actualizar la tarea");
    }
  };

  // 🔹 Eliminar tarea
  const deleteTask = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setTasks(tasks.filter((t) => t.id !== id));
      toast.warn("🗑️ Tarea eliminada");
    } catch (err) {
      setError("Error al eliminar tarea");
      toast.error("❌ No se pudo eliminar la tarea");
    }
  };

  // 🔹 Buscar tarea
  const searchTasks = (query) =>
    tasks.filter(
      (task) =>
        task.author.toLowerCase().includes(query.toLowerCase()) ||
        task.text.toLowerCase().includes(query.toLowerCase())
    );

  return { tasks, loading, error, addTask, toggleComplete, deleteTask, searchTasks };
};
