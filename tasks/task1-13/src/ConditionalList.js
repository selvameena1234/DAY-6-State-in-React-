import React, { useState } from "react";

function ConditionalList() {
  const [tasks, setTasks] = useState([]);

  return (
    <div>
      {tasks.length === 0 ? (
        <p>List is empty</p>
      ) : (
        <ul>
          {tasks.map((task, index) => (
            <li key={index}>{task}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ConditionalList;