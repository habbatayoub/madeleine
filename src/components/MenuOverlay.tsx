import { useEffect, useRef, useState } from 'react';
import type { Locale, SiteContent } from '../types/content';
import { Eyebrow, InstagramIcon, WhatsAppIcon } from './BrandSvg';
import { LanguageSwitch } from './Navbar';

export function MenuOverlay({
  isOpen,
  onClose,
  onNavigateSection,
  locale,
  onChangeLocale,
  content,
}: {
  isOpen: boolean;
  onClose: () => void;
  onNavigateSection: (href: string) => void;
  locale: Locale;
  onChangeLocale: (next: Locale) => void;
  content: SiteContent['menuOverlay'];
}) {
  const [activeId, setActiveId] = useState<'store' | 'catering' | 'visit'>('store');
  const [demoTime, setDemoTime] = useState('');
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'UTC',
          hour: '2-digit',
          minute: '2-digit',
        }).format(now);
        setDemoTime(formatted);
      } catch {
        setDemoTime('');
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const el = panelRef.current;
    if (!el) return;
    if (isOpen) {
      el.removeAttribute('inert');
    } else {
      el.setAttribute('inert', '');
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  return (
    <div
      id="full-menu-overlay"
      ref={panelRef}
      aria-hidden={!isOpen}
      className={`menu-clip fixed inset-0 z-40 bg-linear-to-b from-burgundy/95 to-burgundy-dk/95 backdrop-blur-xs text-cream ${
        isOpen ? 'is-open pointer-events-auto' : 'pointer-events-none'
      }`}
    >
      <div
        className={`relative w-full h-full flex flex-col transition-all origin-bottom-left duration-[1100ms] ease-[cubic-bezier(0.83,0,0.17,1)] ${
          isOpen
            ? 'opacity-100 translate-x-0 translate-y-0 scale-100 rotate-0'
            : 'opacity-25 -translate-x-24 -translate-y-24 scale-[1.5] -rotate-[15deg] pointer-events-none'
        }`}
      >
        {/* Top-right language switcher */}
        <div className="absolute top-7 right-7 lg:top-12 lg:right-12 z-10">
          <LanguageSwitch locale={locale} onChangeLocale={onChangeLocale} />
        </div>

        {/* Main 2-col layout */}
        <div className="flex-1 flex flex-col lg:grid lg:grid-cols-2 gap-0 lg:gap-16 px-8 lg:px-12 pt-[120px] lg:pt-28 pb-8 lg:pb-24 overflow-y-auto items-center">
          {/* Left column: stacked images (lg only) */}
          <div className="hidden lg:flex items-center justify-center w-full h-full">
            <div className="relative w-full h-full max-h-[500px] max-w-[375px] aspect-3/4 rounded-3xl overflow-hidden border border-cream/10 bg-burgundy-dk">
              {content.links.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <div
                    key={item.id}
                    className={`absolute inset-0 transition-all duration-700 ease-snap ${
                      isActive
                        ? 'opacity-100 scale-100 rotate-0'
                        : 'opacity-0 scale-[1.15] rotate-[6deg]'
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.caption}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div
                      className="absolute inset-0 bg-linear-to-t from-burgundy-dk/85 via-transparent to-transparent"
                      aria-hidden="true"
                    />
                    <div className="grain" aria-hidden="true" />
                    <span className="eyebrow absolute bottom-7 left-7 text-cream/90">
                      {item.caption}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right column: navigation links & contact/hours */}
          <div className="w-full max-w-xl flex flex-col justify-center self-stretch lg:self-center">
            <div className="mb-5">
              <Eyebrow className="text-cream/45">{content.eyebrow}</Eyebrow>
            </div>

            <nav className="flex flex-col gap-2 mb-10 lg:mb-12" aria-label={content.eyebrow}>
              {content.links.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onMouseEnter={() => setActiveId(item.id)}
                  onFocus={() => setActiveId(item.id)}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateSection(item.href);
                  }}
                  className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-none uppercase tracking-normal text-cream hover:text-rose-lt focus-visible:text-rose-lt focus-visible:underline underline-offset-8 decoration-2 focus-visible:outline-none transition-colors duration-150 w-fit"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-8 border-t border-cream/10">
              {/* Contacto */}
              <div>
                <p className="eyebrow text-cream/40 mb-3">{content.contactLabel}</p>
                <div className="flex items-center gap-4 sm:hidden mb-3">
                  <a
                    href="#instagram"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateSection('#instagram');
                    }}
                    aria-label="Instagram Demo"
                    className="text-cream/65 hover:text-cream transition-colors"
                  >
                    <InstagramIcon className="w-5 h-5" />
                  </a>
                  <a
                    href="#contacto"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateSection('#contacto');
                    }}
                    aria-label="Chat Demo"
                    className="text-cream/65 hover:text-cream transition-colors"
                  >
                    <WhatsAppIcon className="w-5 h-5" />
                  </a>
                  <a
                    href={`mailto:${content.email}`}
                    className="text-sm text-cream/65 hover:text-cream transition-colors"
                  >
                    {content.email}
                  </a>
                </div>
                <ul className="hidden sm:flex flex-col gap-1.5 text-sm">
                  <li>
                    <a
                      href="#instagram"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigateSection('#instagram');
                      }}
                      className="text-cream/55 lg:hover:text-cream transition-colors duration-150"
                    >
                      Instagram · @miette.demo
                    </a>
                  </li>
                  <li>
                    <a
                      href="#contacto"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigateSection('#contacto');
                      }}
                      className="text-cream/55 lg:hover:text-cream transition-colors duration-150"
                    >
                      Demo Line · {content.phone}
                    </a>
                  </li>
                  <li>
                    <a
                      href={`mailto:${content.email}`}
                      className="text-cream/55 lg:hover:text-cream transition-colors duration-150"
                    >
                      {content.email}
                    </a>
                  </li>
                </ul>
              </div>

              {/* Find us */}
              <div>
                <p className="eyebrow text-cream/40 mb-3">{content.findUsLabel}</p>
                <div className="text-sm flex flex-col gap-1.5">
                  <p className="sm:hidden text-cream/65">{content.address}</p>
                  <p className="text-cream/55 lg:hover:text-cream transition-colors duration-150">
                    {content.phone}
                  </p>
                  <div className="mt-1 text-xs text-cream/55 space-y-0.5 tabular-nums">
                    {content.hoursLines.map((line, i) => (
                      <p key={i}>{line}</p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom strip */}
        <div className="border-t border-cream/10 px-7 lg:px-12 py-5 flex items-center justify-between text-xs text-cream/45">
          <span>{content.copyright}</span>
          <div className="flex items-center gap-4">
            {demoTime && (
              <span className="hidden sm:inline font-mono text-[11px] tracking-wider uppercase text-cream/40">
                {content.timePrefix} · {demoTime} UTC
              </span>
            )}
            <span className="eyebrow text-cream/40">{content.credit}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
