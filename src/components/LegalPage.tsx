import type { PageRoute, SiteContent } from '../types/content';
import { Eyebrow } from './BrandSvg';

export function LegalPage({
  route,
  content,
  onBackHome,
}: {
  route: Exclude<PageRoute, 'home'>;
  content: SiteContent['legal'];
  onBackHome: () => void;
}) {
  const isPrivacy = route === 'privacy';
  const title = isPrivacy ? content.privacyTitle : content.termsTitle;
  const sections = isPrivacy ? content.privacySections : content.termsSections;

  return (
    <main
      data-slice-theme="light"
      className="flex-1 bg-cream text-ink pt-32 pb-24 px-6 lg:px-10"
    >
      <div className="max-w-[760px] mx-auto">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 eyebrow text-burgundy/75 hover:text-burgundy mb-8 transition-colors cursor-pointer"
        >
          <span aria-hidden="true">←</span>
          <span>{content.backHome}</span>
        </button>

        <div className="mb-4 text-burgundy/70">
          <Eyebrow>Miette Demo · Template</Eyebrow>
        </div>
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl uppercase text-burgundy leading-none mb-12">
          {title}
        </h1>

        <div className="space-y-8 border-t border-burgundy/15 pt-8">
          {sections.map((sec, i) => (
            <section key={i} className="space-y-2">
              <h2 className="font-display text-xl uppercase tracking-wider text-burgundy">
                {sec.heading}
              </h2>
              <p className="text-ink/80 leading-relaxed">{sec.body}</p>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
