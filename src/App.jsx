import React from 'react'
import { useState } from "react";

function App() {

  const [task, setTask] = useState("");

  return (

    <div>

      <h1>Todo App</h1>

      <input
        type="text"
        placeholder="Enter task"
        value={task}
        onChange={(e)=>setTask(e.target.value)}
      />

      <button>Add</button>

      <p>{task}</p>

    </div>

  )

}

export default App;