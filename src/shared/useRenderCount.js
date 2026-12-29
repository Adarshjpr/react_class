import { useRef } from 'react';

// Component kitni baar render hua, ye ginta hai.
// Sirf seekhne ke liye: asli project mein render ke andar ref mat badlo.
export function useRenderCount() {
  const count = useRef(0);
  count.current++;
  return count.current;
}
