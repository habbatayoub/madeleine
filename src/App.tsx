import { useCallback, useEffect, useState } from 'react';
import { WaveDivider } from './components/BrandSvg';
import { CateringSection } from './components/CateringSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { InstagramSection } from './components/InstagramSection';
import { LegalPage } from './components/LegalPage';
import { MenuOverlay } from './components/MenuOverlay';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import { StorySection } from './components/StorySection';
import { CONTENT } from './data/content';
import type { Locale, PageRoute } from './types/content';

function parseLocation(): { locale: Locale; route: PageRoute } {
  const path = window.location.pathname.toLowerCase();
  let locale: Locale = 'fr';
  let route: PageRoute = 'home';

  if (path.startsWith('/en')) locale = 'en';
  else if (path.startsWith('/ar')) locale = 'ar';

  if (path.endsWith('/privacy')) route = 'privacy';
  else if (path.endsWith('/terms')) route = 'terms';

  return { locale, route };
}

function buildPath(locale: Locale, route: PageRoute): string {
  const prefix = locale === 'fr' ? '' : `/${locale}`;
  if (route === 'home') return prefix || '/';
  return `${prefix}/${route}`;
}

export default function App() {
  const initial = parseLocation();
  const [locale, setLocale] = useState<Locale>(initial.locale);
  const [route, setRoute] = useState<PageRoute>(initial.route);
  const [menuOpen, setMenuOpen] = useState(false);

  const content = CONTENT[locale];

  // Sync HTML lang, dir, and title
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
    document.title = content.meta.title;
  }, [locale, content.meta.title]);

  // Listen to browser back/forward
  useEffect(() => {
    const onPopState = () => {
      const parsed = parseLocation();
      setLocale(parsed.locale);
      setRoute(parsed.route);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Reveal IntersectionObserver
  useEffect(() => {
    if (route !== 'home') return;

    const elements = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
    elements.forEach((el) => el.classList.remove('vis'));

    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('vis'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('vis');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [locale, route]);

  const navigate = useCallback(
    (nextLocale: Locale, nextRoute: PageRoute) => {
      setLocale(nextLocale);
      setRoute(nextRoute);
      const nextUrl = buildPath(nextLocale, nextRoute);
      if (window.location.pathname !== nextUrl) {
        window.history.pushState({}, '', nextUrl);
      }
      if (nextRoute !== route) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    },
    [route],
  );

  const handleChangeLocale = useCallback(
    (nextLocale: Locale) => {
      navigate(nextLocale, route);
    },
    [navigate, route],
  );

  const handleGoHome = useCallback(() => {
    setMenuOpen(false);
    if (route !== 'home') {
      navigate(locale, 'home');
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [locale, navigate, route]);

  const handleNavigateSection = useCallback(
    (href: string) => {
      setMenuOpen(false);
      if (route !== 'home') {
        navigate(locale, 'home');
        setTimeout(() => {
          const target = document.querySelector(href);
          target?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      } else {
        setTimeout(() => {
          const target = document.querySelector(href);
          target?.scrollIntoView({ behavior: 'smooth' });
        }, 180);
      }
    },
    [locale, navigate, route],
  );

  const handleNavigateLegal = useCallback(
    (legalRoute: Exclude<PageRoute, 'home'>) => {
      setMenuOpen(false);
      navigate(locale, legalRoute);
    },
    [locale, navigate],
  );

  return (
    <div className="min-h-svh flex flex-col bg-burgundy">
      <Navbar
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((prev) => !prev)}
        onGoHome={handleGoHome}
        openLabel={content.nav.openMenu}
        closeLabel={content.nav.closeMenu}
        logoAlt={content.nav.logoAlt}
        forceDarkTheme={route !== 'home'}
      />

      <MenuOverlay
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        onNavigateSection={handleNavigateSection}
        locale={locale}
        onChangeLocale={handleChangeLocale}
        content={content.menuOverlay}
      />

      {/* Page tilt wrapper */}
      <div className="flex-1 flex flex-col overflow-x-clip">
        <div
          inert={menuOpen || undefined}
          className={`flex-1 flex flex-col origin-top-right transition-[translate,scale,rotate,opacity] duration-[1100ms] ease-[cubic-bezier(0.83,0,0.17,1)] ${
            menuOpen
              ? 'rotate-[6deg] scale-[0.92] translate-x-8 -translate-y-4 opacity-60'
              : 'rotate-0 scale-100 translate-x-0 translate-y-0 opacity-100'
          }`}
        >
          {route === 'home' ? (
            <main className="flex-1 flex flex-col">
              <HeroSection
                content={content.hero}
                locale={locale}
                onChangeLocale={handleChangeLocale}
              />

              <StorySection content={content.story} />

              <WaveDivider
                topColor="#f6efe6"
                bottomColor="#63001e"
                className="-mb-px"
              />

              <GallerySection content={content.gallery} />

              <WaveDivider
                topColor="#500018"
                bottomColor="#f6efe6"
                flip
                className="-mt-px"
              />

              <MenuSection content={content.menu} isRtl={locale === 'ar'} />

              <CateringSection content={content.catering} />

              <InstagramSection content={content.instagram} />

              <WaveDivider
                topColor="#f6efe6"
                bottomColor="#63001e"
                className="-mb-px"
              />

              <ContactSection content={content.contact} />
            </main>
          ) : (
            <LegalPage
              route={route}
              content={content.legal}
              onBackHome={handleGoHome}
            />
          )}

          <Footer
            content={content.footer}
            onNavigateLegal={handleNavigateLegal}
          />
        </div>
      </div>
    </div>
  );
}
