import WithoutMemo from './WithoutMemo';
import WithMemo from './WithMemo';
import ObjectProp from './ObjectProp';
import AllTogether from './AllTogether';

export const examples = [
  {
    id: 'without',
    tab: 'Bina memo',
    Demo: WithoutMemo,
    what: 'Parent render hota hai to React uske children bhi render karta hai, chahe unke props na badle hon.',
    steps: [
      '"Parent badlo" dabao.',
      'Name wahi hai, phir bhi child ka render count badhega.',
    ],
    code: `function Profile({ name }) {
  return <p>{name}</p>;
}`,
    usedIn: 'Chhote components mein ye normal hai aur fast hai. Dikkat tab hai jab child bhaari ho.',
  },
  {
    id: 'with',
    tab: 'memo ke saath',
    Demo: WithMemo,
    what: 'memo render se pehle purane aur naye props compare karta hai. Same hain to child ka render skip.',
    steps: [
      '"Parent badlo" dabao: child 1 par rahega.',
      '"Name badlo" dabao: prop badla, isliye child render hoga.',
    ],
    code: `import { memo } from 'react';

const Profile = memo(function Profile({ name }) {
  return <p>{name}</p>;
});`,
    usedIn: 'Bhaari chart, badi list ki row. Dhyan rahe: ye hook nahi hai, component par lagta hai.',
  },
  {
    id: 'object',
    tab: 'Object prop',
    Demo: ObjectProp,
    what: 'memo object ke andar nahi dekhta, sirf ye dekhta hai ki object wahi hai ya naya. Naya object matlab badla hua prop.',
    steps: [
      '"Parent badlo" 3 baar dabao.',
      '"Normal object" wala child har baar render hoga.',
      '"useMemo object" wala 1 par rahega.',
    ],
    code: `const newUser = { name: 'Adarsh' }; // har baar naya
const sameUser = useMemo(
  () => ({ name: 'Adarsh' }), []   // wahi object
);

<UserCard user={sameUser} />`,
    usedIn: 'memo wale child ko object ya array dena ho to useMemo, function dena ho to useCallback.',
  },
  {
    id: 'together',
    tab: 'Teeno saath',
    Demo: AllTogether,
    what: 'React.memo row ka render rokta hai, useCallback function ko same rakhta hai, aur useMemo done count yaad rakhta hai.',
    steps: [
      'Input mein type karo: koi row render nahi hogi.',
      'Ek task par "Done" dabao: sirf usi row ka render count badhega.',
    ],
    code: `// component
const TaskRow = memo(...);
// function
const handleToggle = useCallback(..., []);
// value
const doneCount = useMemo(..., [tasks]);

<TaskRow task={task} onToggle={handleToggle} />`,
    usedIn: 'Todo app, cart, admin table. Pehle simple code likho, slow lage tab ye lagao.',
  },
];
