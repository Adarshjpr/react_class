import React, { useEffect, useMemo, useRef, useState } from 'react';

function plusOne(ref) {
  ref.current.textContent = Number(ref.current.textContent) + 1;
}

// 4. Object ko same rakhna, taaki useEffect bekaar mein na chale
function StableObject() {
  const [city, setCity] = useState('Delhi');
  const [likes, setLikes] = useState(0);
  const runsRef = useRef(null);

  // useMemo hata do to har render par naya object banega
  const filter = useMemo(() => ({ city }), [city]);

  useEffect(() => {
    plusOne(runsRef);
  }, [filter]);

  return (
    <>
      <p>City: {filter.city}</p>
      <p>Effect <span ref={runsRef}>0</span> baar chala</p>
      <button onClick={() => setCity(city === 'Delhi' ? 'Mumbai' : 'Delhi')}>City badlo</button>
      <button onClick={() => setLikes(likes + 1)}>Like ({likes})</button>
    </>
  );
}

export default StableObject;
