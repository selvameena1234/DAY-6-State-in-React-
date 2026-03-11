import React, { useState } from "react";

function LightToggle() {
  const [light, setLight] = useState(false);

  const toggleLight = () => {
    setLight(!light);
  };

  return (
    <div>
      <h2>Light Toggle</h2>

      <button onClick={toggleLight}>
        {light ? "Light ON" : "Light OFF"}
      </button>
    </div>
  );
}

export default LightToggle;