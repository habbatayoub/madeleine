import type { SiteContent } from '../types/content';
import { Eyebrow } from './BrandSvg';

export function StorySection({ content }: { content: SiteContent['story'] }) {
  return (
    <section
      id="story"
      data-slice-theme="light"
      className="relative overflow-hidden py-24 lg:py-32 bg-cream text-ink"
    >
      {/* Subtle repeating madeleine motif background */}
      <div
        className="pattern-madeleine-light absolute inset-0 opacity-10 pointer-events-none"
        style={{
          maskImage: 'linear-gradient(to bottom, black 65%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 65%, transparent 100%)',
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-[800px] mx-auto px-6 lg:px-10 text-center">
        <div className="reveal">
          <div className="mb-6 text-burgundy/70">
            <Eyebrow>{content.eyebrow}</Eyebrow>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-none uppercase tracking-normal text-burgundy">
            <span className="block text-stroke-burgundy">{content.h2Line1}</span>
            <span className="block display-italic mt-1 text-burgundy">{content.h2Line2Italic}</span>
          </h2>
        </div>

        <div className="reveal d1 max-w-[58ch] mx-auto mt-10 lg:mt-12 text-ink/75 text-[1.02rem] lg:text-[1.08rem] leading-relaxed space-y-5">
          {content.paragraphs.map((p, idx) => {
            const isLast = idx === content.paragraphs.length - 1;
            if (isLast && p.endsWith(content.brandEnding)) {
              const prefix = p.slice(0, p.length - content.brandEnding.length);
              return (
                <p key={idx}>
                  {prefix}
                  <strong className="font-bold text-ink">{content.brandEnding}</strong>
                </p>
              );
            }
            return <p key={idx}>{p}</p>;
          })}
        </div>
      </div>
    </section>
  );
}
