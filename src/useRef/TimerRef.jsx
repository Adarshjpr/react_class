import React, { useEffect, useRef } from 'react';

// 4. Timer ID store karna, display bhi direct ref se (bina re-render)
function TimerRef() {
  const timerRef = useRef(null);
  const secondsRef = useRef(0);
  const displayRef = useRef(null);

  function startTimer() {
    // Timer pehle se chal raha hai to dusra mat banao
    if (timerRef.current) return;

    timerRef.current = setInterval(() => {
      secondsRef.current++;
      displayRef.current.textContent = secondsRef.current;
    }, 1000);
  }

  function stopTimer() {
    clearInterval(timerRef.current);
    timerRef.current = null;
  }

  // Component hatne par timer band
  useEffect(() => stopTimer, []);

  return (
    <>
      <p>Seconds: <span ref={displayRef}>0</span></p>
      <button onClick={startTimer}>Start</button>
      <button onClick={stopTimer}>Stop</button>
    </>
  );
}

export default TimerRef;
