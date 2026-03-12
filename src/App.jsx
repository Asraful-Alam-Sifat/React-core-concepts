
import Counter from "./counter";
import Batsman from "./player";
import "./App.css";

function App() {
  function handleAlart() {
    alert("Successfully Click the button");
   
  }

  return (
    <>
      <h1>React</h1>
     <Batsman></Batsman>
<Counter></Counter>
      {/* <button onClick={handleAlart}>Click me</button> */}
    </>
  );
}

export default App;
