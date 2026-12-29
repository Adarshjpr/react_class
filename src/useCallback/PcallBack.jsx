import React, { useCallback, useState } from 'react'
import CreactMemo from './CreactMemo';

export const PcallBack = () => {
   const [count, setCount] = useState(0);

  console.log("Parent Render");

   const handleClick = useCallback(() => {
    console.log("Child Button Clicked");
  }, []);
  return (
    <div>
      <h1>Count: {count}</h1>

      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>

      <CreactMemo  onClick={handleClick}/>
    </div>
  )
}
