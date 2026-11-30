import { useEffect, useState } from 'react';
import { ASSETS } from '../data/content';
import type { Locale, SiteContent } from '../types/content';
import { GoldStars, MadeleineOutlineIcon } from './BrandSvg';
import { LanguageSwitch } from './Navbar';

export function HeroSection({
  content,
  locale,
  onChangeLocale,
}: {
  content: SiteContent['hero'];
  locale: Locale;
  onChangeLocale: (next: Locale) => void;
}) {
  const [showReviews, setShowReviews] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setShowReviews((prev) => !prev);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="inicio"
      data-slice-theme="dark"
      className="relative bg-cream"
    >
      {/* Framed background */}
      <div className="absolute overflow-hidden bg-burgundy-dk inset-2 rounded-2xl lg:inset-5 lg:rounded-[28px] transition-[inset,border-radius] duration-700 delay-[.5s] ease-snap">
        <img
          src={ASSETS.heroMobile}
          alt={content.h1Line1}
          referrerPolicy="no-referrer"
          className="sm:hidden w-full h-full object-cover"
        />
        <img
          src={ASSETS.heroDesktop}
          alt={content.h1Line1}
          referrerPolicy="no-referrer"
          className="hidden sm:block w-full h-full object-cover"
        />
        {/* Mobile dark diagonal gradient */}
        <div
          className="sm:hidden absolute inset-0"
          style={{
            background:
              'linear-gradient(135deg, rgba(20,0,8,0.78) 0%, rgba(20,0,8,0.5) 38%, rgba(20,0,8,0.35) 100%)',
          }}
          aria-hidden="true"
        />
        {/* Desktop bottom-left vignette */}
        <div
          className="absolute inset-0 bg-linear-to-tr from-black/80 via-black/20 to-transparent"
          aria-hidden="true"
        />
        <div className="grain" aria-hidden="true" />
      </div>

      {/* Foreground */}
      <div className="relative p-2 lg:p-5 text-cream">
        <div className="relative h-[calc(100svh-1rem)] lg:h-[calc(100svh-2.5rem)] px-6 sm:px-8 lg:px-12 pt-28 pb-10 lg:pt-32 lg:pb-12 flex flex-col">
          {/* Language Switch */}
          <div className="absolute top-5 right-3 sm:top-7 sm:right-7 scale-90 sm:scale-100 z-10">
            <LanguageSwitch locale={locale} onChangeLocale={onChangeLocale} />
          </div>

          {/* Bottom-left hero copy */}
          <div className="mt-auto max-w-3xl">
            {/* Rating row */}
            <div
              className="flex items-center gap-2.5 mb-8 sm:mb-12"
              aria-label={content.ratingAria}
            >
              <MadeleineOutlineIcon className="w-4 h-4 shrink-0 text-cream/90" />
              <GoldStars />
              <div className="grid text-cream/85 text-sm relative top-[0.5px] left-[-1px] font-sans tabular-nums">
                <span
                  className={`col-start-1 row-start-1 whitespace-nowrap transition-opacity duration-500 ${
                    showReviews ? 'opacity-0' : 'opacity-100'
                  }`}
                >
                  {content.ratingScore}
                </span>
                <span
                  className={`col-start-1 row-start-1 whitespace-nowrap transition-opacity duration-500 ${
                    showReviews ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  {content.ratingCount}
                </span>
              </div>
            </div>

            {/* Display headline */}
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl leading-[1.2] uppercase tracking-normal text-cream">
              <span className="block text-stroke">{content.h1Line1}</span>
              <strong className="block display-fill font-bold">{content.h1Line2}</strong>
            </h1>

            {/* Description */}
            <p className="mt-4 mb-10 sm:mb-12 max-w-xl text-cream/80 text-[1rem] lg:text-[1.05rem] leading-relaxed">
              <span className="sm:hidden">{content.paragraphMobile}</span>
              <span className="hidden sm:inline">
                {content.paragraphDesktopPrefix}
                <strong className="text-cream font-normal">{content.paragraphDesktopStrong}</strong>
                {content.paragraphDesktopSuffix}
              </span>
            </p>

            {/* CTA row */}
            <div className="mt-8 flex flex-wrap items-center gap-10">
              <a
                href="#menu"
                className="group inline-flex items-center gap-3 bg-rose text-burgundy-dk px-7 py-3.5 rounded-full font-display text-[0.78rem] tracking-widest uppercase transition-all duration-150 hover:-translate-y-0.5 hover:gap-4 hover:bg-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream focus-visible:ring-offset-2 focus-visible:ring-offset-burgundy-dk whitespace-nowrap shrink-0"
              >
                <span>{content.ctaPrimary}</span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-150 group-hover:translate-x-1"
                >
                  →
                </span>
              </a>

              <a
                href="#story"
                className="hidden sm:inline-block eyebrow text-cream/70 hover:text-cream border-b border-cream/20 hover:border-cream/55 pb-0.5 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream whitespace-nowrap shrink-0"
              >
                {content.ctaSecondary}
              </a>
            </div>
          </div>

          {/* Scroll badge */}
          <a
            href="#story"
            aria-label={content.scrollBadgeAria}
            className="absolute bottom-7 right-7 lg:bottom-10 lg:right-10 w-[110px] h-[110px] lg:w-[140px] lg:h-[140px] hidden sm:block group transition-transform duration-700 ease-out hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream rounded-full"
          >
            <svg viewBox="0 0 200 200" className="w-full h-full spin-slow overflow-visible">
              <defs>
                <path
                  id="scroll-badge-circle"
                  d="M 100,100 m -72,0 a 72,72 0 1,1 144,0 a 72,72 0 1,1 -144,0"
                />
              </defs>
              <text
                className="fill-cream/80 group-hover:fill-white transition-colors duration-700"
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 500,
                  fontSize: locale === 'ar' ? '12px' : '10.5px',
                  letterSpacing: locale === 'ar' ? '0px' : '3.6px',
                  direction: locale === 'ar' ? 'rtl' : 'ltr',
                }}
              >
                <textPath href="#scroll-badge-circle" textLength="452.39">
                  {content.scrollBadgeText.repeat(3)}
                </textPath>
              </text>
            </svg>
            <span
              className="absolute inset-0 grid place-items-center text-cream/90 group-hover:text-white transition-transform duration-700 group-hover:scale-110"
              aria-hidden="true"
            >
              <span className="float-soft block">
                <MadeleineOutlineIcon className="w-[34px] h-[34px]" />
              </span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
