import React, { memo, useMemo, useState } from 'react';
import { useRenderCount } from '../shared/useRenderCount';

const UserCard = memo(function UserCard({ label, user }) {
  const renders = useRenderCount();

  return (
    <div className="hook-child">
      <p>{label} ({user.name}): {renders} baar render hua</p>
    </div>
  );
});

// 3. Object prop memo ko bekaar kar deta hai
function ObjectProp() {
  const [count, setCount] = useState(0);

  const newUser = { name: 'Adarsh' }; // har render par naya object
  const sameUser = useMemo(() => ({ name: 'Adarsh' }), []); // wahi object

  return (
    <>
      <p>Parent count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Parent badlo</button>
      <UserCard label="Normal object" user={newUser} />
      <UserCard label="useMemo object" user={sameUser} />
    </>
  );
}

export default ObjectProp;
