import React, { useState } from "react";

function RemoveTask() {
  const [tasks, setTasks] = useState(["Task 1", "Task 2", "Task 3"]);

  const removeTask = () => {
    setTasks(tasks.slice(0, -1));
  };

  return (
    <div>
      <button onClick={removeTask}>Remove Last Task</button>
      <ul>
        {tasks.map((task, index) => (
          <li key={index}>{task}</li>
        ))}
      </ul>
    </div>
  );
}

export default RemoveTask;