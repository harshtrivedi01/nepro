import { useState } from "react";
import Home1 from "./home/Home1";  // Correct import (NO .jsx needed)

import "./App.css";
import Navbar from "./home/Navbar";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
     <Navbar/>
     <Home1/>
    </>
  );
}

export default App;
