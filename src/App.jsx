import { useState } from "react";

function App() {

  const [task, setTask] = useState("");

  const [tasks, setTasks] = useState([]);

  function addTask(){

    if(task.trim()==="") return;

    setTasks([...tasks, task]);

    setTask("");

  }

  return (

    <div>

      <h1>Todo App</h1>

      <input
      type="text"
      placeholder="Enter task"
      value={task}
      onChange={(e)=>setTask(e.target.value)}
      />

      <button onClick={addTask}>

        Add

      </button>

      <ul>

        {tasks.map((item,index)=>(

          <li key={index}>

          {item}

          </li>

        ))}

      </ul>

    </div>

  );

}

export default App;