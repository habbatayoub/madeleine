import React from 'react';

export function MietteWordmark({
  className = 'h-7 sm:h-8 w-auto',
  ariaLabel = 'Miette Demo',
}: {
  className?: string;
  ariaLabel?: string;
}) {
  return (
    <svg
      viewBox="0 0 224 76"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label={ariaLabel}
    >
      {/* Bespoke script wordmark for fictional template brand Miette */}
      <path
        d="M14 55C18 39 24 18 32 14C37 11.5 39 21 36 33C34 41 31 49 32 51C36 42 46 21 55 15C60 12 62 20 58 34C55 43 52 50 55 51C60 52 70 36 77 25C82 17 85 19 82 32C79 44 78 52 84 53C90 54 96 46 102 38"
        stroke="currentColor"
        strokeWidth="4.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* i */}
      <path
        d="M108 35C106 44 104 51 109 53C113 54 119 49 122 43"
        stroke="currentColor"
        strokeWidth="4.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="111.5" cy="21" r="2.9" fill="currentColor" />
      {/* e */}
      <path
        d="M122 44C129 43 137 38 136 32C135 28 127 29 123 37C119 45 122 54 131 54C137 54 143 49 147 43"
        stroke="currentColor"
        strokeWidth="4.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* t */}
      <path
        d="M156 16L149 52C148 56 155 56 162 47M143 32H165"
        stroke="currentColor"
        strokeWidth="4.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* t */}
      <path
        d="M176 16L169 52C168 56 175 56 182 47M163 32H185"
        stroke="currentColor"
        strokeWidth="4.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* e */}
      <path
        d="M185 44C192 43 200 38 199 32C198 28 190 29 186 37C182 45 185 54 194 54C200 54 206 49 210 44"
        stroke="currentColor"
        strokeWidth="4.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MadeleineOutlineIcon({ className = 'w-[34px] h-[34px]' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M18 4.5C23.5 4.5 27.5 9.2 27.5 15.2C27.5 22.8 22.8 30.5 18 32.5C13.2 30.5 8.5 22.8 8.5 15.2C8.5 9.2 12.5 4.5 18 4.5Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18 5V31.5M14.2 6.6L16.4 29.8M21.8 6.6L19.6 29.8M10.8 10.6L14.5 26.8M25.2 10.6L21.5 26.8"
        stroke="currentColor"
        strokeWidth="1.05"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function GoogleGIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  );
}

export function GoldStars() {
  return (
    <span className="flex gap-0.5" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" fill="#FBBC04" className="w-3.5 h-3.5">
          <path d="M10 1.5l2.58 5.23 5.77.84-4.17 4.07.98 5.75L10 14.67l-5.16 2.72.98-5.75L1.65 7.57l5.77-.84L10 1.5z" />
        </svg>
      ))}
    </span>
  );
}

export function NutAllergenIcon({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 4c-3.8 0-6.5 3.4-6.5 7.4 0 4.3 3 7.6 6.5 8.6 3.5-1 6.5-4.3 6.5-8.6C18.5 7.4 15.8 4 12 4z" />
      <path d="M12 4c1.2-1.2 2.7-1.6 4-1.3" />
      <path d="M9.5 11.5c1.5 1 3.5 1 5 0" />
    </svg>
  );
}

export function MetroLogoSvg({ className = 'w-[34px] h-[20px]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 34 20" className={className} aria-hidden="true">
      <polygon points="17,1 33,10 17,19 1,10" fill="#f6efe6" stroke="#0055a4" strokeWidth="1.8" />
      <polygon points="17,3.5 29.5,10 17,16.5 4.5,10" fill="#ffffff" stroke="#e4002b" strokeWidth="1.4" />
      <text
        x="17"
        y="12.5"
        textAnchor="middle"
        fontSize="6.8"
        fontWeight="700"
        fontFamily="Inter, sans-serif"
        fill="#003e7e"
      >
        M
      </text>
    </svg>
  );
}

export function InstagramIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function WhatsAppIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M21 11.5a8.5 8.5 0 0 1-12.5 7.5L3 20.5l1.6-5.2A8.5 8.5 0 1 1 21 11.5z" />
      <path d="M9.2 9.4c.2-.5.4-.5.7-.5h.6c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .5-.1.6l-.5.6c-.1.1-.1.3 0 .5.5.9 1.3 1.7 2.2 2.2.2.1.4.1.5 0l.6-.5c.2-.1.4-.2.6-.1l1.6.7c.3.1.4.3.4.5v.6c0 .3 0 .5-.5.7-.6.3-1.8.4-3.4-.3-1.8-.8-3.4-2.4-4.2-4.2-.7-1.6-.6-2.8-.3-3.4z" />
    </svg>
  );
}

export function Eyebrow({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span className={`eyebrow inline-flex items-center gap-3.5 ${className}`}>
      <span className="h-px w-7 bg-current opacity-50" aria-hidden="true" />
      <span>{children}</span>
      <span className="h-px w-7 bg-current opacity-50" aria-hidden="true" />
    </span>
  );
}

export function WaveDivider({
  topColor,
  bottomColor,
  flip = false,
  className = '',
}: {
  topColor: string;
  bottomColor: string;
  flip?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`wave-divider relative overflow-hidden ${className}`}
      style={{ backgroundColor: topColor }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 140"
        preserveAspectRatio="none"
        className={`w-full block ${flip ? '-scale-x-100' : ''}`}
        style={{ height: 'clamp(36px, 5vw, 80px)' }}
      >
        <path
          d="M0 0 C 240 110, 480 110, 720 60 C 960 10, 1200 10, 1440 80 L 1440 140 L 0 140 Z"
          fill={bottomColor}
        />
      </svg>
    </div>
  );
}

