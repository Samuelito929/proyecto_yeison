import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom"; // 👈 para redirigir
import { toast } from "react-toastify"; // 👈 notificaciones

const API_URL = "http://localhost:3001/usuarios"; // json-server debe tener "usuarios"

export default function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate(); // 👈 hook de react-router-dom

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await axios.get(
        `${API_URL}?nombre=${username}&password=${password}`
      );

      if (res.data.length > 0) {
        const user = res.data[0];
        onLogin(user); // guardamos el usuario en App
        toast.success(`👋 Bienvenid@, ${user.nombre}`);
        setUsername("");
        setPassword("");

        navigate("/"); // 👈 redirige al inicio protegido
      } else {
        setError("Usuario o contraseña incorrectos");
        toast.error("❌ Usuario o contraseña incorrectos");
      }
    } catch (err) {
      console.error("Error en login:", err);
      setError("Error de conexión con el servidor");
      toast.error("⚠️ Error de conexión con el servidor");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-gray-300 shadow-lg rounded-lg p-8 w-80 flex flex-col gap-4 items-center"
      >
        <img
          src="https://dnm.nflximg.net/api/v6/2DuQlx0fM4wd1nzqm5BFBi6ILa8/AAAAQcmX67d6VQr_FMo50ApHf6Oy9MpFtCLJEvDpSBK7GUJ9wDyyZJk2EOnhe0R4wIvYZdsn-txtKc3ScfPp7_5eeWGCSRAYE1cua4KY0dZAARTaF5JGiKYeclgCyvZ-d6F4gqq1uySr0NAyKGc2twr3AhUe.jpg?r=87a"
          alt="Logo"
          className="w-60 h-60 mb-2 rounded-lg"
        />

        <h2 className="text-center text-2xl font-bold text-vinotinto-600">
          Team To-Do
        </h2>

        <input
          type="text"
          placeholder="Nombre de usuario"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="border border-gray-400 p-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-vinotinto-500"
          required
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border border-gray-400 p-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-vinotinto-500"
          required
        />

        {error && <p className="text-red-600 text-sm">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="bg-red-800 text-white font-bold py-2 px-4 rounded w-full transition-colors disabled:opacity-50"
        >
          {loading ? "Iniciando..." : "Iniciar sesión"}
        </button>
      </form>
    </div>
  );
}
