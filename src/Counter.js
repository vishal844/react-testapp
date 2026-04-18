import React, { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  const handleIncrement = () => setCount(count + 1);
  const handleDecrement = () => setCount(count - 1);

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h2>Counter Component</h2>
      <p>Current Count: <strong>{count}</strong></p>
      <button onClick={handleIncrement} style={{ marginRight: '10px' }}>
        Increment
      </button>
      <button onClick={handleDecrement}>
        Decrement
      </button>
    </div>
  );
}

export default Counter;
