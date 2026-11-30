import type { PageRoute, SiteContent } from '../types/content';
import { MietteWordmark } from './BrandSvg';

export function Footer({
  content,
  onNavigateLegal,
}: {
  content: SiteContent['footer'];
  onNavigateLegal: (route: Exclude<PageRoute, 'home'>) => void;
}) {
  return (
    <footer className="relative bg-burgundy-dk text-cream/70 overflow-hidden">
      <div className="grain" aria-hidden="true" />
      <div className="relative max-w-[1440px] mx-auto px-6 lg:px-10 pt-20 pb-8">
        <div className="flex justify-center">
          <MietteWordmark
            className="h-20 lg:h-24 w-auto text-white"
            ariaLabel="Miette Demo"
          />
        </div>

        <div className="mt-14 pt-6 border-t border-cream/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p className="text-cream/55">{content.copyright}</p>
          <div className="flex items-center gap-6">
            <a
              href="/privacy"
              onClick={(e) => {
                e.preventDefault();
                onNavigateLegal('privacy');
              }}
              className="eyebrow text-cream/40 hover:text-cream/80 transition-colors duration-150"
            >
              {content.privacy}
            </a>
            <a
              href="/terms"
              onClick={(e) => {
                e.preventDefault();
                onNavigateLegal('terms');
              }}
              className="eyebrow text-cream/40 hover:text-cream/80 transition-colors duration-150"
            >
              {content.terms}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
