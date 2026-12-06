
import TaskList from "./components/TaskList";

function App() {
  return (
    <div className="min-h-screen bg-slate-950 p-6">
      <h1 className="mb-6 text-center text-3xl font-bold text-white">
        React Todo App
      </h1>

      <TaskList />
    </div>
  );
}

export default App;
