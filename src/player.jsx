import { useState } from "react";

export default function batsman() {
  const cardStyle = {
    border: "2px solid maroon",
    backgroundColor: "brown",
    width: "500px",
    margin: "20px auto",
  };
  const btnStyle = {
    display: "flex",
    justifyContent: "space-around",
    gap: "10px",
  };

  const [run, setRun] = useState(0);

  const handleRuns = () => {

  };

  return (
    <div style={cardStyle}>
      <h1>Player: Bangladeshi</h1>
      <h3>Score: {run}</h3>
      <div style={btnStyle}>
        <button onClick={handleRuns}>singles</button>
        <button onClick={handleRuns}>Six</button>
        <button onClick={handleRuns}>Four</button>
        <button onClick={handleRuns}>White</button>
      </div>
    </div>
  );
}
