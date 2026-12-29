import React from 'react';
import HookPage from '../shared/HookPage';
import { examples } from './examples';

function UseEffectExamples() {
  return (
    <HookPage
      title="useEffect"
      intro="Render ke baad bahar ka kaam karo: API, timer, event listener."
      examples={examples}
    />
  );
}

export default UseEffectExamples;
