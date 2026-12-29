import RefHook from './RefHook';
import FocusInput from './FocusInput';
import PreviousValue from './PreviousValue';
import SubmitGuard from './SubmitGuard';
import TimerRef from './TimerRef';
import VideoControl from './VideoControl';
import Stopwatch from './Stopwatch';

// Naya tab chahiye? Bas is list mein ek object add karo.
export const examples = [
  {
    id: 'basic',
    tab: 'useRef vs useState',
    Demo: RefHook,
    what: 'Ref ki value badalne par component dobara render nahi hota. State badalne par hota hai.',
    steps: [
      '"add" 3 baar dabao. Ref andar 3 ho gaya, lekin screen par number nahi badla.',
      'Ab "Update State" dabao. State ne re-render kiya, isliye ref ka 3 bhi dikh gaya.',
      'Console kholo: "hello world" sirf "Update State" par print hota hai.',
    ],
    code: `const refValue = useRef(0);
const [state, setState] = useState(0);

refValue.current = refValue.current + 1; // re-render nahi
setState(state + 1);                     // re-render hoga`,
    usedIn: 'Jo value screen par dikhani hai use state mein rakho, baaki ref mein.',
  },
  {
    id: 'focus',
    tab: 'Input focus',
    Demo: FocusInput,
    what: 'ref={emailRef} lagane se emailRef.current mein asli <input> element aa jata hai.',
    steps: [
      '"Focus Email" dabao.',
      'Cursor input mein aa jayega, bina input par click kiye.',
    ],
    code: `const emailRef = useRef(null);

emailRef.current.focus();

<input ref={emailRef} />`,
    usedIn: 'Login, signup, search bar, OTP form, chat ka message box.',
  },
  {
    id: 'previous',
    tab: 'Previous value',
    Demo: PreviousValue,
    what: 'useEffect render ke baad chalta hai. Isliye screen par ref ki purani value dikhti hai, aur uske baad ref update hota hai.',
    steps: [
      '"Add" do baar dabao.',
      'Current 2 dikhega aur Previous 1.',
    ],
    code: `const previousValue = useRef(0);

useEffect(() => {
  previousValue.current = count;
}, [count]);`,
    usedIn: 'Pichla price, pichli search query, dashboard mein badlav dikhana.',
  },
  {
    id: 'submit',
    tab: 'Duplicate submit',
    Demo: SubmitGuard,
    what: 'Ref turant update hota hai, jabki state agle render mein. Isliye tez double click rokne ke liye ref sahi hai.',
    steps: [
      '"Submit" par jaldi-jaldi 5 baar click karo. Sirf 1 request jayegi.',
      '2 second ruko (nakli API complete hogi), phir click karo. Ab count 2 hoga.',
    ],
    code: `const isSubmitting = useRef(false);

if (isSubmitting.current) return; // pehli request chal rahi hai
isSubmitting.current = true;`,
    usedIn: 'Payment, form submit, order place karna.',
  },
  {
    id: 'timer',
    tab: 'Timer ID',
    Demo: TimerRef,
    what: 'setInterval ek ID deta hai. Timer band karne ke liye wahi ID chahiye, isliye use ref mein sambhal kar rakhte hain.',
    steps: [
      '"Start" dabao, seconds badhne lagenge.',
      '"Stop" dabao. clearInterval ref wali ID se timer band karega.',
      'Yahan number bhi seedha ref se likha ja raha hai, bina re-render.',
    ],
    code: `const timerRef = useRef(null);

timerRef.current = setInterval(tick, 1000); // ID save
clearInterval(timerRef.current);            // ID se band`,
    usedIn: 'Countdown, debounce, auto-slider.',
  },
  {
    id: 'video',
    tab: 'Video control',
    Demo: VideoControl,
    what: 'Ref se <video> element milta hai, to uske play() aur pause() seedhe chala sakte ho.',
    steps: [
      '"Play" dabao, video chalegi.',
      '"Pause" dabao, video rukegi.',
    ],
    code: `const videoRef = useRef(null);

videoRef.current.play();
videoRef.current.pause();

<video ref={videoRef} src="/video.mp4" />`,
    usedIn: 'LMS ka video player, audio player, scroll, animation.',
  },
  {
    id: 'stopwatch',
    tab: 'Stopwatch',
    Demo: Stopwatch,
    what: 'Assignment: dono hooks saath mein. Timer ID ref mein, kyunki wo dikhani nahi hai. Seconds state mein, kyunki wo dikhane hain.',
    steps: [
      '"Start" dabao. Do baar dabane par bhi ek hi timer chalega.',
      '"Stop" se ruk jayega, "Reset" se 0 ho jayega.',
    ],
    code: `const [seconds, setSeconds] = useState(0); // dikhana hai
const timerRef = useRef(null);             // sirf yaad rakhna hai

timerRef.current = setInterval(() => {
  setSeconds((prev) => prev + 1);
}, 1000);`,
    usedIn: 'Stopwatch, quiz timer, OTP resend timer.',
  },
];
