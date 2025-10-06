import React, { useState } from 'react';

const Counter3 = () => {
  const [count, setCount] = useState(100); // Start from 100 for variety

  return (
    <div>
      <h2>Counter 3</h2>
      <p>Current count: {count}</p>
      <button onClick={() => setCount(count - 1)}>Decrease</button>
    </div>
  );
};

export default Counter3;