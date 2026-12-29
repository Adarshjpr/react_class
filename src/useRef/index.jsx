import React from 'react';
import HookPage from '../shared/HookPage';
import { examples } from './examples';

function UseRefExamples() {
  return (
    <HookPage
      title="useRef"
      intro="Value ya DOM element ko yaad rakho, bina re-render kiye."
      examples={examples}
    />
  );
}

export default UseRefExamples;
