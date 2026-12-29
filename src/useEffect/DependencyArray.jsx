import React, { useEffect, useRef, useState } from 'react';

function plusOne(ref) {
  ref.current.textContent = Number(ref.current.textContent) + 1;
}

// 1. Dependency array ke teen roop
function DependencyArray() {
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);

  const everyRef = useRef(null);
  const onceRef = useRef(null);
  const onlyARef = useRef(null);

  useEffect(() => {
    plusOne(everyRef);
  }); // array nahi: har render ke baad

  useEffect(() => {
    plusOne(onceRef);
  }, []); // khaali array: sirf pehli baar

  useEffect(() => {
    plusOne(onlyARef);
  }, [a]); // pehli baar + jab a badle

  return (
    <>
      <button onClick={() => setA(a + 1)}>A badlo ({a})</button>
      <button onClick={() => setB(b + 1)}>B badlo ({b})</button>
      <div className="hook-child">
        <p>Bina array: <span ref={everyRef}>0</span> baar chala</p>
        <p>[] : <span ref={onceRef}>0</span> baar chala</p>
        <p>[a] : <span ref={onlyARef}>0</span> baar chala</p>
      </div>
    </>
  );
}

export default DependencyArray;
