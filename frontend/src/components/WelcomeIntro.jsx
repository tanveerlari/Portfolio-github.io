import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';

const BOOT_LINES = [
  { tag: '', text: 'Initializing Tanveer Lari Portfolio ...' },
  { tag: '[ OK ]', text: 'Started UI/UX & Frontend Systems.' },
  { tag: '[ OK ]', text: 'Mounted Interactive Projects & Live Demos.' },
  { tag: '[ OK ]', text: 'Reached target Creative Engineering (Mumbai).' },
];

const WELCOME_TITLE = 'Welcome to Tanveer Lari.';
const BIO_LINE =
  'UI/UX & Full-Stack Developer at Kaizennic — turning thoughtful design and solid logic into fast, user-centered digital products.';

export default function WelcomeIntro({ onComplete }) {
  const [visibleLines, setVisibleLines] = useState(0);
  const [typedTitle, setTypedTitle] = useState('');
  const [typedBio, setTypedBio] = useState('');
  const [showFooter, setShowFooter] = useState(false);
  const [fadingOut, setFadingOut] = useState(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;
  const skipTimerRef = useRef(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setVisibleLines(BOOT_LINES.length);
      setTypedTitle(WELCOME_TITLE);
      setTypedBio(BIO_LINE);
      setShowFooter(true);
      const t = setTimeout(() => {
        setFadingOut(true);
        skipTimerRef.current = setTimeout(() => onCompleteRef.current?.(), 250);
      }, 900);
      return () => {
        clearTimeout(t);
        if (skipTimerRef.current) clearTimeout(skipTimerRef.current);
      };
    }

    const timers = [];
    const intervals = [];
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Line-by-line boot sequence
    BOOT_LINES.forEach((_, idx) => {
      timers.push(
        setTimeout(() => setVisibleLines(idx + 1), 250 + idx * 420)
      );
    });

    // Type welcome headline after boot lines
    const titleStart = 250 + BOOT_LINES.length * 420 + 250;
    const titleSpeed = 55;
    const bioSpeed = 22;

    timers.push(
      setTimeout(() => {
        let charIndex = 0;
        const titleInterval = setInterval(() => {
          charIndex += 1;
          setTypedTitle(WELCOME_TITLE.slice(0, charIndex));
          if (charIndex >= WELCOME_TITLE.length) {
            clearInterval(titleInterval);

            // Pause briefly, then type bio line-by-line
            timers.push(
              setTimeout(() => {
                let bioIndex = 0;
                const bioInterval = setInterval(() => {
                  bioIndex += 1;
                  setTypedBio(BIO_LINE.slice(0, bioIndex));
                  if (bioIndex >= BIO_LINE.length) {
                    clearInterval(bioInterval);
                    setShowFooter(true);

                    // Hold briefly so user can read the complete screen
                    timers.push(
                      setTimeout(() => {
                        setFadingOut(true);
                        timers.push(
                          setTimeout(() => {
                            onCompleteRef.current?.();
                          }, 500)
                        );
                      }, 1500)
                    );
                  }
                }, bioSpeed);
                intervals.push(bioInterval);
              }, 300)
            );
          }
        }, titleSpeed);
        intervals.push(titleInterval);
      }, titleStart)
    );

    return () => {
      document.body.style.overflow = prevOverflow;
      timers.forEach(clearTimeout);
      intervals.forEach(clearInterval);
      if (skipTimerRef.current) clearTimeout(skipTimerRef.current);
    };
  }, []);

  const handleSkip = () => {
    if (fadingOut) return;
    setFadingOut(true);
    skipTimerRef.current = setTimeout(() => onCompleteRef.current?.(), 260);
  };

  return (
    <div
      className={`welcome-terminal fixed inset-0 z-[100] bg-[#080808] text-[#ededed] flex items-center justify-center px-5 sm:px-8 transition-opacity duration-500 ${
        fadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      role="status"
      aria-live="polite"
      aria-label="Welcome intro"
    >
      {/* Subtle grid background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.18] bg-cosmic-grid"
        aria-hidden="true"
      />

      <button
        type="button"
        onClick={handleSkip}
        className="absolute top-5 right-5 sm:top-7 sm:right-7 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-neutral-800 bg-neutral-900/80 text-xs font-mono text-neutral-400 hover:text-white hover:border-neutral-700 transition-colors cursor-pointer"
      >
        <span>Skip</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </button>

      <div className="relative z-10 w-full max-w-2xl space-y-6">
        {/* Terminal boot lines */}
        <div className="space-y-2 font-mono text-xs sm:text-sm text-neutral-400 min-h-[6.5rem]">
          {BOOT_LINES.slice(0, visibleLines).map((line, i) => (
            <div key={i} className="flex items-start gap-2 animate-fadeIn">
              {line.tag && (
                <span className="text-emerald-400 font-semibold shrink-0">
                  {line.tag}
                </span>
              )}
              <span className={line.tag ? 'text-neutral-300' : 'text-neutral-500'}>
                {line.text}
              </span>
            </div>
          ))}
        </div>

        {/* Typed welcome headline */}
        <div className="pt-3 border-t border-neutral-900">
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white font-mono min-h-[1.3em]">
            {typedTitle}
            {typedTitle.length > 0 && typedTitle.length < WELCOME_TITLE.length && (
              <span className="text-emerald-400 animate-pulse">_</span>
            )}
          </h1>

          {/* Appreciation / intro line */}
          <p className="mt-4 text-sm sm:text-base text-neutral-300 leading-relaxed max-w-xl min-h-[3.5rem]">
            {typedBio}
            {typedTitle.length === WELCOME_TITLE.length && typedBio.length < BIO_LINE.length && (
              <span className="text-emerald-400 animate-pulse">_</span>
            )}
          </p>

          <div
            className={`mt-5 flex items-center gap-2 text-[11px] font-mono text-neutral-500 transition-opacity duration-500 ${
              showFooter ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>Entering portfolio...</span>
          </div>
        </div>
      </div>
    </div>
  );
}
