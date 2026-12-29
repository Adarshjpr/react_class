import React, { useRef } from 'react';

// 1. Input ko focus karna (login, search bar, OTP)
function FocusInput() {
  const emailRef = useRef(null);

  function focusEmail() {
    emailRef.current.focus();
  }

  return (
    <>
      <input ref={emailRef} placeholder="Email" />
      <button onClick={focusEmail}>Focus Email</button>
    </>
  );
}

export default FocusInput;
