import React from "react";

import Counter from "./counter";
import CounterButton from "./CounterButton";
import NameChange from "./NameChange";
import UserInfo from "./UserInfo";
import Toggle from "./Toggle";
import InputExample from "./InputExample";
import ResetCounter from "./ResetCounter";
import TaskList from "./TaskList";
import AddTask from "./AddTask";
import RemoveTask from "./RemoveTask";
import ConditionalList from "./ConditionalList";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>React useState Examples</h1>

      <Counter />
      <CounterButton />
      <NameChange />
      <UserInfo />
      <Toggle />
      <InputExample />
      <ResetCounter />
      <TaskList />
      <AddTask />
      <RemoveTask />
      <ConditionalList />

    </div>
  );
}

export default App;