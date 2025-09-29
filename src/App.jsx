import { useState } from "react";
import TaskForm from "./components/Formulariotareas";
import TaskList from "./components/Listatareas";
import { useTasks } from "./hooks/useTasks";
import Login from "./components/login";

export default function App() {
  const [user, setUser] = useState(null);
  const [search, setSearch] = useState('');
  const { tasks, addTask, toggleComplete, deleteTask, searchTasks } = useTasks();

  if (!user) return <Login onLogin={setUser} />;

  const filteredTasks = search ? searchTasks(search) : tasks;

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="max-w-xl w-full p-6 bg-gray-200 rounded-lg shadow-lg">
        <h1 className="text-3xl font-bold mb-6 text-vinotinto-600 text-center">
          Team To-Do
        </h1>

        <input
          placeholder="Buscar tareas..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="border border-gray-400 p-2 rounded w-full mb-4 focus:outline-none focus:ring-2 focus:ring-vinotinto-600"
        />

        <TaskForm addTask={addTask} />

        <TaskList
          tasks={filteredTasks}
          toggleComplete={toggleComplete}
          deleteTask={deleteTask}
        />
      </div>
    </div>
  );
}
