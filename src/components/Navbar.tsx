import { useEffect, useState } from 'react';
import type { Locale } from '../types/content';
import { MietteWordmark } from './BrandSvg';

export function LanguageSwitch({
  locale,
  onChangeLocale,
  className = '',
}: {
  locale: Locale;
  onChangeLocale: (next: Locale) => void;
  className?: string;
}) {
  const options: { code: Locale; label: string; href: string }[] = [
    { code: 'fr', label: 'FR', href: '/' },
    { code: 'en', label: 'EN', href: '/en' },
    { code: 'ar', label: 'AR', href: '/ar' },
  ];

  return (
    <div
      dir="ltr"
      className={`inline-flex rounded-full border border-cream/30 bg-cream/5 backdrop-blur-sm p-1 ${className}`}
      role="navigation"
      aria-label="Language"
    >
      {options.map((opt) => {
        const active = locale === opt.code;
        return (
          <a
            key={opt.code}
            href={opt.href}
            onClick={(e) => {
              e.preventDefault();
              onChangeLocale(opt.code);
            }}
            aria-current={active ? 'page' : undefined}
            className={`px-3.5 py-1.5 rounded-full eyebrow transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream ${
              active
                ? 'bg-cream text-burgundy-dk'
                : 'text-cream/70 hover:text-cream'
            }`}
          >
            {opt.label}
          </a>
        );
      })}
    </div>
  );
}

export function Navbar({
  menuOpen,
  onToggleMenu,
  onGoHome,
  openLabel,
  closeLabel,
  logoAlt,
  forceDarkTheme = false,
}: {
  menuOpen: boolean;
  onToggleMenu: () => void;
  onGoHome: () => void;
  openLabel: string;
  closeLabel: string;
  logoAlt: string;
  forceDarkTheme?: boolean;
}) {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    if (forceDarkTheme) {
      setTheme('light');
      return;
    }

    const detectTheme = () => {
      const slices = document.querySelectorAll<HTMLElement>('[data-slice-theme]');
      // Vertical center of the fixed top-left bar (~56px)
      const probeY = window.innerWidth >= 1024 ? 62 : 44;
      let detected: 'dark' | 'light' = 'dark';
      slices.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          const t = el.getAttribute('data-slice-theme');
          if (t === 'light' || t === 'dark') {
            detected = t;
          }
        }
      });
      setTheme(detected);
    };

    detectTheme();
    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        detectTheme();
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [forceDarkTheme]);

  const isLightBehind = !menuOpen && theme === 'light';

  return (
    <nav
      dir="ltr"
      className={`fixed top-0 w-1/2 z-60 left-2 pt-7 sm:left-7 lg:pt-12 transition-[left,padding-top,color] duration-500 ease-snap ${
        isLightBehind ? 'text-burgundy' : 'text-cream'
      }`}
      style={{ transform: 'translateZ(0)' }}
    >
      <div className="pl-7 lg:px-12 flex items-center gap-6">
        <button
          type="button"
          onClick={onToggleMenu}
          aria-expanded={menuOpen}
          aria-controls="full-menu-overlay"
          aria-label={menuOpen ? closeLabel : openLabel}
          className="w-10 h-10 -ml-2 rounded-full grid place-items-center hover:bg-current/5 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current focus-visible:ring-offset-2 cursor-pointer"
        >
          <span className="relative w-5 h-3.5 block" aria-hidden="true">
            <span
              className={`absolute left-0 w-5 h-[1.5px] bg-current rounded-full transition-all duration-300 ease-snap ${
                menuOpen ? 'top-[6px] rotate-45' : 'top-0 rotate-0'
              }`}
            />
            <span
              className={`absolute left-0 w-5 h-[1.5px] bg-current rounded-full transition-all duration-300 ease-snap ${
                menuOpen ? 'top-[6px] opacity-0 scale-x-50' : 'top-[6px] opacity-100 scale-x-100'
              }`}
            />
            <span
              className={`absolute left-0 w-5 h-[1.5px] bg-current rounded-full transition-all duration-300 ease-snap ${
                menuOpen ? 'top-[6px] -rotate-45' : 'top-[12px] rotate-0'
              }`}
            />
          </span>
        </button>

        <a
          href="#inicio"
          onClick={(e) => {
            e.preventDefault();
            onGoHome();
          }}
          className="inline-flex relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current focus-visible:ring-offset-2 rounded-sm"
          aria-label={logoAlt}
        >
          {/* Cross-fading cream & burgundy wordmarks */}
          <span
            className={`transition-opacity duration-300 text-cream ${
              isLightBehind ? 'opacity-0' : 'opacity-100'
            }`}
          >
            <MietteWordmark className="h-7 sm:h-8 w-auto" ariaLabel={logoAlt} />
          </span>
          <span
            aria-hidden="true"
            className={`absolute inset-0 transition-opacity duration-300 text-burgundy ${
              isLightBehind ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <MietteWordmark className="h-7 sm:h-8 w-auto" ariaLabel={logoAlt} />
          </span>
        </a>
      </div>
    </nav>
  );
}
