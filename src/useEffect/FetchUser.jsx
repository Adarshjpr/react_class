import React, { useEffect, useState } from 'react';

// 3. API se data laana
function FetchUser() {
  const [userId, setUserId] = useState(1);
  const [user, setUser] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let ignore = false;
    setUser(null);
    setError('');

    async function loadUser() {
      try {
        const res = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);
        if (!res.ok) throw new Error('Request fail');
        const data = await res.json();
        if (!ignore) setUser(data);
      } catch (err) {
        if (!ignore) setError('Data nahi aaya. Internet check karo.');
      }
    }

    loadUser();

    // userId badal gaya to purani request ka jawab mat dikhao
    return () => {
      ignore = true;
    };
  }, [userId]);

  return (
    <>
      <div className="hook-child">
        {error && <p>{error}</p>}
        {!error && !user && <p>Loading...</p>}
        {user && <p>{user.id}. {user.name} ({user.email})</p>}
      </div>
      <button onClick={() => setUserId(userId === 10 ? 1 : userId + 1)}>Agla user</button>
    </>
  );
}

export default FetchUser;
