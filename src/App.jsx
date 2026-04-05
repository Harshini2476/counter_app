import { useState } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);

  const increment = () => {
    if (count < 10) {
      setCount(count + 1);
    }
  };

  const decrement = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div className="container">
      <h1>React Counter App</h1>

      <div className="counter-box">
        <h2 className="count">{count}</h2>

        {count === 0 && (
          <p className="message">Minimum limit reached</p>
        )}

        {count === 10 && (
          <p className="message">Maximum limit reached</p>
        )}

        <div className="buttons">
          <button onClick={decrement} disabled={count === 0}>
            Decrement
          </button>

          <button onClick={reset}>
            Reset
          </button>

          <button onClick={increment} disabled={count === 10}>
            Increment
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
