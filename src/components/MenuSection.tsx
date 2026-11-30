import { useEffect, useRef, useState } from 'react';
import type { SiteContent } from '../types/content';
import { Eyebrow, NutAllergenIcon } from './BrandSvg';

export function MenuSection({
  content,
  isRtl = false,
}: {
  content: SiteContent['menu'];
  isRtl?: boolean;
}) {
  const [activeTab, setActiveTab] = useState(0);
  const [panelHeight, setPanelHeight] = useState<number | undefined>(undefined);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const activeEl = panelRefs.current[activeTab];
    if (!activeEl) return;

    const measure = () => {
      setPanelHeight(activeEl.offsetHeight);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(activeEl);
    window.addEventListener('resize', measure, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [activeTab, content]);

  return (
    <section
      id="menu"
      data-slice-theme="light"
      className="relative bg-cream text-burgundy overflow-hidden py-20 lg:py-32"
    >
      {/* Subtle repeating pattern */}
      <div
        className="pattern-madeleine-light absolute inset-0 opacity-10 pointer-events-none"
        style={{
          maskImage: 'linear-gradient(to bottom, transparent 0%, black 35%)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 35%)',
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-[1200px] mx-auto px-6 lg:px-12">
        {/* Header grid */}
        <div className="reveal grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-8 lg:gap-16 items-start mb-6 lg:mb-12">
          <div>
            <div className="mb-5 text-burgundy/75">
              <Eyebrow>{content.eyebrow}</Eyebrow>
            </div>
            <h2 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-none uppercase tracking-normal text-burgundy">
              <span className="block display-italic text-burgundy mb-1">
                {content.h2Line1Italic}
              </span>
              <span className="block display-fill font-bold">{content.h2Line2}</span>
            </h2>
          </div>

          <p className="border-l-2 border-burgundy pl-5 max-w-[400px] lg:self-end text-base lg:text-lg text-ink/75 leading-relaxed">
            {content.intro}
          </p>
        </div>

        {/* Tab row */}
        <div
          className="reveal d1 flex items-center gap-3 mb-14 lg:mb-16 overflow-x-auto no-scrollbar py-1"
          role="tablist"
          aria-label={content.eyebrow}
        >
          {content.tabs.map((tab, idx) => {
            const isActive = idx === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(idx)}
                className={`px-6 py-2.5 rounded-full border font-display text-[0.78rem] tracking-widest uppercase transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy focus-visible:ring-offset-2 ${
                  isActive
                    ? 'bg-rose text-burgundy-dk border-rose'
                    : 'border-burgundy/30 text-burgundy hover:border-rose hover:bg-rose/20'
                }`}
              >
                <span className="sm:hidden">{tab.mobileLabel}</span>
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Sliding tab panels */}
      <div
        dir="ltr"
        className="relative overflow-hidden transition-[height] duration-650 ease-[cubic-bezier(0.34,1.15,0.64,1)]"
        style={{ height: panelHeight ? `${panelHeight}px` : 'auto' }}
      >
        <div
          className="flex items-start transition-transform duration-650 ease-[cubic-bezier(0.34,1.15,0.64,1)]"
          style={{ transform: `translateX(-${activeTab * 100}%)` }}
        >
          {content.tabs.map((tab, tabIdx) => (
            <div
              key={tab.id}
              dir={isRtl ? 'rtl' : 'ltr'}
              ref={(el) => {
                panelRefs.current[tabIdx] = el;
              }}
              aria-hidden={tabIdx !== activeTab}
              className="w-full shrink-0"
            >
              <div className="max-w-[1200px] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-x-12 lg:gap-x-20 gap-y-12">
                {tab.groups.map((group) => (
                  <div key={group.id} className="lg:col-span-2">
                    <div className="flex items-baseline justify-between border-b border-burgundy/25 pb-2.5 mb-10">
                      <h3 className="font-display text-stroke-burgundy uppercase tracking-wider text-xl lg:text-2xl font-light">
                        {group.title}
                      </h3>
                      <span className="font-mono text-burgundy/45 text-xs tracking-wider uppercase tabular-nums">
                        {group.count}
                      </span>
                    </div>

                    <ul className="grid gap-5 grid-cols-1 lg:grid-cols-2 lg:gap-x-12 xl:gap-x-20">
                      {group.items.map((item) => (
                        <li key={item.id} className="group flex items-start gap-4 mb-2">
                          <div className="shrink-0 w-[100px] h-[100px] sm:w-[140px] sm:h-[140px] relative -top-1 sm:-top-7">
                            <div className="napkin" aria-hidden="true" />
                            <div className="relative w-full h-full flex items-center justify-center p-2">
                              <img
                                src={item.image}
                                alt={item.name}
                                loading="lazy"
                                decoding="async"
                                referrerPolicy="no-referrer"
                                className="relative w-full h-full object-contain mix-blend-multiply transition-transform duration-500 ease-snap group-hover:scale-105"
                                style={{
                                  filter: `${item.imageFilter ? `${item.imageFilter} ` : ''}drop-shadow(0 6px 14px rgba(99,0,30,0.18))`,
                                }}
                              />
                            </div>
                          </div>

                          <div className="flex-1 min-w-0 pt-1">
                            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                              <h4 className="font-display uppercase tracking-wider text-base lg:text-lg leading-none text-burgundy">
                                {item.name}
                              </h4>
                              {item.bestSeller && (
                                <span className="text-burgundy/55 text-xs tracking-widest font-medium uppercase font-sans">
                                  · {content.bestSellerLabel}
                                </span>
                              )}
                            </div>

                            <p className="font-body italic text-ink/55 text-sm leading-normal mt-2.5 pr-2">
                              {item.description}
                            </p>

                            {item.allergen && (
                              <span className="mt-2.5 font-mono inline-flex items-center gap-1 text-burgundy/75 text-[11px] tracking-wider uppercase bg-rose-lt/55 rounded-full px-2.5 py-1">
                                <NutAllergenIcon className="w-3.5 h-3.5 shrink-0" />
                                <span>{item.allergen}</span>
                              </span>
                            )}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
