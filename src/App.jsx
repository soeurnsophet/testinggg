import React, { useMemo, useState } from "react";
import Home from "@/Home/home";
import CounterReducer from "./components/useReducer/CounterReducer";
import Pagination from "./components/Pagination";
import Slide from "./components/Slide";
function App() {
  const [c, setC] = useState(0);
  const re = useMemo(() => {
    console.log("useMemo");
  }, [c]);
  return (
    <>
      {/* <div>{re}</div> */}
      {/* <Home /> */}
      {/* <CounterReducer /> */}
      {/* <Pagination /> */}
      <Slide/>
    </>
  );
}

export default App;
