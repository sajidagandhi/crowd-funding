
import { useState } from "react";

function LevelBar() {
  const [level, setLevel] = useState(0);

  const barColor =
    level >= 80
      ? "bg-green-500"
      : level >= 40
      ? "bg-yellow-500"
      : "bg-red-500";

  return (
    <div className="rounded-xl bg-slate-800 p-5 text-white">
      <h2 className="text-xl font-bold">Student Level</h2>

      <p className="mt-3">Level: {level}%</p>

      <div className="mt-3 h-5 w-full rounded-full bg-slate-600">
        <div
          className={`h-5 rounded-full ${barColor}`}
          style={{ width: `${level}%` }}
        ></div>
      </div>

      <button
        onClick={() => setLevel(Math.min(level + 10, 100))}
        className="mt-4 rounded-lg bg-blue-500 px-4 py-2"
      >
        Add 10
      </button>
    </div>
  );
}

export default LevelBar;
