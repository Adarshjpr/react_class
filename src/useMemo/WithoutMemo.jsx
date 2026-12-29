 import React, { useMemo, useState } from 'react'
 
 const WithoutMemo = () => {
const [ counter , setCounter] = useState(0)
const [ names  , setNames]   = useState();
 console.log( "component render")

 const squ =  useMemo(()=>{
  console.log( "calculation")
  return counter * counter ;

 } ,[counter])

   return (
 <>
      <h1>counter { counter}</h1> 
   <h1> Square { squ }</h1>
 
<button  onClick={() => setCounter(counter+1)}  > plus </button> 
<br />
<input type="text"    value={names} onChange={(e)=> setNames(e.target.value)}  />
 </>
  )
 }
 
 export default WithoutMemo