import React, { useMemo, useState } from 'react'

const WithoutMemo = () => {

    const [counter , setCounter] = useState(0)
    const [name, setName]  = useState("")

  console.log("Component Render");

 const square = useMemo(()=>{
   console.log("Square Calculated");
  return counter * counter;

 
 },[counter])

  return (
   <>
     <h2>Counter: {counter}</h2>
      <h2>Square: {square}</h2>
     <button onClick={() => setCounter(counter + 1)}>
        Plus
      </button>
   
      <br />

      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter Name"
      />
   </>
  )
}

export default WithoutMemo