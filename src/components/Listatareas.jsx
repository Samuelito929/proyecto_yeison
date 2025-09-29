import TaskItem from './tareaindividual';
import { AnimatePresence, motion } from "framer-motion";

export default function TaskList({ tasks, toggleComplete, deleteTask }) {
  if (!tasks.length) return <p className="p-4 text-gray-700">No hay tareas</p>;

  return (
    <div className="flex flex-col gap-2">
      {tasks.map(task => (
        <motion.div
          key={task.id}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
        >
          <TaskItem
            task={task}
            toggleComplete={toggleComplete}
            deleteTask={deleteTask}
          />
        </motion.div>
      ))}
    </div>
  );
}
