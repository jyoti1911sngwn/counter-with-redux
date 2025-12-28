import logo from "./logo.svg";
import "./App.css";
import { useState, useReducer } from "react";

function reducer(state, action) {
  switch(action.type){
    case 'increment' : 
    return { count: state.count + 1 };
    case 'decrement' :
    return { count: state.count - 1 };
    default:
      return state
  }
}

function App() {
  const [state, dispatch] = useReducer(reducer, { count: 0 });
  // const [count] = useReducer(reducer, 0)
  // const [count, setCount] = useState(0);
  function increment() {
    dispatch({type: 'increment'});
  }
  function decrement() {
    // setCount(count-1)
    dispatch({type: 'decrement'});
  }
  return (
    <div className="App">
      <button onClick={decrement}>-</button>
      {state.count}
      <button onClick={increment}>+</button>
    </div>
  );
}

export default App;
