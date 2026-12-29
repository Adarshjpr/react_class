import React from 'react'

const CreactMemo = React.memo(({onClick}) => {
  console.log("Child Render");

return (
    <button onClick={onClick}>
      Click Me
    </button>
  );
});
export default CreactMemo