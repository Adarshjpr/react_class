import React from 'react';
import HookPage from '../shared/HookPage';
import { examples } from './examples';

function UseMemoExamples() {
  return (
    <HookPage
      title="useMemo"
      intro="Calculation ka result yaad rakho, dobara tabhi nikalo jab zaroorat ho."
      examples={examples}
    />
  );
}

export default UseMemoExamples;
