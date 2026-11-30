import { useEffect, useRef, useState } from 'react';
import type { SiteContent } from '../types/content';
import { InstagramIcon } from './BrandSvg';

export function InstagramSection({ content }: { content: SiteContent['instagram'] }) {
  const [displayCount, setDisplayCount] = useState(content.initialCount);
  const counterRef = useRef<HTMLSpanElement>(null);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    setDisplayCount(content.initialCount);
    hasAnimatedRef.current = false;
  }, [content.initialCount, content.liveCount]);

  useEffect(() => {
    const el = counterRef.current;
    if (!el) return;

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || hasAnimatedRef.current) return;
        hasAnimatedRef.current = true;
        observer.disconnect();

        if (mq.matches) {
          setDisplayCount(content.liveCount);
          return;
        }

        const totalDuration = 760;
        const stepMs = 42;
        const start = performance.now();

        const tick = () => {
          const elapsed = performance.now() - start;
          if (elapsed >= totalDuration) {
            setDisplayCount(content.liveCount);
            return;
          }
          const rand = 1100 + Math.floor(Math.random() * 850);
          setDisplayCount(rand);
          setTimeout(tick, stepMs);
        };
        tick();
      },
      { threshold: 0.4 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [content.liveCount]);

  const formattedCount = displayCount.toLocaleString('en-US');

  return (
    <section
      id="instagram"
      data-slice-theme="light"
      className="relative bg-cream text-ink overflow-hidden py-24 lg:py-32"
    >
      <div
        className="pattern-madeleine-light absolute inset-0 opacity-8 pointer-events-none"
        style={{
          maskImage: 'linear-gradient(to bottom, transparent 0%, black 35%, black 85%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0%, black 35%, black 85%, transparent 100%)',
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-[1280px] mx-auto px-6 lg:px-10">
        {/* Header grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_.9fr] gap-14 lg:gap-16 items-end mb-12 lg:mb-16">
          <div className="reveal">
            <div className="flex items-center gap-2.5 text-burgundy/75 mb-12">
              <InstagramIcon className="w-4 h-4 shrink-0" />
              <span className="eyebrow">{content.eyebrow}</span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-none uppercase tracking-normal text-burgundy">
              <span className="block text-stroke-burgundy">{content.h2Line1}</span>
              <strong className="block display-fill font-bold my-0.5">{content.h2Line2}</strong>
              <span className="block text-stroke-burgundy">{content.h2Line3}</span>
            </h2>
          </div>

          <div className="reveal d1">
            <p className="text-ink/75 text-base lg:text-lg leading-relaxed mb-7">
              {content.prefixText}{' '}
              <span
                ref={counterRef}
                className="inline-block font-bold tabular-nums text-[1.1em] w-[41px] text-center text-burgundy"
              >
                {formattedCount}
              </span>{' '}
              {content.suffixText}
            </p>

            <a
              href="#instagram"
              className="group inline-flex items-center gap-3 bg-rose text-burgundy-dk px-7 py-3.5 rounded-full font-display text-[0.78rem] tracking-widest uppercase transition-all duration-150 hover:-translate-y-0.5 hover:gap-4 hover:bg-burgundy hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy whitespace-nowrap shrink-0"
            >
              <span>{content.handleCta}</span>
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-150 group-hover:translate-x-1"
              >
                →
              </span>
            </a>
          </div>
        </div>

        {/* 6-tile grid / mobile snap scroll */}
        <div className="reveal d2">
          <div className="flex items-center justify-end gap-2 mb-3 lg:hidden text-burgundy/50 eyebrow">
            <span>{content.swipeHint}</span>
            <span className="inline-block scroll-nudge" aria-hidden="true">
              →
            </span>
          </div>

          <ul className="flex lg:grid lg:grid-cols-6 gap-3 lg:gap-4 overflow-x-auto lg:overflow-visible snap-x snap-mandatory no-scrollbar pb-2 lg:pb-0">
            {content.tiles.map((tile, i) => (
              <li
                key={i}
                className="basis-[60%] sm:basis-[40%] lg:basis-auto shrink-0 snap-start"
              >
                <a
                  href="#instagram"
                  className="card-lift block relative aspect-3/4 rounded-[18px] overflow-hidden bg-cream-dk/50 border border-burgundy/8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy"
                >
                  <img
                    src={tile.src}
                    alt={tile.alt}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
