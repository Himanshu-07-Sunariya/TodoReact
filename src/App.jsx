import { useState,useEffect } from "react";

function App() {

  const [task, setTask] = useState("");

  const [tasks,setTasks]=useState(()=>{

    const savedTasks=

    localStorage.getItem("tasks");

    return savedTasks

    ? JSON.parse(savedTasks)

    : [];

  });

  function addTask(){

    if(task.trim()==="") return;

    const newTask = {

      text: task,

      completed:false

    };

    setTasks([...tasks,newTask]);

    setTask("");

  }

  function deleteTask(index){

    const updatedTasks=tasks.filter(

      (_,i)=>i!==index

    );

    setTasks(updatedTasks);

  }

  function toggleTask(index){

    const updatedTasks=[...tasks];

    updatedTasks[index].completed=

    !updatedTasks[index].completed;

    setTasks(updatedTasks);

  }

  useEffect(()=>{

    localStorage.setItem(

    "tasks",

    JSON.stringify(tasks)

    );

  },[tasks]);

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

      <input
      type="checkbox"
      checked={item.completed}
      onChange={()=>toggleTask(index)}
      />

      <span
      style={{
      textDecoration:
      item.completed
      ? "line-through"
      : "none"
      }}
      >

      {item.text}

      </span>

      <button
      onClick={()=>
      deleteTask(index)}
      >

      Delete

      </button>

      </li>

      ))}

      </ul>

    </div>

  );

}

export default App;