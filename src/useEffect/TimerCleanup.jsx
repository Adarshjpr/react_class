import React, { useEffect, useState } from 'react';

function Clock() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    console.log('Timer shuru');
    const timer = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => {
      console.log('Timer band (cleanup)');
      clearInterval(timer);
    };
  }, []);

  return <p>Seconds: {seconds}</p>;
}

// 4. Cleanup: component hate to timer bhi band
function TimerCleanup() {
  const [show, setShow] = useState(true);

  return (
    <>
      <div className="hook-child">
        {show ? <Clock /> : <p>Clock hata di gayi</p>}
      </div>
      <button onClick={() => setShow(!show)}>
        {show ? 'Clock hatao' : 'Clock dikhao'}
      </button>
    </>
  );
}

export default TimerCleanup;
