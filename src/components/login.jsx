import { useState } from "react";

export default function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validación simple: usuario y contraseña fijos
    if (username.trim() === "samuel" && password.trim() === "1234") {
      onLogin({ username });
      setError(""); // limpiar error si es correcto
      setUsername("");
      setPassword("");
    } else {
      setError("Usuario o contraseña incorrectos");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-gray-300 shadow-lg rounded-lg p-8 w-80 flex flex-col gap-4 items-center"
      >
        {/* Imagen arriba del formulario */}
        <img
          src="https://dnm.nflximg.net/api/v6/2DuQlx0fM4wd1nzqm5BFBi6ILa8/AAAAQcmX67d6VQr_FMo50ApHf6Oy9MpFtCLJEvDpSBK7GUJ9wDyyZJk2EOnhe0R4wIvYZdsn-txtKc3ScfPp7_5eeWGCSRAYE1cua4KY0dZAARTaF5JGiKYeclgCyvZ-d6F4gqq1uySr0NAyKGc2twr3AhUe.jpg?r=87a"
          alt="Logo"
          className="w-60 h-60 mb-2 rounded-lg"
        />

        <h2 className="text-center text-2xl font-bold text-vinotinto-600">
          Team To-Do
        </h2>

        {/* Campo usuario */}
        <input
          type="text"
          placeholder="Nombre de usuario"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="border border-gray-400 p-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-vinotinto-500"
        />

        {/* Campo contraseña */}
        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border border-gray-400 p-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-vinotinto-500"
        />

        {/* Mensaje de error */}
        {error && <p className="text-red-600 text-sm">{error}</p>}

        <button
          type="submit"
          className="bg-red-800 text-white font-bold py-2 px-4 rounded w-full transition-colors"
        >
          Iniciar sesión
        </button>
      </form>
    </div>
  );
}
