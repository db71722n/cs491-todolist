import React, { useState } from 'react';

const Counter2 = () => {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>Counter 2</h2>
      <p>Current count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increase</button>
    </div>
  );
};

export default Counter2;