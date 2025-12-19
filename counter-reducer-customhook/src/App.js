import logo from './logo.svg';
import './App.css';
import { useState } from 'react';

function App() {
  const [count, setCount] = useState(0)
  function increment(){
    setCount(count+1)
  }
  function decrement(){
    setCount(count-1)
  }
  return (
    <div className="App">
     <button onClick={increment}>
      +
     </button>
     {count}
     <button onClick={decrement}>
      -
     </button>
    </div>
  );
}

export default App;
