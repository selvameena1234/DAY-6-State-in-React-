import React from "react";
import CounterApp from "./CounterApp";
import NameDisplay from "./NameDisplay";
import TaskList from "./TaskList";
import LightToggle from "./LightToggle";

function App() {
  return (
    <div>
      <CounterApp />
      <NameDisplay />
      <TaskList />
      <LightToggle />
    </div>
  );
}

export default App;