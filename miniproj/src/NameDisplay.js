import React, { useState } from "react";

function NameDisplay() {
  const [name, setName] = useState("");

  const handleChange = (event) => {
    setName(event.target.value);
  };

  return (
    <div>
      <h2>Name Display</h2>

      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={handleChange}
      />

      <h3>Your Name: {name}</h3>
    </div>
  );
}

export default NameDisplay;