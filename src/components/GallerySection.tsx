import React, { useCallback, useRef, useState } from 'react';
import type { SiteContent } from '../types/content';
import { AnimatedCafeDog } from './BrandSvg';

const FAN_TRANSFORMS = [
  { rotate: 0, x: 0, y: 0, scale: 1 },
  { rotate: -4.2, x: -12, y: 6, scale: 0.97 },
  { rotate: 3.6, x: 11, y: 10, scale: 0.94 },
  { rotate: -6.8, x: -18, y: 14, scale: 0.91 },
];

export function GallerySection({ content }: { content: SiteContent['gallery'] }) {
  // Maintain an ordered deck of card indices [top, second, third, fourth]
  const [deck, setDeck] = useState<number[]>([0, 1, 2, 3]);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [exiting, setExiting] = useState<'left' | 'right' | null>(null);
  const [hasInteracted, setHasInteracted] = useState(false);

  const startRef = useRef<{ x: number; y: number; time: number } | null>(null);
  const stackRef = useRef<HTMLDivElement>(null);

  const activeCardIndex = deck[0];
  const activeCard = content.cards[activeCardIndex];

  // Counter reads "04 / 04" on initial load, then cycles 01/04 -> 02/04 -> 03/04 -> 04/04
  const displayStep = hasInteracted ? activeCardIndex + 1 : 4;
  const formattedStep = String(displayStep).padStart(2, '0');
  const formattedTotal = String(content.cards.length).padStart(2, '0');

  const cycleNext = useCallback(
    (dir: 'left' | 'right' = 'right') => {
      if (exiting) return;
      setExiting(dir);
      setHasInteracted(true);
      setTimeout(() => {
        setDeck((prev) => {
          const [first, ...rest] = prev;
          return [...rest, first];
        });
        setExiting(null);
        setDragOffset({ x: 0, y: 0 });
      }, 240);
    },
    [exiting],
  );

  const cyclePrev = useCallback(() => {
    if (exiting) return;
    setHasInteracted(true);
    setDeck((prev) => {
      const last = prev[prev.length - 1];
      return [last, ...prev.slice(0, prev.length - 1)];
    });
  }, [exiting]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (exiting) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    startRef.current = { x: e.clientX, y: e.clientY, time: performance.now() };
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !startRef.current) return;
    setDragOffset({
      x: e.clientX - startRef.current.x,
      y: (e.clientY - startRef.current.y) * 0.35,
    });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !startRef.current) return;
    const dx = e.clientX - startRef.current.x;
    const dt = performance.now() - startRef.current.time;
    const velocity = Math.abs(dx) / Math.max(dt, 1);
    const cardWidth = stackRef.current ? stackRef.current.clientWidth * 0.78 : 300;

    setIsDragging(false);
    startRef.current = null;

    if (Math.abs(dx) > cardWidth * 0.25 || velocity > 0.55) {
      cycleNext(dx >= 0 ? 'right' : 'left');
    } else {
      setDragOffset({ x: 0, y: 0 });
    }
  };

  return (
    <section
      id="historia"
      data-slice-theme="dark"
      className="relative isolate overflow-hidden pt-16 pb-24 lg:pb-20 bg-linear-to-b from-burgundy to-[#500018] text-cream"
    >
      <div className="grain opacity-50" aria-hidden="true" />
      <div
        className="pattern-madeleine-dark absolute inset-0 opacity-5 pointer-events-none"
        style={{
          maskImage:
            'linear-gradient(to right, transparent 0%, black 22%, black 78%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0%, black 22%, black 78%, transparent 100%)',
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row-reverse lg:items-center lg:justify-center gap-4 sm:gap-10 lg:gap-12">
          {/* Card stack column */}
          <div className="reveal lg:w-[450px] shrink-0">
            <div className="flex items-center justify-center gap-2 mb-0 -mb-6 sm:-mb-3 lg:-mb-2 relative z-10 text-cream/35 eyebrow">
              <span>{content.dragHint}</span>
              <span className="inline-block scroll-nudge" aria-hidden="true">
                →
              </span>
            </div>

            <div
              ref={stackRef}
              className="relative flex items-center justify-center w-full aspect-3/4 mx-auto -left-3 sm:left-0"
            >
              {deck.map((cardIdx, stackPos) => {
                const card = content.cards[cardIdx];
                const isTop = stackPos === 0;
                const fan = FAN_TRANSFORMS[stackPos] || FAN_TRANSFORMS[3];
                const zIndexes = [50, 40, 30, 20];
                const zIndex = zIndexes[stackPos] ?? 20;

                let transform = `translate3d(${fan.x}px, ${fan.y}px, 0) rotate(${fan.rotate}deg) scale(${fan.scale})`;
                let opacity = 1;

                if (isTop) {
                  if (exiting) {
                    const exitX = exiting === 'right' ? 240 : -240;
                    const exitRot = exiting === 'right' ? 14 : -14;
                    transform = `translate3d(${exitX}px, 16px, 0) rotate(${exitRot}deg) scale(0.92)`;
                    opacity = 0;
                  } else if (isDragging || dragOffset.x !== 0) {
                    const tilt = dragOffset.x * 0.05;
                    transform = `translate3d(${dragOffset.x}px, ${dragOffset.y}px, 0) rotate(${tilt}deg)`;
                  }
                }

                return (
                  <div
                    key={card.id}
                    onPointerDown={isTop ? handlePointerDown : undefined}
                    onPointerMove={isTop ? handlePointerMove : undefined}
                    onPointerUp={isTop ? handlePointerUp : undefined}
                    onPointerCancel={isTop ? handlePointerUp : undefined}
                    style={{
                      width: '78%',
                      aspectRatio: '3 / 4',
                      touchAction: 'none',
                      userSelect: 'none',
                      zIndex,
                      transform,
                      opacity,
                      transition:
                        isTop && isDragging
                          ? 'none'
                          : 'transform 450ms cubic-bezier(0.2, 0.7, 0.3, 1), opacity 240ms ease, border-color 400ms ease',
                    }}
                    className={`absolute origin-bottom overflow-hidden rounded-[28px] border-2 bg-burgundy-dk shadow-[0_24px_60px_rgba(20,0,8,0.4)] ${
                      isTop
                        ? 'border-rose-lt/85 cursor-grab active:cursor-grabbing'
                        : 'border-rose-lt/40 pointer-events-none'
                    }`}
                  >
                    <div
                      className="absolute inset-0 rounded-[26px] overflow-hidden"
                      style={{
                        filter: isTop ? 'blur(0px)' : 'blur(1px)',
                        transition: 'filter 0.5s ease',
                      }}
                    >
                      <img
                        src={card.src}
                        alt={card.alt}
                        draggable={false}
                        referrerPolicy="no-referrer"
                        className={`w-full h-full object-cover select-none ${
                          isTop && card.type === 'video-sim'
                            ? 'scale-105 transition-transform duration-[4000ms] ease-out'
                            : ''
                        }`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Text & Dog illustration column */}
          <div className="reveal d1 lg:max-w-md">
            <div className="hidden lg:block lg:w-60 lg:h-60 lg:mb-6">
              <AnimatedCafeDog className="w-full h-full" />
            </div>

            <p
              key={`${activeCard.id}-${hasInteracted ? '1' : '0'}`}
              className="gallery-text-in font-body lg:text-xl leading-relaxed max-w-[44ch] min-h-32 text-cream/85"
            >
              <strong className="font-bold text-white">{activeCard.strongPart}</strong>{' '}
              {activeCard.description}
            </p>

            <div className="flex items-center gap-3 mt-4">
              <button
                type="button"
                onClick={cyclePrev}
                aria-label={content.prevLabel}
                className="w-11 h-11 rounded-full grid place-items-center bg-rose border border-rose text-burgundy hover:bg-rose-lt hover:border-rose-lt transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream cursor-pointer"
              >
                <span aria-hidden="true">←</span>
              </button>
              <button
                type="button"
                onClick={() => cycleNext('right')}
                aria-label={content.nextLabel}
                className="w-11 h-11 rounded-full grid place-items-center bg-rose border border-rose text-burgundy hover:bg-rose-lt hover:border-rose-lt transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream cursor-pointer"
              >
                <span aria-hidden="true">→</span>
              </button>
              <span className="font-mono text-xs tracking-wider uppercase text-sm ml-2 text-cream/55 tabular-nums">
                {formattedStep} <span className="opacity-50">/</span> {formattedTotal}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
