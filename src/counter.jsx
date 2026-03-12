import { useState } from "react";

export default function counter() {
  const counterStyle = {
    border: "2px solid maroon",
    backgroundColor: "brown",
    width: "500px",
    margin: "0 auto",
  };

  //   let count = 0;
  //   function handleCount() {
  //         count ++;
  //         // console.log(count);

  //             document.getElementById("showCount").innerText = count;

  //   }

const [count, setCount] = useState(0);

const handleCount = () => {
  const newCount = count + 1;
  setCount(newCount);
}

  return (
    <div style={counterStyle}>
      <h1>
        Count: {count}
      </h1>
      <button onClick={handleCount}>Add</button>
    </div>
  );
}
