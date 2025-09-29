import { useState } from "react";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import TaskForm from "./components/Formulariotareas";
import TaskList from "./components/Listatareas";
import SearchInput from "./components/searchinput";
import { useTasks } from "./hooks/useTasks";
import Login from "./components/login";
import PrivateRoute from "./components/rutaprivada";

export default function App() {
  const [user, setUser] = useState(null);
  const [search, setSearch] = useState("");
  const { tasks, addTask, toggleComplete, deleteTask, searchTasks } = useTasks();

  const filteredTasks = search ? searchTasks(search) : tasks;

  // 🔹 función logout
  const handleLogout = () => {
    setUser(null);
    toast.info("👋 Sesión cerrada");
  };

  return (
    <BrowserRouter>
      <Routes>
        {/* Login */}
        <Route path="/login" element={<Login onLogin={setUser} />} />

        {/* Rutas privadas */}
        <Route
          path="/"
          element={
            <PrivateRoute user={user}>
              <div className="flex items-center justify-center min-h-screen bg-gray-100">
                <div className="max-w-xl w-full p-6 bg-gray-200 rounded-lg shadow-lg">
                  <div className="flex justify-between items-center mb-6">
                    <h1 className="text-3xl font-bold text-vinotinto-600 text-center">
                      Team To-Do
                    </h1>
                    {/* 🔹 Botón Logout */}
                    <button
                      onClick={handleLogout}
                      className="bg-red-800 text-white px-4 py-2 rounded"
                    >
                      Cerrar Sesión
                    </button>
                  </div>

                  <SearchInput onSearch={setSearch} />
                  <TaskForm addTask={addTask} />
                  <TaskList
                    tasks={filteredTasks}
                    toggleComplete={toggleComplete}
                    deleteTask={deleteTask}
                  />
                </div>
              </div>
            </PrivateRoute>
          }
        />
      </Routes>

      {/* Toastify */}
      <ToastContainer position="top-right" autoClose={3000} />
    </BrowserRouter>
  );
}
