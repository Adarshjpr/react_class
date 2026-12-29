import React, { useEffect, useState } from 'react';

// 6. Debounce: typing rukne ke baad hi search karo
function DebounceSearch() {
  const [text, setText] = useState('');
  const [searched, setSearched] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearched(text); // asli project mein yahan API call hogi
    }, 600);

    // Naya akshar type hua to purana timer cancel
    return () => clearTimeout(timer);
  }, [text]);

  return (
    <>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Kuch search karo"
      />
      <p>Typing: {text}</p>
      <p>Search hua: {searched}</p>
    </>
  );
}

export default DebounceSearch;
