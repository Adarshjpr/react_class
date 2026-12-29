import React, { useEffect, useState } from 'react'

const Child = () => {
  const [count, setCount] = useState(0)

  useEffect(() => {
    console.log("Child SHOW hua: timer start")

    const timer = setInterval(() => {
      console.log("set interval chal raha hai")
      setCount((c) => c + 1)
    }, 1000)

    // CLEANUP FUNCTION: Child HIDE hote hi ye chalega
    return () => {
      console.log("Child HIDE hua: cleanup chala, timer band")
      clearInterval(timer)   // ise comment karke farak dekho
    }
  }, [])

  return <h2>Timer: {count}</h2>
}

export default Child
