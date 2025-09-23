import React, { useState } from "react";

const App = () => {
  const [estado, setEstado] = useState("joão é um ...");

  const proximoStage = () => {
    setEstado("estudante de react");
};

  return (
    <div>
      <h1>{estado}</h1>
      <button onClick={proximoStage}>proximo</button>
    </div>
  );
};

export default App;