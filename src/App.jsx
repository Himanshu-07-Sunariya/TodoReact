import { useState, useEffect } from "react";

function App() {
  const [task, setTask] = useState("");
  const [filter, setFilter] = useState("all");
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");

    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  function addTask() {
    if (task.trim() === "") return;

    const newTask = {
      text: task,

      completed: false,
    };

    setTasks([...tasks, newTask]);

    setTask("");
  }

  function deleteTask(index) {
    const updatedTasks = tasks.filter((_, i) => i !== index);

    setTasks(updatedTasks);
  }

  function toggleTask(index) {
    const updatedTasks = [...tasks];

    updatedTasks[index].completed = !updatedTasks[index].completed;

    setTasks(updatedTasks);
  }

  useEffect(() => {
    localStorage.setItem(
      "tasks",

      JSON.stringify(tasks),
    );
  }, [tasks]);

  const filteredTasks = tasks.filter((item) => {
    if (filter === "active") return !item.completed;
    if (filter === "completed") return item.completed;
    return true;
  });

  function clearCompleted() {
    const activeTasks = tasks.filter((item) => !item.completed);

    setTasks(activeTasks);
  }

  return (
    <div className="min-h-screen bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 flex justify-center items-center">
      <div className="bg-white/20 backdrop-blur-md p-8 rounded-2xl shadow-xl w-[500px] border border-white/30">
        <h1 className="text-3xl font-bold text-center mb-6">To-do App</h1>

        <div className="flex gap-2">
          <input
            type="text"
            value={task}
            placeholder="Enter task"
            onChange={(e) => setTask(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                addTask();
              }
            }}
            className="border p-3 rounded-lg flex-1"
          />

          <button
            onClick={addTask}
            className="bg-blue-500 text-white px-5 rounded-lg"
          >
            Add
          </button>
        </div>

        {/* before all tasks list */}
        <div className="flex justify-center gap-3 mt-5">
          <button
            onClick={() => setFilter("all")}
            className="bg-gray-300 px-3 py-1 rounded"
          >
            All
          </button>

          <button
            onClick={() => setFilter("active")}
            className="bg-yellow-300 px-3 py-1 rounded"
          >
            Active
          </button>

          <button
            onClick={() => setFilter("completed")}
            className="bg-green-300 px-3 py-1 rounded"
          >
            Completed
          </button>
        </div>

        <p className="text-center mt-4">Total Tasks: {filteredTasks.length}</p>

        <div className="flex justify-center mt-4">
          <button
            onClick={clearCompleted}
            className="bg-purple-500 text-white px-4 py-2 rounded"
          >
            Clear Completed
          </button>
        </div>

        <ul className="mt-6">
          {filteredTasks.map((item, index) => (
            <li
              key={index}
              className="flex justify-between items-center p-3 border rounded-lg mb-3"
            >
              <div>
                <input
                  type="checkbox"
                  checked={item.completed}
                  onChange={() => toggleTask(index)}
                />

                <span
                  className={`ml-2 ${
                    item.completed ? "line-through text-gray-400" : ""
                  }`}
                >
                  {item.text}
                </span>
              </div>

              <button
                onClick={() => deleteTask(index)}
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
