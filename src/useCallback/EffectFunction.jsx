import React, { useCallback, useEffect, useState } from 'react';

// 4. Function jo useEffect ki dependency hai
function EffectFunction() {
  const [room, setRoom] = useState(1);
  const [likes, setLikes] = useState(0);
  const [loads, setLoads] = useState([]);

  const loadMessages = useCallback(() => {
    // asli project mein yahan fetch hoga
    setLoads((prev) => [...prev, `Room ${room}`]);
  }, [room]);

  useEffect(() => {
    loadMessages();
  }, [loadMessages]);

  return (
    <>
      <p>Load hua: {loads.join(', ')}</p>
      <button onClick={() => setRoom(room + 1)}>Agla room</button>
      <button onClick={loadMessages}>Refresh</button>
      <button onClick={() => setLikes(likes + 1)}>Like ({likes})</button>
    </>
  );
}

export default EffectFunction;
