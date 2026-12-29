import React, { useEffect, useRef, useState } from 'react';

// 6. Assignment: timer ID useRef mein, display useState se
function Stopwatch() {
  const [seconds, setSeconds] = useState(0);
  const timerRef = useRef(null);

  function start() {
    if (timerRef.current) return;

    timerRef.current = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);
  }

  function stop() {
    clearInterval(timerRef.current);
    timerRef.current = null;
  }

  function reset() {
    stop();
    setSeconds(0);
  }

  // Component hatne par timer band
  useEffect(() => stop, []);

  return (
    <>
      <p>Seconds: {seconds}</p>
      <button onClick={start}>Start</button>
      <button onClick={stop}>Stop</button>
      <button onClick={reset}>Reset</button>
    </>
  );
}

export default Stopwatch;
