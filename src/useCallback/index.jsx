import React from 'react';
import HookPage from '../shared/HookPage';
import { examples } from './examples';

function UseCallbackExamples() {
  return (
    <HookPage
      title="useCallback"
      intro="Function ko yaad rakho, taaki har render par naya function na mile."
      examples={examples}
    />
  );
}

export default UseCallbackExamples;
