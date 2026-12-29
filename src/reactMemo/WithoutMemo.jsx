import React, { useState } from 'react';
import { useRenderCount } from '../shared/useRenderCount';

function Profile({ name }) {
  const renders = useRenderCount();

  return (
    <div className="hook-child">
      <p>{name}: {renders} baar render hua</p>
    </div>
  );
}

// 1. Problem: parent render hua to child bhi
function WithoutMemo() {
  const [count, setCount] = useState(0);

  return (
    <>
      <p>Parent count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Parent badlo</button>
      <Profile name="Adarsh" />
    </>
  );
}

export default WithoutMemo;
