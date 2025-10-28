import '../styles/counter.css'
import { useState } from 'react';

function Counter() {
    const [count, setcounter]=useState(0);

return (
    <div className='counter'>
        <h1>Counter App</h1>
        <h2>{count}</h2>
        <button onClick={() => setcounter(count + 1)}>Increment</button>
        <button onClick={() => setcounter(count - 1)}>Decrement</button>
    </div>
  )
}

export default Counter
