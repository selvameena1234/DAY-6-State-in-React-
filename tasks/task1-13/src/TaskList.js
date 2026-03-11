import React, { useState } from "react";

function TaskList() {
  const [tasks] = useState(["Task 1", "Task 2", "Task 3"]);

  return (
    <div>
      <h3>Task List</h3>
      <ul>
        {tasks.map((task, index) => (
          <li key={index}>{task}</li>
        ))}
      </ul>
    </div>
  );
}

export default TaskList;