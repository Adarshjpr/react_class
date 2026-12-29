import React from 'react';
import HookPage from '../shared/HookPage';
import { examples } from './examples';

function ReactMemoExamples() {
  return (
    <HookPage
      title="React.memo"
      intro="Props same hain to child component ka render skip karo."
      examples={examples}
    />
  );
}

export default ReactMemoExamples;
