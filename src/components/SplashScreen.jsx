

import { useState, useEffect } from 'react';

export function SplashScreen({ onComplete }) {
  const [phase, setPhase] = useState(0); 
  const [text, setText] = useState('');
  const [showBg, setShowBg] = useState(false);
  const [isFadingOut, setIsFadingOut] = useState(false);

  const tenTwentyText = 'TenTwenty';
  const welcomeText = 'Welcome to TenTwenty Farms';

  useEffect(() => {
    if (phase === 0) {
      let i = 0;
      const interval = setInterval(() => {
        if (i <= tenTwentyText.length) {
          setText(tenTwentyText.slice(0, i));
          i++;
        } else {
          clearInterval(interval);
          setTimeout(() => setPhase(1), 500);
        }
      }, 150);
      return () => clearInterval(interval);
    }

    if (phase === 1) {
      let i = tenTwentyText.length;
      const interval = setInterval(() => {
        if (i >= 0) {
          setText(tenTwentyText.slice(0, i));
          i--;
        } else {
          clearInterval(interval);
          setPhase(2);
        }
      }, 100);
      return () => clearInterval(interval);
    }

    if (phase === 2) {
      requestAnimationFrame(() => {
        setShowBg(true);
      });
      setTimeout(() => setPhase(3), 800);
    }

    if (phase === 3) {
      let i = 0;
      const interval = setInterval(() => {
        if (i <= welcomeText.length) {
          setText(welcomeText.slice(0, i));
          i++;
        } else {
          clearInterval(interval);
          setTimeout(() => {
            setIsFadingOut(true);
            setTimeout(() => setPhase(4), 1000);
          }, 600);
        }
      }, 80);
      return () => clearInterval(interval);
    }
  }, [phase]);

  useEffect(() => {
    if (phase === 4) {
      const timer = setTimeout(() => {
        onComplete?.();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [phase, onComplete]);

  const isCompletelyHidden = phase === 4;

  return (
    <div 
      className={`fixed inset-0 z-[100] flex items-center justify-center ${
        isCompletelyHidden ? 'hidden' : ''
      }`}
      style={{
        backgroundColor: showBg ? '#4a48f3' : 'white',
        opacity: isFadingOut ? 0 : 1,
        transition: 'opacity 1000ms cubic-bezier(0.65, 0, 0.35, 1), background-color 600ms cubic-bezier(0.4, 0, 0.2, 1)',
        willChange: 'opacity, background-color',
        transform: 'translateZ(0)',
        backfaceVisibility: 'hidden', 
      }}
    >
      <div className="text-center">
        <h1 
          className={`font-['Work_Sans'] text-[48px] md:text-[72px] font-normal tracking-[-1px] ${
            showBg ? 'text-white' : 'text-[#4a48f3]'
          }`}
          style={{
            transition: 'color 600ms cubic-bezier(0.4, 0, 0.2, 1)',
            willChange: 'color',
          }}
        >
          {text}
          <span 
            className="animate-pulse"
            style={{
              opacity: isFadingOut ? 0 : 1,
              transition: 'opacity 300ms',
            }}
          >
            |
          </span>
        </h1>
      </div>
    </div>
  );
}