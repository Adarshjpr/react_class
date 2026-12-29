import WithoutCallback from './WithoutCallback';
import WithCallback from './WithCallback';
import StaleValue from './StaleValue';
import EffectFunction from './EffectFunction';

export const examples = [
  {
    id: 'without',
    tab: 'Bina useCallback',
    Demo: WithoutCallback,
    what: 'Parent ke har render par handleAdd naya function banta hai. Child par React.memo laga hai, par use naya prop milta hai, isliye wo bhi render hota hai.',
    steps: [
      'Input mein kuch type karo.',
      'Child ka us text se koi lena-dena nahi, phir bhi uska render count badhega.',
    ],
    code: `function handleAdd() { // har render par naya
  setCount((prev) => prev + 1);
}

<MemoButton onAdd={handleAdd} />`,
    usedIn: 'Ye problem hai. Agla tab iska solution hai.',
  },
  {
    id: 'with',
    tab: 'useCallback ke saath',
    Demo: WithCallback,
    what: 'useCallback wahi purana function wapas deta hai. Child ko prop same dikhta hai, isliye React.memo render skip kar deta hai.',
    steps: [
      'Input mein type karo: child 1 par hi rahega.',
      '"Child se add karo" dabao: count badhega, child phir bhi 1 par.',
    ],
    code: `const handleAdd = useCallback(() => {
  setCount((prev) => prev + 1);
}, []);

<MemoButton onAdd={handleAdd} />`,
    usedIn: 'React.memo wale child ko function dena. Child par memo nahi hai to akela useCallback render nahi rokta.',
  },
  {
    id: 'stale',
    tab: 'Aam galti',
    Demo: StaleValue,
    what: 'Function ko wahi count yaad rehta hai jo uske bante samay tha. [] likhne par wo hamesha pehle render wala 0 dekhta hai.',
    steps: [
      '"Galat add" 3 baar dabao: count 1 par atak jayega.',
      '"Sahi add" 3 baar dabao: har baar badhega.',
      'Phir "Galat add" dabao: count wapas 1 ho jayega.',
    ],
    code: `// GALAT: count hamesha 0
useCallback(() => setCount(count + 1), []);

// SAHI
useCallback(() => setCount((prev) => prev + 1), []);

// Ye bhi sahi, par count badalne par naya function
useCallback(() => setCount(count + 1), [count]);`,
    usedIn: 'Jab bhi useCallback, useMemo ya useEffect mein state use karo, ye check karo.',
  },
  {
    id: 'effect',
    tab: 'useEffect ke saath',
    Demo: EffectFunction,
    what: 'loadMessages effect ki dependency hai. useCallback ki wajah se wo room badalne par hi naya banta hai, isliye effect bhi tabhi chalta hai.',
    steps: [
      '"Like" dabao: kuch load nahi hoga.',
      '"Agla room" dabao: naya room load hoga.',
      '"Refresh" dabao: wahi function button se bhi chalta hai.',
    ],
    code: `const loadMessages = useCallback(() => {
  // room ke messages lao
}, [room]);

useEffect(() => {
  loadMessages();
}, [loadMessages]);`,
    usedIn: 'Jab ek hi fetch function page khulne par aur Refresh button par chahiye.',
  },
];
