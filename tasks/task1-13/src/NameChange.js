import React, { useState } from "react";

function NameChange() {
  const [name, setName] = useState("Selva");

  return (
    <div>
      <h2>Name: {name}</h2>
      <button onClick={() => setName("React Developer")}>
        Change Name
      </button>
    </div>
  );
}

export default NameChange;