import React, { memo, useState } from 'react';
import { useRenderCount } from '../shared/useRenderCount';

const Profile = memo(function Profile({ name }) {
  const renders = useRenderCount();

  return (
    <div className="hook-child">
      <p>{name}: {renders} baar render hua</p>
    </div>
  );
});

// 2. Solution: name same hai to child skip
function WithMemo() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('Adarsh');

  return (
    <>
      <p>Parent count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Parent badlo</button>
      <button onClick={() => setName(name === 'Adarsh' ? 'Rahul' : 'Adarsh')}>Name badlo</button>
      <Profile name={name} />
    </>
  );
}

export default WithMemo;
