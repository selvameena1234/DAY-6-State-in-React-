import React, { useState } from "react";

function UserInfo() {
  const [name, setName] = useState("Selva");
  const [age, setAge] = useState(22);

  return (
    <div>
      <h2>Name: {name}</h2>
      <h2>Age: {age}</h2>
    </div>
  );
}

export default UserInfo;