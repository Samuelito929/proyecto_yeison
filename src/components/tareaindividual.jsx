export default function TaskItem({ task, toggleComplete, deleteTask }) {
  const colorsByUser = {
    "Usuario1": "bg-red-100",
    "Usuario2": "bg-gray-200"
  };
  const bgColor = task.completed ? "bg-green-100" : (colorsByUser[task.author] || "bg-gray-300");

  return (
    <div className={`p-3 flex justify-between items-center rounded shadow-sm transition transform hover:scale-105 ${bgColor}`}>
      <div>
        <strong className="text-primary">{task.author}:</strong> {task.text}
      </div>
      <div className="flex gap-2">
        <button
        onClick={() => toggleComplete(task.id)}
        className={`px-2 py-1 rounded text-white ${
        task.completed ? 'bg-gray-600 hover:bg-gray-700' : 'bg-primary hover:bg-red-700'
        } transition-colors duration-200`}

        >
        {task.completed ? 'Desmarcar' : 'Completar'}
        </button>

        <button
          onClick={() => deleteTask(task.id)}
          className="px-2 py-1 rounded bg-secondary text-white hover:bg-gray-700 transition-colors duration-200"
        >
          🗑️ Eliminar
        </button>
      </div>
    </div>
  );
}
