import React, { useState } from 'react';
import MemoButton from './MemoButton';

// 1. Problem: har render par naya function
function WithoutCallback() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState('');

  function handleAdd() {
    setCount((prev) => prev + 1);
  }

  return (
    <>
      <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Yahan type karo" />
      <p>Count: {count}</p>
      <MemoButton onAdd={handleAdd} />
    </>
  );
}

export default WithoutCallback;
