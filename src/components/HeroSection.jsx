import { useEffect, useRef, useState } from 'react';

const HERO_REVEAL_MS = 1200;

const HERO_NEXT_BORDER_MS = 8000;

function formatSlideNumber(index, total) {
  const current = String(index + 1).padStart(2, '0');
  const last = String(total).padStart(2, '0');
  return { current, last };
}

function HeroNextControl({ nextSlide, onAdvance }) {
  const borderStrokeRef = useRef(null);

  useEffect(() => {
    const tick = () => onAdvance();

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      const id = window.setInterval(tick, HERO_NEXT_BORDER_MS);
      return () => clearInterval(id);
    }

    const node = borderStrokeRef.current;
    if (!node) {
      const id = window.setInterval(tick, HERO_NEXT_BORDER_MS);
      return () => clearInterval(id);
    }
    node.addEventListener('animationiteration', tick);
    return () => node.removeEventListener('animationiteration', tick);
  }, [onAdvance]);

  return (
    <button
      type="button"
      onClick={onAdvance}
      className="shrink-0 text-left text-white shadow-[0_12px_40px_rgba(0,0,0,0.25)]"
      aria-label="Next slide"
    >
      <span
        className="relative inline-flex items-center justify-center p-[22px]"
        style={{ '--hero-next-border-ms': `${HERO_NEXT_BORDER_MS}ms` }}
      >
        <span className="relative z-10 block size-[88px] overflow-hidden md:size-[96px]">
          <img src={nextSlide.heroImage} alt={`${nextSlide.clientName} - ${nextSlide.location}`} className="size-full object-cover" decoding="async" />
          <span className="absolute inset-0 flex items-center justify-center bg-black/20 text-sm font-semibold tracking-wide">
            Next
          </span>
        </span>

        <svg
          className="pointer-events-none absolute inset-0 z-20 size-full"
          viewBox="0 0 100 100"
          fill="none"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden
        >
          <rect
            x="0.5"
            y="0.5"
            width="99"
            height="99"
            fill="none"
            stroke="white"
            strokeOpacity="0.55"
            strokeWidth="1"
            vectorEffect="nonScalingStroke"
          />
          <rect
            ref={borderStrokeRef}
            className="hero-next-border-stroke"
            x="0.5"
            y="0.5"
            width="99"
            height="99"
            fill="none"
            stroke="white"
            strokeWidth="8"
            vectorEffect="nonScalingStroke"
            pathLength={100}
            strokeDasharray={100}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </button>
  );
}

function HeroSlideBackground({ slides, activeIndex }) {
  const [settledIndex, setSettledIndex] = useState(activeIndex);
  const isRevealing = activeIndex !== settledIndex;

  useEffect(() => {
    if (activeIndex === settledIndex) return;
    const id = window.setTimeout(() => setSettledIndex(activeIndex), HERO_REVEAL_MS);
    return () => window.clearTimeout(id);
  }, [activeIndex, settledIndex]);

  const baseSlide = slides[settledIndex];
  const topSlide = slides[activeIndex];

  return (
    <div
      className="absolute inset-0 z-0 overflow-hidden"
      style={{ '--hero-reveal-duration': `${HERO_REVEAL_MS}ms` }}
    >
      <img
        src={baseSlide.heroImage}
        alt={`${baseSlide.clientName} - ${baseSlide.location}`}
        className="absolute inset-0 z-0 size-full object-cover"
        decoding="async"
      />

      {isRevealing ? (
        <img
          key={activeIndex}
          src={topSlide.heroImage}
          alt={`${topSlide.clientName} - ${topSlide.location}`}
          className="hero-image-reveal absolute inset-0 z-[1] size-full object-cover"
          decoding="async"
        />
      ) : null}
    </div>
  );
}

export function HeroSection({ slides, activeIndex, total, onAdvance }) {
  const nextSlide = slides[(activeIndex + 1) % total];
  const { current, last } = formatSlideNumber(activeIndex, total);

  return (
    <section
      id="about"
      className="relative isolate flex min-h-[min(100dvh,900px)] lg:h-screen flex-col scroll-mt-28 overflow-hidden"
    >
      <HeroSlideBackground slides={slides} activeIndex={activeIndex} />
      <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-black/25 via-black/15 to-black/35" />

      <div className="relative z-[2] flex min-h-0 flex-1 flex-col px-5 pb-10 pt-24 md:px-10 md:pb-14 md:pt-28 lg:px-14">
        <div className="mx-auto flex w-full max-w-[1280px] flex-1 flex-col justify-between">
          <div className="flex min-h-0 flex-1 flex-col justify-center py-8">
            <div 
              key={activeIndex}
              className="max-w-3xl text-left animate-fade-in"
            >
              <p className="font-['Work_Sans'] text-[14px] md:text-[16px] font-normal leading-[130%] md:leading-[150%] tracking-[0px] text-white/95">
                Welcome To TenTwenty Farms
              </p>
              <h1 className="mt-5 font-['Work_Sans'] text-[46px] md:text-[64px] font-normal leading-[100%] tracking-[0px] text-white capitalize">
                From Our Farms
                <br />
                To Your Hands
              </h1>
            </div>
          </div>

          <div className="flex shrink-0 flex-row flex-wrap items-center gap-[33px] pt-6">
            <HeroNextControl nextSlide={nextSlide} onAdvance={onAdvance} />

            <div className="flex items-center gap-4 text-white">
              <span className="font-[family-name:var(--font-display)] text-3xl font-medium tracking-tight md:text-4xl">
                {current}
              </span>
              <span className="h-px w-14 bg-white/90 md:w-20" />
              <span className="font-[family-name:var(--font-display)] text-3xl font-medium tracking-tight text-white/55 md:text-4xl">
                {last}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
