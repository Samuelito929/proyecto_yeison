import { useState } from 'react';

export default function TaskForm({ addTask }) {
  const [author, setAuthor] = useState('');
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (author && text) {
      addTask(author, text);
      setAuthor('');
      setText('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 p-4 bg-gray-200 rounded shadow-md mb-4">
      <input
        value={author}
        onChange={e => setAuthor(e.target.value)}
        placeholder="Autor"
        className="border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-primary"
      />
      <input
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Tarea"
        className="border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-primary"
      />
      <button
        type="submit"
        className="bg-red-800 text-white p-2 rounded transition-colors duration-200"

      >
        Agregar
      </button>
    </form>
  );
}
