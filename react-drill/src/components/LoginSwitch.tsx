
import { useState } from "react";

function LoginSwitch() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div className="rounded-xl bg-slate-800 p-5 text-white">
      {isLoggedIn ? (
        <div>
          <h2>Welcome back, student!</h2>
          <button
            onClick={() => setIsLoggedIn(false)}
            className="mt-3 rounded-lg bg-red-500 px-4 py-2"
          >
            Log out
          </button>
        </div>
      ) : (
        <div>
          <h2>Please log in</h2>
          <input
            type="text"
            placeholder="Enter username"
            className="mt-3 rounded-lg p-2 text-black"
          />
          <button
            onClick={() => setIsLoggedIn(true)}
            className="ml-2 rounded-lg bg-blue-500 px-4 py-2"
          >
            Log in
          </button>
        </div>
      )}
    </div>
  );
}

export default LoginSwitch;
