import { useEffect, useState } from 'react';
import { DRAG_CLAMP_PX, useDragCycle } from '../hooks/useDragCycle.js';

const SECTION_COPY = {
  title: 'Quality Products',
  body:
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
};

const CARD_W_CLASS = 'w-[200px] md:w-[320px] lg:w-[380px]';
const CARD_SHELL = `${CARD_W_CLASS} relative aspect-[3/4] shrink-0 overflow-visible transition-all`;
const cardInner = 'h-full w-full overflow-hidden bg-neutral-200 leading-none shadow-[0_16px_40px_rgba(0,0,0,0.14)]';

function WheelCard({ slide, slotIndex, dragOffset, isPointerDown }) {
  const [step, setStep] = useState(280);
  const [tiltAngle, setTiltAngle] = useState(20);
  const [tiltYOffset, setTiltYOffset] = useState(110);
  
  useEffect(() => {
    const updateConfig = () => {
      const width = window.innerWidth;
      if (width < 768) {
        // Mobile
        setStep(250);
        setTiltAngle(16);
        setTiltYOffset(40);
      } else if (width < 1024) {
        // Tablet
        setStep(420);
        setTiltAngle(18);
        setTiltYOffset(80);
      } else {
        // Desktop
        setStep(500);
        setTiltAngle(20);
        setTiltYOffset(110);
      }
    };
    updateConfig();
    window.addEventListener('resize', updateConfig);
    return () => window.removeEventListener('resize', updateConfig);
  }, []);
  
  const STEP = step;
  const TILT = tiltAngle;
  const TILT_Y = tiltYOffset;
  
  const dragProgress = dragOffset / DRAG_CLAMP_PX; 
  const pos = slotIndex + dragProgress;
  const absPos = Math.abs(pos);

  const tilt = pos * TILT;
  const ty = absPos > 0 ? TILT_Y * Math.min(1, absPos) + Math.max(0, absPos - 1) * 28 : 0;
  const scale = 1 - Math.min(1, absPos) * 0.08;
  const opacity = absPos > 2 ? Math.max(0, 1 - (absPos - 2) * 1.5) : 
                  absPos > 1.3 ? 0.4 + (1.3 - absPos) * 1.5 : 1;
  const zIndex = absPos < 0.5 ? 30 : (absPos > 2 ? 5 : (absPos > 1.5 ? 8 : 15));

  const isLeavingVisibleArea = Math.abs(slotIndex) >= 2;
  const style = {
    transform: `translateX(calc(${pos * STEP}px - 50%)) translateY(calc(-50% + ${ty}px)) rotate(${tilt}deg) scale(${scale})`,
    opacity: opacity,
    zIndex: zIndex,
    transition: isPointerDown 
      ? 'none' 
      : isLeavingVisibleArea 
        ? 'opacity 200ms ease-out, transform 0ms'  
        : 'transform 700ms cubic-bezier(0.4, 0, 0.2, 1), opacity 500ms ease-out',
    position: 'absolute',
    left: '50%',
    top: '50%',
  };

  const shouldHideCard = !isPointerDown && Math.abs(slotIndex) >= 2;
  if (!slide || shouldHideCard) return null;

  return (
    <div className={CARD_SHELL} style={style}>
      <div className={cardInner}>
        <img src={slide.productImage} alt={slide.productName || 'Product image'} className="block size-full object-cover" draggable={false} />
      </div>
    </div>
  );
}

export function QualityProductsSection({ slides, activeIndex, onActiveIndexChange }) {
  const total = slides.length;
  const drag = useDragCycle(total, onActiveIndexChange, 0);
  
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  const getIdx = (offset) => (activeIndex + offset + total * 10) % total;

  return (
    <section className="scroll-mt-28 bg-white pb-12 pt-8 md:pb-32 md:pt-24" id="services">
      <div className="mx-auto max-w-[340px] md:max-w-[520px] lg:max-w-[720px] px-5 text-center md:px-8 animate-fade-in">
        <h2 className="font-['Work_Sans'] text-[30px] md:text-[48px] lg:text-[56px] font-normal tracking-[-1px] text-center text-neutral-900">
          {SECTION_COPY.title}
        </h2>
        <p className="font-['Work_Sans'] text-[16px] md:text-[24px] font-normal tracking-[0%] text-center text-[#7A7777] mt-6">
          {SECTION_COPY.body}
        </p>
      </div>

      <div className="mt-4 md:mt-20">
        <div 
          className="relative h-[340px] md:h-[550px] w-full overflow-visible"
          onMouseMove={(e) => setCursorPos({ x: e.clientX, y: e.clientY })}
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          {isHovering && (
            <div 
              className="fixed z-50 flex items-center gap-2 bg-white/90 backdrop-blur-sm px-3 py-2 rounded-full shadow-lg border border-neutral-200 pointer-events-none"
              style={{ left: cursorPos.x + 15, top: cursorPos.y - 40, transform: 'translate(-50%, -50%)' }}
            >
              <span className="text-xs font-medium text-neutral-700">Drag to slide</span>
            </div>
          )}

          <div
            className="relative h-full w-full touch-none select-none"
            onPointerDown={drag.onPointerDown}
            onPointerMove={drag.onPointerMove}
            onPointerUp={drag.onPointerUp}
            onPointerCancel={drag.onPointerCancel}
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <WheelCard 
                key={getIdx(-2)}
                slide={slides[getIdx(-2)]} 
                slotIndex={-2} 
                dragOffset={drag.dragOffset} 
                isPointerDown={drag.isPointerDown}
              />
              <WheelCard 
                key={getIdx(-1)}
                slide={slides[getIdx(-1)]} 
                slotIndex={-1} 
                dragOffset={drag.dragOffset} 
                isPointerDown={drag.isPointerDown}
              />
              <WheelCard 
                key={getIdx(0)}
                slide={slides[getIdx(0)]} 
                slotIndex={0} 
                dragOffset={drag.dragOffset} 
                isPointerDown={drag.isPointerDown}
              />
              <WheelCard 
                key={getIdx(1)}
                slide={slides[getIdx(1)]} 
                slotIndex={1} 
                dragOffset={drag.dragOffset} 
                isPointerDown={drag.isPointerDown}
              />
              <WheelCard 
                key={getIdx(2)}
                slide={slides[getIdx(2)]} 
                slotIndex={2} 
                dragOffset={drag.dragOffset} 
                isPointerDown={drag.isPointerDown}
              />
            </div>
          </div>
        </div>

        <figcaption 
          key={activeIndex} 
          className="mx-auto mt-2 md:mt-6 text-center"
        >
          <p className="font-['Work_Sans'] text-[24px] md:text-[36px] font-normal md:font-normal tracking-[-1px] text-center text-neutral-900 leading-[40px] mb-[20px] animate-slide-up-fade">
            {slides[activeIndex].productName}
          </p>
          <p 
            className="font-['Work_Sans'] text-[16px] md:text-[24px] font-medium md:font-normal leading-[22px] md:leading-[100%] tracking-[0%] text-center text-[#7A7777] animate-slide-up-fade"
            style={{ animationDelay: '300ms' }}
          >
            {slides[activeIndex].location}
          </p>
        </figcaption>
      </div>
    </section>
  );
}