
import LoginSwitch from "./components/LoginSwitch";
import TaskList from "./components/TaskList";
import LevelBar from "./components/LevelBar";
import GuardLogin from "./components/GuardLogin";

function App() {
  return (
    <div className="min-h-screen bg-slate-950 p-6 text-white">
      <h1 className="mb-6 text-3xl font-bold">
        React Conditional Rendering Drill
      </h1>

      <div className="grid gap-5 md:grid-cols-2">
        <LoginSwitch />
        <TaskList />
        <LevelBar />
        <GuardLogin />
      </div>
    </div>
  );
}

export default App;
