import { useState, useEffect } from "react";

export default function SearchInput({ onSearch }) {
  const [value, setValue] = useState("");

  useEffect(() => {
    const handler = setTimeout(() => {
      onSearch(value);
    }, 300);
    return () => clearTimeout(handler);
  }, [value]);

  return (
    <input
      type="text"
      value={value}
      onChange={(e) => setValue(e.target.value)}
      placeholder="Buscar usuario o tarea..."
      className="border border-gray-400 p-2 rounded w-full mb-4 focus:outline-none focus:ring-2 focus:ring-vinotinto-600"
    />
  );
}
