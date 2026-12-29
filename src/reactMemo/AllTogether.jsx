import React, { memo, useCallback, useMemo, useState } from 'react';
import { useRenderCount } from '../shared/useRenderCount';

const startTasks = [
  { id: 1, title: 'React padhna', done: false },
  { id: 2, title: 'Project banana', done: false },
  { id: 3, title: 'Code push karna', done: false },
];

// React.memo: sirf wahi row render hogi jiska task badla
const TaskRow = memo(function TaskRow({ task, onToggle }) {
  const renders = useRenderCount();

  return (
    <div className="hook-child">
      <p>{task.title}: {task.done ? 'ho gaya' : 'baaki'} (render: {renders})</p>
      <button onClick={() => onToggle(task.id)}>
        {task.done ? 'Wapas kholo' : 'Done'}
      </button>
    </div>
  );
});

// 4. React.memo + useCallback + useMemo
function AllTogether() {
  const [tasks, setTasks] = useState(startTasks);
  const [text, setText] = useState('');

  // useCallback: function same rahe
  const handleToggle = useCallback((id) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, done: !task.done } : task))
    );
  }, []);

  // useMemo: result yaad rahe
  const doneCount = useMemo(
    () => tasks.filter((task) => task.done).length,
    [tasks]
  );

  return (
    <>
      <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Yahan type karo" />
      <p>Done: {doneCount} / {tasks.length}</p>
      {tasks.map((task) => (
        <TaskRow key={task.id} task={task} onToggle={handleToggle} />
      ))}
    </>
  );
}

export default AllTogether;
