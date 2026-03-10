import { useState } from "react";
import "./App.css";
import Navbar from "./components/navbar/navbar";
import Footer from "./components/footer/Footer";



function App() {

  const [count, setCount] = useState(0);

  return (
  <>
<Navbar/>
    <div className="container">

      <div className="counter-box">

        <h1>Counter</h1>

        <h2>{count}</h2>

        <div className="buttons">

          <button onClick={() => setCount(count + 1)}>Increment</button>

          <button onClick={() =>  count>0?setCount(count - 1):setCount(0)}>Decrement</button>

          <button onClick={() => setCount(0)}>Reset</button>

        </div>

      </div>

    </div>
    <Footer/>
  </>
  );
}

export default App;