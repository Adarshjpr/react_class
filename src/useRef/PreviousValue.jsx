import React, { useEffect, useRef, useState } from 'react';

// 2. State ki pichli value yaad rakhna
function PreviousValue() {
  const [count, setCount] = useState(0);
  const previousValue = useRef(0);

  // useEffect render ke BAAD chalta hai,
  // isliye screen par ref ki purani value hi dikhti hai
  useEffect(() => {
    previousValue.current = count;
  }, [count]);

  return (
    <>
      <p>Current: {count}</p>
      <p>Previous: {previousValue.current}</p>
      <button onClick={() => setCount(count + 1)}>Add</button>
    </>
  );
}

export default PreviousValue;
