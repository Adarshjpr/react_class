import React, { useRef } from 'react';

// Nakli API: 2 second baad complete hoti hai.
// Real project mein iski jagah fetch('/api/submit', { method: 'POST' }) aayega
function fakeApi() {
  return new Promise((resolve) => setTimeout(resolve, 2000));
}

// 3. Duplicate API request rokna (form submit, payment)
function SubmitGuard() {
  const isSubmitting = useRef(false);
  const requestCount = useRef(0);
  const displayRef = useRef(null);

  async function submitForm() {
    // Pehli request chal rahi hai to yahin se wapas
    if (isSubmitting.current) return;

    isSubmitting.current = true;
    requestCount.current++;
    displayRef.current.textContent = requestCount.current;

    try {
      await fakeApi();
    } finally {
      isSubmitting.current = false;
    }
  }

  return (
    <>
      <p>Requests bheji gayi: <span ref={displayRef}>0</span></p>
      <button onClick={submitForm}>Submit (jaldi-jaldi click karo)</button>
    </>
  );
}

export default SubmitGuard;
