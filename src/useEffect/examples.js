import DependencyArray from './DependencyArray';
import PageTitle from './PageTitle';
import FetchUser from './FetchUser';
import TimerCleanup from './TimerCleanup';
import WindowWidth from './WindowWidth';
import DebounceSearch from './DebounceSearch';

export const examples = [
  {
    id: 'deps',
    tab: 'Dependency array',
    Demo: DependencyArray,
    what: 'Dependency array batata hai ki effect kab chalega. Pehle render ke baad teeno chalte hain, uske baad array dekha jata hai.',
    steps: [
      'Shuru mein teeno 1 hain.',
      '"A badlo" dabao: "Bina array" aur "[a]" badhenge.',
      '"B badlo" dabao: sirf "Bina array" badhega.',
      '"[]" hamesha 1 rahega.',
    ],
    code: `useEffect(() => { ... });      // har render ke baad
useEffect(() => { ... }, []);  // sirf pehli baar
useEffect(() => { ... }, [a]); // pehli baar + jab a badle`,
    usedIn: 'Har useEffect mein. Effect jo state ya props use karta hai, wo array mein likho.',
  },
  {
    id: 'title',
    tab: 'Page title',
    Demo: PageTitle,
    what: 'document.title React ke bahar ki cheez hai. Bahar ki cheez ko state ke saath milana useEffect ka kaam hai.',
    steps: [
      '"Naya message" dabao.',
      'Upar browser ke tab ka naam dekho, number badlega.',
    ],
    code: `useEffect(() => {
  document.title = \`\${count} naye message\`;
}, [count]);`,
    usedIn: 'Chat ke unread messages, har page ka alag title.',
  },
  {
    id: 'fetch',
    tab: 'API call',
    Demo: FetchUser,
    what: 'userId badalte hi effect dobara chalta hai aur naya data laata hai. ignore flag purani request ka der se aaya jawab rok deta hai.',
    steps: [
      'Tab khulte hi pehla user load hoga.',
      '"Agla user" dabao: pehle Loading, phir naya user.',
      'Jaldi-jaldi dabao: aakhir mein sahi user hi dikhega.',
    ],
    code: `useEffect(() => {
  let ignore = false;

  async function loadUser() {
    const res = await fetch(url + userId);
    const data = await res.json();
    if (!ignore) setUser(data);
  }

  loadUser();
  return () => { ignore = true; };
}, [userId]);`,
    usedIn: 'Product list, user profile, dashboard ka data.',
  },
  {
    id: 'cleanup',
    tab: 'Cleanup',
    Demo: TimerCleanup,
    what: 'Effect se return kiya function cleanup hai. Ye component hatne par, aur effect dobara chalne se pehle chalta hai.',
    steps: [
      'Console kholo.',
      '"Clock hatao" dabao: "Timer band (cleanup)" print hoga.',
      '"Clock dikhao" dabao: naya timer 0 se shuru hoga.',
    ],
    code: `useEffect(() => {
  const timer = setInterval(tick, 1000);

  return () => clearInterval(timer); // cleanup
}, []);`,
    usedIn: 'Timer, event listener, chat ka socket connection.',
  },
  {
    id: 'resize',
    tab: 'Window event',
    Demo: WindowWidth,
    what: 'Listener ek baar lagta hai aur component hatne par hat jata hai. Cleanup na ho to listeners jama hote rehte hain.',
    steps: [
      'Browser window chhoti-badi karo.',
      'Width turant badlegi.',
    ],
    code: `useEffect(() => {
  window.addEventListener('resize', handleResize);

  return () =>
    window.removeEventListener('resize', handleResize);
}, []);`,
    usedIn: 'Resize, scroll, keyboard shortcut, online/offline status.',
  },
  {
    id: 'debounce',
    tab: 'Debounce search',
    Demo: DebounceSearch,
    what: 'Har akshar par purana timer cancel hota hai aur naya banta hai. 600ms tak kuch type na ho tabhi search hota hai.',
    steps: [
      'Tezi se "react" type karo.',
      '"Typing" turant badlega.',
      '"Search hua" typing rukne ke baad ek hi baar badlega.',
    ],
    code: `useEffect(() => {
  const timer = setTimeout(() => {
    setSearched(text);
  }, 600);

  return () => clearTimeout(timer);
}, [text]);`,
    usedIn: 'Search box, form ka auto-save.',
  },
];
