import { useState } from "react";

export function App() {
  let [tasks, setTasks] = useState([]);
  let [input, setInput] = useState("");
  function updateTask(index) {
    const updatedTasks = tasks.map((task, i) => {
      if (i === index) {
        return { ...task, status: "done" };
      }
      return task;
    });
    setTasks(updatedTasks);
  }
  function deleteTask(index) {
    setTasks (tasks.filter((_, i) => i !== index));
  }




  return (
    <div>
    <input
  type="text"
  onChange={(event) => setInput(event.target.value)}
  />

  <button
  onClick={() => {
    setTasks([...tasks, { title: input, status: "pending" }]);
    console.log(tasks);
  }}
 >
  Add task
 </button>
 <ul>
  {tasks.map((task,index) =><li>{task.title} - {task.status} {index}
    <button onClick={() => updateTask(index)}>done</button>
    <button onClick={() => deleteTask(index)}>delete</button>
  </li> )}
 </ul>

    </div>
  );
}
 