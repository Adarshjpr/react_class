import React, { useCallback, useState } from 'react';
import MemoButton from './MemoButton';

// 2. Solution: wahi function dobara milta hai
function WithCallback() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState('');

  const handleAdd = useCallback(() => {
    setCount((prev) => prev + 1);
  }, []);

  return (
    <>
      <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Yahan type karo" />
      <p>Count: {count}</p>
      <MemoButton onAdd={handleAdd} />
    </>
  );
}

export default WithCallback;
