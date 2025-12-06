import React, { useReducer } from "react";

function counterReducer() {
  const initialState = { count: 0 };
  const [state, dispatch] = useReducer(reducer, initialState);
  function reducer(state, action) {
    switch (action.type) {
      case "incre":
        return { ...state, count: state.count + 1 };
      case "descr":
        return { ...state, count: state.count - 1 };
      default:
        return state;
    }
  }
  return (
    <div>
      <h1>{state.count}</h1>
      <button
        className="bg-red-500 p-2"
        onClick={() => {
          dispatch({ type: "d" });
        }}>
        +
      </button>
    </div>
  );
}

export default counterReducer;
