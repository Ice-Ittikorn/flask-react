import { useState } from "react";

function App() {
  const [number, setNumber] = useState("");
  const [result, setResult] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://127.0.0.1:5000/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ number }),
      });
      const data = await res.json();
      if (data.result !== undefined) {
        setResult(data.result);
      } else {
        setResult("Error: " + data.error);
      }
    } catch (err) {
      setResult("Fetch error");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Number + 4</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="number"
          value={number}
          onChange={(e) => setNumber(e.target.value)}
          placeholder="Enter a number"
        />
        <button type="submit">Submit</button>
      </form>
      {result !== null && <p>Result: {result}</p>}
    </div>
  );
}

export default App;
