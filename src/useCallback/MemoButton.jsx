import React, { memo } from 'react';
import { useRenderCount } from '../shared/useRenderCount';

// memo: props same hain to render skip
const MemoButton = memo(function MemoButton({ onAdd }) {
  const renders = useRenderCount();

  return (
    <div className="hook-child">
      <p>Child {renders} baar render hua</p>
      <button onClick={onAdd}>Child se add karo</button>
    </div>
  );
});

export default MemoButton;
