
import { useState } from "react";

function GuardLogin() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  if (!isLoggedIn) {
    return (
      <div className="rounded-xl bg-slate-800 p-5">
        <p className="text-slate-400">Please log in</p>

        <button
          onClick={() => setIsLoggedIn(true)}
          className="mt-3 rounded-lg bg-blue-500 px-4 py-2 text-white"
        >
          Log in
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-xl bg-slate-800 p-5 text-white">
      <h2>Welcome, student!</h2>

      <button
        onClick={() => setIsLoggedIn(false)}
        className="mt-3 rounded-lg bg-red-500 px-4 py-2"
      >
        Log out
      </button>
    </div>
  );
}

export default GuardLogin;
