import React, { useState } from "react";

function App() {
  const [text, setText] = useState("");
  const [result, setResult] = useState("");

  const toUpper = () => {
    setResult(text.toUpperCase());
  };

  const toLower = () => {
    setResult(text.toLowerCase());
  };

  return (
    <div>
      <h2>Text Converter</h2>

      <input
        type="text"
        placeholder="Enter text"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <br /><br />

      <button onClick={toUpper}>Uppercase</button>
      <button onClick={toLower}>Lowercase</button>

      <p>{result}</p>
    </div>
  );
}

export default App;