export function AnimatedCafeDog({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Subtle floor shadow */}
      <ellipse cx="118" cy="216" rx="72" ry="7" stroke="#f6efe6" strokeOpacity="0.22" strokeWidth="1.2" />

      {/* Parisian round bistro table */}
      <ellipse cx="76" cy="146" rx="48" ry="12" stroke="#f6efe6" strokeWidth="1.6" fill="#500018" />
      <path d="M40 151C48 164 62 172 78 169C91 167 101 158 106 151" stroke="#f6efe6" strokeWidth="1.4" />
      <line x1="76" y1="168" x2="76" y2="213" stroke="#f6efe6" strokeWidth="2" />
      <path d="M54 215C63 206 89 206 98 215" stroke="#f6efe6" strokeWidth="1.8" strokeLinecap="round" />

      {/* Espresso cup + saucer + steam */}
      <ellipse cx="66" cy="141" rx="14" ry="4" stroke="#ffc5e6" strokeWidth="1.3" />
      <path d="M58 128H74L72 139C71.5 141 60.5 141 60 139L58 128Z" stroke="#f6efe6" strokeWidth="1.4" fill="#63001e" />
      <path d="M74 130.5C78 130.5 78 136.5 73.5 136.5" stroke="#f6efe6" strokeWidth="1.3" />
      <path d="M63 122C61 118 65 115 63 111" stroke="#ffc5e6" strokeOpacity="0.65" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M69 121C71 117 67 114 69 109" stroke="#ffc5e6" strokeOpacity="0.55" strokeWidth="1.2" strokeLinecap="round" />

      {/* Small plate with a madeleine */}
      <ellipse cx="98" cy="145" rx="13" ry="3.5" stroke="#f6efe6" strokeOpacity="0.7" strokeWidth="1.2" />
      <path d="M92 143C95 138 102 138 104 143" stroke="#ffc5e6" strokeWidth="1.4" strokeLinecap="round" />

      {/* Bistro chair */}
      <path d="M168 118C184 118 192 138 188 168" stroke="#f6efe6" strokeOpacity="0.65" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M132 168H188" stroke="#f6efe6" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M138 169L132 214M180 169L186 214" stroke="#f6efe6" strokeWidth="1.6" strokeLinecap="round" />

      {/* Dog body & paws on table */}
      <path
        d="M126 112C122 128 122 152 132 166C144 176 168 172 173 154C176 138 168 118 154 110"
        stroke="#f6efe6"
        strokeWidth="1.7"
        strokeLinecap="round"
        fill="#58001b"
      />
      {/* Striped French marinière shirt lines */}
      <path d="M126 126C138 130 154 129 164 124" stroke="#ffc5e6" strokeOpacity="0.6" strokeWidth="1.2" />
      <path d="M124 137C138 142 157 141 168 135" stroke="#ffc5e6" strokeOpacity="0.6" strokeWidth="1.2" />
      <path d="M125 148C140 153 159 152 171 146" stroke="#ffc5e6" strokeOpacity="0.6" strokeWidth="1.2" />
      {/* Scarf */}
      <path d="M126 109C135 116 149 116 156 109L148 122L134 120Z" stroke="#ffc5e6" strokeWidth="1.4" fill="#63001e" />
      {/* Front paws resting on table */}
      <path d="M125 130C114 134 106 141 112 145C118 148 128 143 134 138" stroke="#f6efe6" strokeWidth="1.6" strokeLinecap="round" fill="#58001b" />

      {/* Animated Head Group (tilts & nods gently) */}
      <g className="dog-head-bob">
        {/* Left & Right French Bulldog Ears */}
        <path
          d="M116 66C110 46 118 36 127 45C130 48 131 55 131 61"
          stroke="#f6efe6"
          strokeWidth="1.7"
          strokeLinecap="round"
          fill="#58001b"
        />
        <path
          d="M150 58C156 40 166 40 164 56C163 62 160 67 157 71"
          stroke="#f6efe6"
          strokeWidth="1.7"
          strokeLinecap="round"
          fill="#58001b"
        />

        {/* Head silhouette */}
        <path
          d="M117 72C112 84 114 100 128 106C139 110 154 106 159 95C163 85 161 70 150 63C139 56 123 60 117 72Z"
          stroke="#f6efe6"
          strokeWidth="1.8"
          fill="#58001b"
        />

        {/* Beret */}
        <path
          d="M119 60C122 44 152 40 163 54C167 59 156 64 140 64C126 64 118 63 119 60Z"
          stroke="#ffc5e6"
          strokeWidth="1.7"
          fill="#3d0012"
        />
        <path d="M141 44L144 38" stroke="#ffc5e6" strokeWidth="1.8" strokeLinecap="round" />

        {/* Expressive eyes & nose */}
        <circle cx="127" cy="80" r="2.4" fill="#f6efe6" />
        <circle cx="144" cy="81" r="2.4" fill="#f6efe6" />
        <path d="M131 89C133 86 138 86 139 89C139 92 135 94 135 94C135 94 131 92 131 89Z" fill="#ffc5e6" />
        <path d="M126 97C130 101 135 99 135 94C135 99 141 101 145 97" stroke="#f6efe6" strokeWidth="1.4" strokeLinecap="round" />
      </g>
    </svg>
  );
}
