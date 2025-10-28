import { useEffect, useState } from "react";
import "../styles/counterlocal.css";

function CounterLocal() {
  const [counter, setCounter] = useState<number>(0);

  useEffect(() => {
    const storage = localStorage.getItem("counter");
    if (storage) {
      const parsed = parseInt(storage, 10);
      if (!isNaN(parsed)) {
        setCounter(parsed);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("counter", counter.toString());
  }, [counter]);

  return (
    <div className="counterlocal">
      <h1>Counter: {counter}</h1>
      <button onClick={() => setCounter(counter + 1)}>Increment</button>
      <button onClick={() => setCounter(counter - 1)}>Decrement</button>
    </div>
  );
}

export default CounterLocal;