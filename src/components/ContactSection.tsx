import React, { useRef } from 'react';
import { TransformComponent, TransformWrapper, type ReactZoomPanPinchRef } from 'react-zoom-pan-pinch';
import type { SiteContent } from '../types/content';
import { Eyebrow, InstagramIcon, MetroLogoSvg, MietteWordmark, WhatsAppIcon } from './BrandSvg';

const STREETS = [
  { name: 'Av. del Ejemplo', left: '53%', top: '61%', rotate: -10 },
  { name: 'Rue de la Demo', left: '43%', top: '34%', rotate: 76 },
  { name: 'Boul. Prototype', left: '78%', top: '42%', rotate: 74 },
  { name: 'C/ de las Pruebas', left: '34%', top: '28%', rotate: 76 },
  { name: 'Allée Sandbox', left: '48%', top: '20%', rotate: -10 },
  { name: 'Passage Fictif', left: '33%', top: '72%', rotate: -10 },
];

const METROS = [
  { name: 'Station Alpha', left: '43%', top: '16%' },
  { name: 'Metro Demo', left: '54%', top: '54%' },
  { name: 'Arrêt Test', left: '37%', top: '76%' },
  { name: 'Gare Exemple', left: '75%', top: '57%' },
];

export function ContactSection({ content }: { content: SiteContent['contact'] }) {
  const transformRef = useRef<ReactZoomPanPinchRef>(null);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const api = transformRef.current;
    if (!api) return;
    const state = api.state;
    const step = 36;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      api.setTransform(state.positionX + step, state.positionY, state.scale, 180);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      api.setTransform(state.positionX - step, state.positionY, state.scale, 180);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      api.setTransform(state.positionX, state.positionY + step, state.scale, 180);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      api.setTransform(state.positionX, state.positionY - step, state.scale, 180);
    } else if (e.key === '+' || e.key === '=') {
      e.preventDefault();
      api.zoomIn(0.35);
    } else if (e.key === '-') {
      e.preventDefault();
      api.zoomOut(0.35);
    } else if (e.key === '0') {
      e.preventDefault();
      api.resetTransform();
    }
  };

  return (
    <section
      id="contacto"
      data-slice-theme="dark"
      className="relative bg-linear-to-b from-burgundy to-burgundy-dk text-cream overflow-hidden pt-12 lg:pt-16 pb-16 lg:pb-0"
    >
      <div className="grain" aria-hidden="true" />

      <div className="relative max-w-[1280px] mx-auto px-6 lg:px-10">
        {/* Heading */}
        <div className="reveal text-center max-w-[600px] mx-auto mb-12 lg:mb-16">
          <div className="mb-5 text-rose/70">
            <Eyebrow>{content.eyebrow}</Eyebrow>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-none uppercase tracking-normal text-cream">
            <span className="block text-stroke">{content.h2Line1}</span>
            <span className="block display-italic mt-1 text-cream">{content.h2Line2Italic}</span>
          </h2>
        </div>

        {/* 2-col grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-6 lg:gap-10 items-stretch">
          {/* Interactive Map Card */}
          <div className="reveal relative rounded-[24px] overflow-hidden border border-cream/15 h-full min-h-[420px] lg:min-h-[520px] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.55)] bg-[#e9dfd2]">
            <div
              role="application"
              tabIndex={0}
              aria-label={content.mapAria}
              onKeyDown={handleKeyDown}
              className="relative w-full h-full min-h-[420px] lg:min-h-[520px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky"
              style={{ containerType: 'size', touchAction: 'pan-y' }}
            >
              <TransformWrapper
                ref={transformRef}
                initialScale={1.6}
                minScale={1}
                maxScale={3}
                centerOnInit
                wheel={{ step: 0.12 }}
                panning={{ velocityDisabled: true }}
              >
                <TransformComponent
                  wrapperStyle={{ width: '100%', height: '100%' }}
                  contentStyle={{
                    width: '100cqmax',
                    height: '100cqmax',
                    position: 'relative',
                  }}
                >
                  {/* Fictional vector street map for Sandbox District */}
                  <div dir="ltr" className="relative w-full h-full bg-[#e6dccf]">
                    <svg
                      viewBox="0 0 1000 1000"
                      className="w-full h-full opacity-50 select-none"
                      aria-hidden="true"
                    >
                      {/* City blocks */}
                      <rect x="0" y="0" width="1000" height="1000" fill="#e5dacb" />
                      {/* Parks & plazas */}
                      <circle cx="480" cy="700" r="34" fill="#d3d8c6" />
                      <rect x="650" y="210" width="85" height="90" rx="8" fill="#d3d8c6" />
                      <rect x="195" y="450" width="60" height="75" rx="6" fill="#d3d8c6" />

                      {/* Secondary street grid */}
                      <g stroke="#cfc2b1" strokeWidth="5" fill="none">
                        <path d="M80 180 L880 100" />
                        <path d="M90 310 L900 225" />
                        <path d="M100 440 L920 355" />
                        <path d="M110 560 L930 475" />
                        <path d="M120 820 L950 735" />
                        <path d="M220 60 L290 950" />
                        <path d="M315 50 L385 950" />
                        <path d="M565 40 L635 940" />
                        <path d="M685 35 L745 940" />
                      </g>

                      {/* Major fictional avenues */}
                      <g stroke="#ffffff" strokeWidth="14" strokeLinecap="round" fill="none">
                        <path d="M60 245 L940 160" />
                        <path d="M60 660 L960 565" />
                        <path d="M80 770 L940 675" />
                        <path d="M350 30 L420 970" />
                        <path d="M445 30 L515 970" strokeWidth="17" />
                        <path d="M775 20 L860 980" strokeWidth="26" />
                      </g>

                      {/* Roundabouts */}
                      <circle cx="493" cy="613" r="18" fill="#e5dacb" stroke="#ffffff" strokeWidth="10" />
                      <circle cx="822" cy="579" r="24" fill="#d3d8c6" stroke="#ffffff" strokeWidth="12" />
                      <circle cx="477" cy="204" r="16" fill="#e5dacb" stroke="#ffffff" strokeWidth="10" />
                    </svg>

                    {/* District watermark */}
                    <span
                      className="font-display text-sm tracking-[0.3em] text-ink/40 absolute left-[52%] top-[38%] -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none"
                      aria-hidden="true"
                    >
                      SANDBOX
                    </span>

                    {/* Street labels */}
                    {STREETS.map((st) => (
                      <span
                        key={st.name}
                        className="absolute -translate-x-1/2 -translate-y-1/2 px-1.5 py-0.5 text-[9px] font-sans font-medium bg-ink/75 text-cream/85 rounded border border-ink/10 whitespace-nowrap pointer-events-none select-none"
                        style={{
                          left: st.left,
                          top: st.top,
                          transform: `translate(-50%, -50%) rotate(${st.rotate}deg)`,
                        }}
                      >
                        {st.name}
                      </span>
                    ))}

                    {/* Metro stations */}
                    {METROS.map((m) => (
                      <div
                        key={m.name}
                        className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-0.5 pointer-events-none select-none"
                        style={{ left: m.left, top: m.top }}
                      >
                        <MetroLogoSvg className="w-[34px] h-[20px] drop-shadow-sm" />
                        <span className="px-1.5 py-0.5 rounded bg-ink/80 text-cream text-[10px] font-sans font-medium whitespace-nowrap">
                          {m.name}
                        </span>
                      </div>
                    ))}

                    {/* Shop Marker */}
                    <div
                      className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-none select-none"
                      style={{ left: '48%', top: '50.3%' }}
                    >
                      <div className="mb-1.5 w-[120px] px-3 py-1.5 rounded-xl bg-burgundy text-cream shadow-[0_10px_24px_-8px_rgba(61,0,18,0.75)] border border-cream/20 flex items-center justify-center">
                        <MietteWordmark className="h-6 w-auto text-cream" ariaLabel="Miette Demo" />
                      </div>
                      <div className="relative w-3.5 h-3.5 flex items-center justify-center">
                        <span
                          className="map-pulse absolute inset-[-10px] rounded-full bg-rose/70"
                          aria-hidden="true"
                        />
                        <span className="relative w-3.5 h-3.5 rounded-full bg-burgundy ring-2 ring-cream shadow-md" />
                      </div>
                    </div>
                  </div>
                </TransformComponent>
              </TransformWrapper>

              {/* Top-right zoom controls */}
              <div className="absolute top-4 right-4 z-20 flex flex-col gap-1.5">
                <button
                  type="button"
                  onClick={() => transformRef.current?.zoomIn(0.35)}
                  aria-label={content.zoomIn}
                  className="w-9 h-9 rounded-xl bg-burgundy-dk/85 backdrop-blur-md border border-cream/15 text-cream hover:bg-burgundy transition-colors shadow-[0_10px_24px_-12px_rgba(0,0,0,0.6)] grid place-items-center text-base font-sans cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky"
                >
                  +
                </button>
                <button
                  type="button"
                  onClick={() => transformRef.current?.zoomOut(0.35)}
                  aria-label={content.zoomOut}
                  className="w-9 h-9 rounded-xl bg-burgundy-dk/85 backdrop-blur-md border border-cream/15 text-cream hover:bg-burgundy transition-colors shadow-[0_10px_24px_-12px_rgba(0,0,0,0.6)] grid place-items-center text-base font-sans cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky"
                >
                  −
                </button>
                <button
                  type="button"
                  onClick={() => transformRef.current?.resetTransform()}
                  aria-label={content.resetView}
                  className="w-9 h-9 rounded-xl bg-burgundy-dk/85 backdrop-blur-md border border-cream/15 text-cream hover:bg-burgundy transition-colors shadow-[0_10px_24px_-12px_rgba(0,0,0,0.6)] grid place-items-center text-sm font-sans cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky"
                >
                  ⌖
                </button>
              </div>

              {/* Bottom-left address pill (lg+) */}
              <div className="hidden lg:block absolute bottom-4 left-4 z-20 bg-burgundy-dk/85 backdrop-blur-md rounded-2xl px-5 py-4 border border-cream/15 shadow-[0_18px_30px_-18px_rgba(0,0,0,0.6)]">
                <p className="font-display text-[0.95rem] uppercase tracking-wider text-cream leading-snug">
                  {content.addressPill}
                </p>
                <button
                  type="button"
                  onClick={() => transformRef.current?.resetTransform()}
                  className="mt-1 inline-flex items-center gap-1.5 eyebrow text-rose-lt hover:text-cream transition-colors duration-150 cursor-pointer"
                >
                  <span>{content.openInMaps}</span>
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right contact details card */}
          <div className="reveal d1 relative bg-burgundy-dk rounded-[24px] p-7 lg:p-9 border border-cream/10 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.55)] overflow-hidden flex flex-col justify-between gap-6">
            <div className="grain" aria-hidden="true" />

            <div className="relative space-y-6">
              {/* Mobile-only address */}
              <div className="lg:hidden">
                <p className="eyebrow text-rose/65 mb-1.5">{content.addressLabel}</p>
                <p className="text-[1em] sm:text-xl text-cream">{content.addressValue}</p>
              </div>

              {/* Hours */}
              <div>
                <p className="eyebrow text-rose/65 mb-2">{content.hoursLabel}</p>
                <div className="text-[1em] sm:text-lg text-cream/90 space-y-1 tabular-nums">
                  {content.hoursLines.map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>
              </div>

              {/* Phone */}
              <div>
                <p className="eyebrow text-rose/65 mb-1.5">{content.phoneLabel}</p>
                <a
                  href={`tel:${content.phoneValue.replace(/\s+/g, '')}`}
                  className="text-[1em] sm:text-xl text-cream hover:text-rose-lt transition-colors tabular-nums"
                >
                  {content.phoneValue}
                </a>
              </div>

              {/* Email */}
              <div>
                <p className="eyebrow text-rose/65 mb-1.5">{content.emailLabel}</p>
                <a
                  href={`mailto:${content.emailValue}`}
                  className="text-[1em] sm:text-xl text-cream hover:text-rose-lt transition-colors"
                >
                  {content.emailValue}
                </a>
              </div>

              {/* Orders */}
              <div>
                <p className="eyebrow text-rose/65 mb-1.5">{content.ordersLabel}</p>
                <a
                  href={`mailto:${content.ordersValue}`}
                  className="text-[1em] sm:text-xl text-cream hover:text-rose-lt transition-colors"
                >
                  {content.ordersValue}
                </a>
              </div>
            </div>

            {/* Socials */}
            <div className="relative pt-4 border-t border-cream/10">
              <p className="eyebrow text-rose/65 mb-3">{content.followLabel}</p>
              <div className="flex items-center gap-5">
                <a
                  href="#instagram"
                  aria-label="Instagram Demo"
                  className="inline-flex items-center gap-2 text-cream hover:text-rose-lt transition-colors duration-150"
                >
                  <InstagramIcon className="w-5 h-5" />
                  <span className="text-sm">@miette.demo</span>
                </a>
                <a
                  href="#contacto"
                  aria-label="Demo Messaging"
                  className="inline-flex items-center gap-2 text-cream hover:text-rose-lt transition-colors duration-150"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                  <span className="text-sm">Demo Chat</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
