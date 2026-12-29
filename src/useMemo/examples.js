import WithoutMemo from './WithoutMemo';
import WithMemo from './WithMemo';
import FilterList from './FilterList';
import StableObject from './StableObject';

export const examples = [
  {
    id: 'without',
    tab: 'Bina useMemo',
    Demo: WithoutMemo,
    what: 'Component render hota hai to uska poora function dobara chalta hai. Isliye slow calculation bhi har baar chalti hai, chahe uska number badla ho ya nahi.',
    steps: [
      '"Like" dabao. Number nahi badla, phir bhi button atkega.',
      'Calculation time har baar lagbhag 300 ms dikhega.',
    ],
    code: `// har render par chalega
const result = slowDouble(number);`,
    usedIn: 'Ye problem hai. Agla tab iska solution hai.',
  },
  {
    id: 'with',
    tab: 'useMemo ke saath',
    Demo: WithMemo,
    what: 'useMemo result yaad rakhta hai. Number same hai to purana result turant mil jata hai.',
    steps: [
      '"Like" dabao: turant chalega, time 0 ms.',
      '"Number badlo" dabao: calculation sach mein chahiye, isliye 300 ms lagega.',
    ],
    code: `const result = useMemo(
  () => slowDouble(number),
  [number] // number badle tabhi dobara
);`,
    usedIn: 'Report ka total, chart ka data, bhaari calculation. a + b jaise chhote kaam par mat lagao, fayda nahi hoga.',
  },
  {
    id: 'filter',
    tab: 'List filter',
    Demo: FilterList,
    what: '5000 products ka filter sirf search badalne par chalta hai. Cart badalne par purani filtered list hi use hoti hai.',
    steps: [
      'Console kholo aur "99" search karo: "Filter chala" print hoga.',
      '"Cart" dabao: kuch print nahi hoga.',
    ],
    code: `const filtered = useMemo(
  () => products.filter((name) => name.includes(search)),
  [search]
);`,
    usedIn: 'Product search, badi table ka filter aur sort.',
  },
  {
    id: 'object',
    tab: 'Same object',
    Demo: StableObject,
    what: 'JavaScript mein { city } har baar naya object hota hai, chahe andar ki value same ho. useMemo wahi purana object wapas deta hai.',
    steps: [
      '"Like" 3 baar dabao: effect 1 par hi rahega.',
      '"City badlo" dabao: effect 2 ho jayega.',
      'Code mein useMemo hata kar dekho: "Like" par bhi effect chalega.',
    ],
    code: `const filter = useMemo(() => ({ city }), [city]);

useEffect(() => {
  // filter badle tabhi chalega
}, [filter]);`,
    usedIn: 'Object ya array jab useEffect ki dependency ho, ya React.memo wale child ka prop ho.',
  },
];
