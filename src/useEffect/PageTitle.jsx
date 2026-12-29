import React, { useEffect, useState } from 'react';

// 2. Browser tab ka title badalna
function PageTitle() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const oldTitle = document.title;
    document.title = `${count} naye message`;

    // Cleanup: purana title wapas
    return () => {
      document.title = oldTitle;
    };
  }, [count]);

  return (
    <>
      <p>Messages: {count}</p>
      <button onClick={() => setCount(count + 1)}>Naya message</button>
    </>
  );
}

export default PageTitle;
