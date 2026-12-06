
import { useState } from "react";

function TaskList() {
  const [tasks, setTasks] = useState<string[]>([]);
  const [newTask, setNewTask] = useState("");

  function addTask() {
    if (newTask.trim() === "") return;

    setTasks([...tasks, newTask]);
    setNewTask("");
  }

  return (
    <div className="rounded-xl bg-slate-800 p-5 text-white">
      <h2 className="text-xl font-bold">My Tasks</h2>

      {tasks.length === 0 && (
        <p className="mt-3 text-slate-400">
          No tasks yet - add one
        </p>
      )}

      <input
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
        placeholder="Enter a task"
        className="mt-3 rounded-lg p-2 text-black"
      />

      <button
        onClick={addTask}
        className="ml-2 rounded-lg bg-blue-500 px-4 py-2"
      >
        Add
      </button>

      <ul className="mt-4 list-disc pl-6">
        {tasks.map((task, index) => (
          <li key={index}>{task}</li>
        ))}
      </ul>
    </div>
  );
}

export default TaskList;
