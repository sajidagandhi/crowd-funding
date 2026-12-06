
import { useState } from "react";

type Task = {
  id: string;
  title: string;
  done: boolean;
};

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [text, setText] = useState("");
  const [search, setSearch] = useState("");

  function addTask() {
    if (text.trim() === "") return;

    setTasks([
      ...tasks,
      {
        id: crypto.randomUUID(),
        title: text.trim(),
        done: false,
      },
    ]);

    setText("");
  }

  function toggleTask(id: string) {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, done: !t.done } : t
      )
    );
  }

  function deleteTask(id: string) {
    setTasks(tasks.filter((t) => t.id !== id));
  }

  const filteredTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-950 p-6 text-white">
      <div className="mx-auto max-w-lg rounded-2xl bg-slate-800 p-6">

        <h1 className="mb-5 text-2xl font-bold">
          My Todo List
        </h1>

        <div className="flex gap-2">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter a task..."
            className="min-w-0 flex-1 rounded-lg p-2 text-black"
          />

          <button
            onClick={addTask}
            className="rounded-lg bg-blue-500 px-4 py-2"
          >
            Add
          </button>
        </div>

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search tasks..."
          className="mt-4 w-full rounded-lg p-2 text-black"
        />

        {tasks.length === 0 && (
          <p className="mt-5 text-slate-400">
            No tasks yet - add one
          </p>
        )}

        <ul className="mt-5 space-y-3">
          {filteredTasks.map((task) => (
            <li
              key={task.id}
              className="flex items-center justify-between rounded-lg bg-slate-700 p-3"
            >
              <span
                onClick={() => toggleTask(task.id)}
                className={`flex-1 cursor-pointer ${
                  task.done
                    ? "line-through text-slate-400"
                    : ""
                }`}
              >
                {task.title}
              </span>

              <button
                onClick={() => deleteTask(task.id)}
                className="ml-3 rounded bg-red-500 px-3 py-1"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>

        <p className="mt-5 text-sm text-slate-400">
          {tasks.filter((task) => task.done).length} of{" "}
          {tasks.length} done
        </p>

      </div>
    </div>
  );
}

export default App;
