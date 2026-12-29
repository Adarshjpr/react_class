
import React, { useMemo, useState } from 'react'

const StudentMemo = () => {
const [text , setText] = useState(50)   // input mein jo type ho raha hai
const [marks , setMarks] = useState(50)  // button dabane par pakki value
const [age , setAge] = useState(50)
const total = useMemo(() => {
  console.log("Calculation Running")
  return marks * 2
},[marks])
  console.log("  re render")
  return (
<>
      <input
        type="number"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Marks dalo"
      />
      <button onClick={() => setMarks(Number(text))}>Enter</button>
      <h2>Marks: {marks}</h2>
    <h2>Total: {total}</h2>
       <h2> age : {age}</h2>

       <button onClick={() => setAge(age + 10)}>
        Increase age
      </button>
</>
  )
}

export default StudentMemo