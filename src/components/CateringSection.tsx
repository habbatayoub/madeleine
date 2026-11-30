import React, { useEffect, useRef, useState } from 'react';
import { ASSETS } from '../data/content';
import type { SiteContent } from '../types/content';
import { Eyebrow } from './BrandSvg';

export function CateringSection({ content }: { content: SiteContent['catering'] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    guests: '25',
    date: '',
    notes: '',
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;

    let rafId = 0;
    const updateParallax = () => {
      rafId = 0;
      const section = sectionRef.current;
      const bg = bgRef.current;
      if (!section || !bg) return;

      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      if (rect.bottom < 0 || rect.top > vh) return;

      // Progress from -1 (below viewport) to +1 (above viewport)
      const center = rect.top + rect.height / 2;
      const normalized = (vh / 2 - center) / (vh / 2 + rect.height / 2);
      const shift = Math.max(-8, Math.min(8, normalized * 8));
      bg.style.transform = `translate3d(0, ${shift.toFixed(3)}%, 0)`;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <section
        id="catering"
        ref={sectionRef}
        data-slice-theme="dark"
        className="relative bg-cream text-ink overflow-hidden py-24 lg:py-32"
      >
        {/* Parallax background */}
        <div
          ref={bgRef}
          className="absolute inset-x-0 -top-[8%] h-[116%] will-change-transform"
          style={{ transform: 'translate3d(0, 0%, 0)' }}
          aria-hidden="true"
        >
          <img
            src={ASSETS.cateringBg}
            alt=""
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className="hidden sm:block w-full h-full object-cover"
          />
          <img
            src={ASSETS.cateringBg}
            alt=""
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className="sm:hidden w-full h-full object-cover object-center"
          />
        </div>

        {/* Center radial blur (sm+) */}
        <div
          className="hidden sm:block absolute inset-0 pointer-events-none"
          style={{
            backdropFilter: 'blur(3px)',
            WebkitBackdropFilter: 'blur(3px)',
            maskImage: 'radial-gradient(circle at center, #000 0 20%, transparent 70%)',
            WebkitMaskImage: 'radial-gradient(circle at center, #000 0 20%, transparent 70%)',
          }}
          aria-hidden="true"
        />

        {/* Radial darkening */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at center, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.15) 20%, transparent 70%)',
          }}
          aria-hidden="true"
        />

        {/* Flat darkening */}
        <div className="absolute inset-0 bg-black/60 sm:bg-black/40 pointer-events-none" aria-hidden="true" />

        {/* Foreground content */}
        <div className="relative z-10 max-w-[850px] mx-auto px-6 lg:px-10 text-center">
          <div className="reveal">
            <div className="mb-6 text-cream/80">
              <Eyebrow>{content.eyebrow}</Eyebrow>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-8xl leading-tight sm:leading-[1.1] uppercase tracking-normal text-cream">
              <span className="block text-stroke">{content.h2Line1}</span>
              <strong className="block display-fill font-bold">{content.h2Line2}</strong>
            </h2>

            <p className="mt-9 mx-auto text-white max-w-[52ch] text-base lg:text-lg leading-relaxed">
              {content.paragraphPrefix}
              <strong className="font-bold text-white">{content.paragraphStrong}</strong>
              {content.paragraphSuffix}
            </p>

            <div className="mt-10 flex justify-center">
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setModalOpen(true);
                }}
                className="group inline-flex items-center gap-3 bg-rose text-burgundy-dk px-7 py-3.5 rounded-full font-display text-[0.78rem] tracking-widest uppercase transition-all duration-150 hover:-translate-y-0.5 hover:gap-4 hover:bg-burgundy hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>{content.cta}</span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-150 group-hover:translate-x-1"
                >
                  →
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Catering Inquiry Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-70 flex items-center justify-center p-4 bg-burgundy-dk/75 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="catering-modal-title"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="relative w-full max-w-lg rounded-[24px] bg-cream text-ink p-7 sm:p-9 shadow-[0_30px_60px_-20px_rgba(20,0,8,0.65)] border border-burgundy/15"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              aria-label={content.closeLabel}
              className="absolute top-5 right-5 w-9 h-9 rounded-full grid place-items-center text-burgundy/70 hover:text-burgundy hover:bg-burgundy/10 transition-colors cursor-pointer"
            >
              ✕
            </button>

            {submitted ? (
              <div className="py-6 text-center space-y-4">
                <p className="eyebrow text-burgundy/65">{content.eyebrow}</p>
                <h3
                  id="catering-modal-title"
                  className="font-display text-3xl uppercase text-burgundy"
                >
                  {content.successTitle}
                </h3>
                <p className="text-ink/75 max-w-sm mx-auto leading-relaxed">{content.successBody}</p>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="mt-4 inline-flex items-center gap-2 bg-burgundy text-cream px-6 py-3 rounded-full font-display text-xs tracking-widest uppercase hover:bg-burgundy-dk transition-colors cursor-pointer"
                >
                  {content.closeLabel}
                </button>
              </div>
            ) : (
              <div>
                <p className="eyebrow text-burgundy/65 mb-2">{content.eyebrow}</p>
                <h3
                  id="catering-modal-title"
                  className="font-display text-3xl uppercase text-burgundy leading-none mb-2"
                >
                  {content.modalTitle}
                </h3>
                <p className="text-sm text-ink/70 mb-6 leading-relaxed">{content.modalSubtitle}</p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block eyebrow text-burgundy/75 mb-1.5" htmlFor="cat-name">
                      {content.nameLabel}
                    </label>
                    <input
                      id="cat-name"
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="w-full rounded-xl border border-burgundy/20 bg-white/80 px-4 py-2.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-burgundy"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block eyebrow text-burgundy/75 mb-1.5" htmlFor="cat-email">
                        {content.emailLabel}
                      </label>
                      <input
                        id="cat-email"
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        className="w-full rounded-xl border border-burgundy/20 bg-white/80 px-4 py-2.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-burgundy"
                      />
                    </div>
                    <div>
                      <label className="block eyebrow text-burgundy/75 mb-1.5" htmlFor="cat-guests">
                        {content.guestsLabel}
                      </label>
                      <input
                        id="cat-guests"
                        type="number"
                        min={6}
                        value={formState.guests}
                        onChange={(e) => setFormState({ ...formState, guests: e.target.value })}
                        className="w-full rounded-xl border border-burgundy/20 bg-white/80 px-4 py-2.5 text-sm text-ink tabular-nums focus:outline-none focus:ring-2 focus:ring-burgundy"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block eyebrow text-burgundy/75 mb-1.5" htmlFor="cat-date">
                      {content.dateLabel}
                    </label>
                    <input
                      id="cat-date"
                      type="date"
                      value={formState.date}
                      onChange={(e) => setFormState({ ...formState, date: e.target.value })}
                      className="w-full rounded-xl border border-burgundy/20 bg-white/80 px-4 py-2.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-burgundy"
                    />
                  </div>
                  <div>
                    <label className="block eyebrow text-burgundy/75 mb-1.5" htmlFor="cat-notes">
                      {content.notesLabel}
                    </label>
                    <textarea
                      id="cat-notes"
                      rows={3}
                      value={formState.notes}
                      onChange={(e) => setFormState({ ...formState, notes: e.target.value })}
                      className="w-full rounded-xl border border-burgundy/20 bg-white/80 px-4 py-2.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-burgundy"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-3 bg-rose text-burgundy-dk px-7 py-3.5 rounded-full font-display text-[0.78rem] tracking-widest uppercase transition-all duration-150 hover:bg-burgundy hover:text-cream cursor-pointer"
                  >
                    <span>{content.submitLabel}</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
