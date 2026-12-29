import React, { useCallback, useState } from 'react';

// 3. Aam galti: dependency bhoolna
function StaleValue() {
  const [count, setCount] = useState(0);

  // GALAT: count hamesha 0 yaad rahega, isliye 1 se aage nahi badhega
  const wrongAdd = useCallback(() => {
    setCount(count + 1);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // SAHI: React khud latest value (prev) deta hai
  const rightAdd = useCallback(() => {
    setCount((prev) => prev + 1);
  }, []);

  return (
    <>
      <p>Count: {count}</p>
      <button onClick={wrongAdd}>Galat add</button>
      <button onClick={rightAdd}>Sahi add</button>
    </>
  );
}

export default StaleValue;
