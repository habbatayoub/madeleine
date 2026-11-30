# Recreate: Madie (single-page French-madeleine bakery site, Madrid)

Source tags: [capture] DevTools capture at 1536px, [html] saved page HTML, [css] saved site stylesheet, [screenshot], [notes] user's written timing notes, [confirmed] user answered a question, [estimated] not recoverable from the evidence; the user chose to "eyeball" these, so tune them by eye against the user's screen recording.

## 0. Summary and signature technique
A one-page, trilingual (ES / EN / FR) bakery site: full-bleed photo hero, short story, a burgundy "drag the cards" gallery, a tabbed menu, a parallax catering band, an Instagram strip with a live follower count, and a contact block with an interactive map. It is CSS-animated plus light custom scroll logic, with no animation library, no WebGL and no smooth-scroll library.

The signature technique is the **diagonal "falling" full-screen menu**. A fixed overlay is revealed with an animated `clip-path` (1.1s, `cubic-bezier(0.83,0,0.17,1)`) while its content un-tilts from a rotated, scaled-up state, and at the same moment the whole page behind it tilts away toward the top-right. Get this choreography right first.

## 1. Tech stack, fonts, libraries
- Framework: Next.js (App Router, Turbopack build), React, Tailwind CSS v4 (utility names such as `bg-linear-to-b`, `w-1/2`, `z-60`) [capture][html]. Build the new site the same way.
- CMS: content comes from Prismic slices (`hero_video`, `story`, `gallery`, `menu`, `catering_form`, `instagram`, `contact`). Render the same slice structure as plain React components fed by a local content object; a CMS is optional.
- Map: `react-zoom-pan-pinch` (class names `react-transform-wrapper`, `react-transform-component`) [html]. Pin the latest stable version at build time.
- No GSAP, Lenis, Three.js or Swiper detected [capture]. Native `scroll-behavior: smooth` on `html` [css].
- Routes: `/` (ES), `/en`, `/fr`, plus `/privacy` and `/terms`. `<html lang="es">`.
- Fonts [css]:
  - `cottorway` (body, serif): Regular 400 and Bold 700 OTF, `font-display: swap`, fallback `"cottorway Fallback"` (local Arial, ascent-override 82.58%, descent-override 23.58%, line-gap-override 0%, size-adjust 107.29%), then `CottorwayPro, "EB Garamond", serif`.
  - `dazzle` (display, unicase): Bold 700 OTF, `font-display: swap`, fallback `"dazzle Fallback"` (local Arial, ascent-override 75.41%, descent-override 9.16%, line-gap-override 4.93%, size-adjust 141.88%), then `"Dazzle Unicase Bold", "Times New Roman", serif`.
  - `Inter` 400/500/600 (woff2 subsets, `font-display: swap`) for eyebrows and UI; stack `Inter, "Inter Fallback", "Inter Tight", system-ui, sans-serif`.
  - `JetBrains Mono` for small counts; `Caveat` is declared as `--font-script` but unused on the page.
  - Cottorway and Dazzle are commercial fonts: use the user's licensed files (ASSET_FONT_BODY, ASSET_FONT_DISPLAY). If unavailable, fall back to EB Garamond and a bold unicase display face.
- Tailwind v4 `@theme` extension [css]:
```css
@theme {
  --font-body: var(--font-cottorway), "CottorwayPro", "EB Garamond", serif;
  --font-display: var(--font-dazzle), "Dazzle Unicase Bold", "Times New Roman", serif;
  --font-sans: var(--font-inter), "Inter Tight", system-ui, sans-serif;
  --font-mono: var(--font-mono-stack), "JetBrains Mono", ui-monospace, monospace;
  --color-burgundy: #63001e;  --color-burgundy-dk: #3d0012;  --color-burgundy-lt: #8b1c3c;
  --color-rose: #ff99d3;      --color-rose-lt: #ffc5e6;
  --color-cream: #f6efe6;     --color-cream-dk: #ecdfd0;
  --color-sky: #67cbf2;       --color-ink: #2a0d10;
}
```
- Global: `html { scroll-behavior: smooth; overflow: clip scroll; }`. `body { font-family: var(--font-body); background: var(--color-burgundy); color: var(--color-ink); -webkit-font-smoothing: antialiased; text-rendering: optimizelegibility; }` with classes `min-h-svh flex flex-col bg-cream text-ink font-body`. `::selection { background: burgundy; color: cream; }` [css].

## 2. Assets (placeholders by role)
| ID | Role | Size / ratio | Format | Subject description | Fit | Where used |
|---|---|---|---|---|---|---|
| ASSET_LOGO_CREAM | Wordmark, light version | ~5050x1725 (shown 94x32) | transparent PNG | Script wordmark, cream colored | h-7 sm:h-8 w-auto | top-left bar |
| ASSET_LOGO_BURGUNDY | Wordmark, dark version | same | transparent PNG | Same script wordmark in burgundy | same | top-left bar on light sections [estimated: a second asset] |
| ASSET_LOGO_FOOTER | Footer wordmark | 320x120 | transparent PNG | Script wordmark, rendered white with `filter: brightness(0) invert(1)` | h-20 lg:h-24 w-auto | footer |
| ASSET_HERO_DESKTOP | Hero background | ~2585x1536 (3:2) | JPG | Iced specialty latte and one madeleine on a dark moody table | object-cover | hero (sm and up) |
| ASSET_HERO_MOBILE | Hero background, portrait | ~1125x2054 | JPG | Same scene cropped portrait | object-cover | hero (below sm) |
| ASSET_MENU_STORE / _CATERING / _VISIT | Menu overlay side images | 2000x2667 (3:4) | JPG | Shop window of fresh madeleines; gift boxes and a plate of mixed madeleines; pink shop facade | object-cover | menu overlay |
| ASSET_CARD_1 | Gallery card | 3:4 | JPG | Two colorful iced lattes in front of a neon sign | object-cover | card stack |
| ASSET_CARD_2 | Gallery card | 3:4 | JPG | Ube latte beside a pink flower-decorated madeleine | object-cover | card stack |
| ASSET_CARD_3_VIDEO | Gallery card video | 3:4 | MP4 | Short vertical clip of drinks and madeleines | object-cover, loop, muted, playsInline, preload metadata | card stack |
| ASSET_CARD_4 | Gallery card | 3:4 | JPG | Trays of many-flavored madeleines | object-cover | card stack |
| ASSET_DOG_VIDEO | Illustration with moving head | 240x240 (1:1) | WebM with alpha | Line-art dog in a beret at a café table with a coffee cup; head moves, loops | object-cover | gallery text column (lg and up) |
| ASSET_DOG_POSTER | Poster for the above | 240x240 | PNG | First frame of the dog loop | object-cover | fallback |
| ASSET_PATTERN | Tiled brand pattern | tile ~150px | transparent PNG | Small repeating madeleine/brand motif, low contrast | repeat | story, gallery, menu, Instagram backgrounds |
| ASSET_PAPER | Paper texture | tile | JPG | Subtle paper grain | repeat | decorative layer |
| ASSET_MADELEINE_01..14 | Madeleine product shots | 140x140 shown (source 671x672) | transparent PNG | One madeleine per flavor, 3/4 view, listed in section 6 | object-contain | menu, Madeleines tab |
| ASSET_DRINK_01..10 | Drink product shots | same | transparent PNG | One drink per item | object-contain | menu, Café tab |
| ASSET_PACK_01..7 | Pack and product shots | same | transparent PNG | Madeleine packs, box, dog treats, coffee bag | object-contain | menu, Para llevar tab |
| ASSET_CATERING_BG | Catering background | 2752x1536 | JPG | Soft, bright table of madeleines and flowers; will be darkened and blurred | object-cover | catering section |
| ASSET_IG_1..6 | Instagram tiles | 3:4 (185x247 shown at 1536) | JPG | Six lifestyle photos of drinks and madeleines | object-cover | Instagram grid |
| ASSET_MAP_BG | Map base | square | JPG | Neighbourhood street map, desaturated | object-cover, `opacity-50` | contact map |
| ASSET_MAP_MARKER | Map marker | 1000x475 (shown 120 wide) | transparent PNG | Shop wordmark badge | h-auto | map |
| ASSET_METRO_ICON | Metro logo | 34x20 | SVG | Metro symbol | fixed | map |
| Icons | Hamburger, arrows (→), Google "G", five stars, Instagram, WhatsApp, "nut" allergen glyph | 16–34px | inline SVG | Use Lucide or hand-drawn SVG; the circular text and the small cake icon in the scroll badge are custom SVG (section 5) | | |

Fallbacks: every photo gets a flat `#3d0012` (dark sections) or `#ecdfd0` (light sections) background behind it; product shots fall back to a 140x140 rounded cream square.

## 3. Tokens
- Colors: see section 1. Role map: page and light sections `cream #f6efe6`; text `ink #2a0d10`; dark sections `burgundy #63001e` to `#500018` gradient; deepest `burgundy-dk #3d0012`; accent buttons `rose #ff99d3`, hover/light accent `rose-lt #ffc5e6`; secondary light `cream-dk #ecdfd0`; map focus ring `sky #67cbf2` [css].
- Type roles [capture][css]:
  - Eyebrow: Inter 11px / 16.5px, weight 500, letter-spacing 0.22em (2.42px), uppercase.
  - Display (Dazzle, uppercase, `tracking-normal`): hero H1 `text-4xl md:text-5xl lg:text-6xl`, `leading-[1.2]`; section H2 `text-4xl sm:text-5xl md:text-6xl lg:text-7xl`, `leading-none`; menu H2 `text-5xl sm:text-6xl md:text-7xl lg:text-8xl`; catering H2 up to `lg:text-8xl`, `leading-tight sm:leading-[1.1]`. Menu overlay links 72px / 72px at lg (`text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-none`).
  - Outline effect: `.text-stroke { -webkit-text-stroke: 1.5px currentColor; -webkit-text-fill-color: transparent; }`; `.display-fill` (filled words) `-webkit-text-stroke: 0; -webkit-text-fill-color: currentColor`; `.display-italic` switches to Cottorway italic, filled. `.text-stroke-burgundy` is 1px burgundy outline.
  - Body: Cottorway 16px / 24px; hero paragraph `text-[1rem] lg:text-[1.05rem]`; story paragraphs `text-[1.02rem] lg:text-[1.08rem] leading-relaxed`; mono counts `font-mono` 0.04em, uppercase, `text-xs`.
- Radii: pill `9999px`; cards `28px` (inner `26px`); hero frame `16px` (mobile) / `28px` (lg); menu image `24px` (`rounded-3xl`); Instagram tile `18px`; contact cards `24px`; napkin `8px` [capture].
- Shadows [capture][html]: card `0 24px 60px rgba(20,0,8,0.4)`; contact cards `0 30px 60px -30px rgba(0,0,0,0.55)`; map controls `0 10px 24px -12px rgba(0,0,0,0.6)`; map pill `0 18px 30px -18px rgba(0,0,0,0.6)`; product drop-shadow `drop-shadow(0 6px 14px rgba(99,0,30,0.18))`.
- Blur: nav language pill `backdrop-blur-sm`; menu panel `backdrop-blur-xs`; map controls `backdrop-blur-md`; catering center blur `3px`.
- z-index: card stack 50/40/30/20; menu panel `z-40`; nav `z-60`; language switch `z-10`; map controls `z-20`.
- Easings: `ease-snap = cubic-bezier(0.2,0.7,0.3,1)` (most entrances, hover lifts); `ease-menu = cubic-bezier(0.83,0,0.17,1)` (menu); `ease-tabs = cubic-bezier(0.34,1.15,0.64,1)` (tab slide, slight overshoot); Tailwind default `cubic-bezier(0.4,0,0.2,1)` for 150ms color transitions.
- Durations: 150ms color; 300ms logo opacity; 500ms nav and badge swap and text swap; 650ms tabs; 700ms hero frame, menu images, scroll badge; 900ms reveals and card image zoom; 1100ms menu.
- Grain overlays [css]: `.grain` = full-bleed SVG feTurbulence (baseFrequency .9, 2 octaves, alpha .35), `mix-blend-mode: multiply; opacity: .4`.

## 4. Layout and responsive
Container widths: story `max-w-[800px]`, menu `max-w-[1200px]`, gallery and Instagram and contact `max-w-[1280px]`, footer `max-w-[1440px]`; horizontal padding `px-6 lg:px-10` (menu `lg:px-12`).
Breakpoints (Tailwind v4 defaults, from `mediaQueries`) [capture]: `sm 40rem (640px)`, `md 48rem (768px)`, `lg 64rem (1024px)`, `xl 80rem (1280px)`, `2xl 96rem (1536px)`, plus `(hover: hover)` and `(prefers-reduced-motion: reduce)`.
- Below `sm`: hero uses the portrait image and a 135° dark gradient; the scroll badge, secondary hero link, and the story "Sobre el café" link are hidden; menu tab labels shorten ("Madies"); menu overlay hides the side image and shows address in the contact list; Instagram becomes a horizontal snap-scroll row (`basis-[60%]`, `sm:basis-[40%]`, hint "Desliza").
- `lg` and up: menu overlay is a two-column grid with the image on the left; gallery switches to `flex-row-reverse` (cards on the right, text and dog on the left); menu lists use two columns; Instagram is a 6-column grid; contact is `grid-cols-[1.4fr_1fr]`; map address pill appears.
- `xl`: menu item grid gap grows to `xl:gap-x-20`. No layout changes were observed at `2xl`.
- Do not invent layouts for widths the stylesheet does not cover.

## 5. Components
- **Top-left bar (`nav`)**: `fixed top-0 w-1/2 z-60`, `left-2 pt-7 sm:left-7 lg:pt-12`, `transition-[left,padding-top] duration-500 ease-snap`, `transform: translateZ(0)`. Inside: `pl-7 lg:px-12 flex items-center gap-6`. Hamburger button `w-10 h-10 -ml-2 rounded-full grid place-items-center hover:bg-current/5`, focus ring `ring-2 ring-current ring-offset-2`. Logo link `inline-flex`, image `h-7 sm:h-8 w-auto`, `transition-opacity duration-300`. **Color follows the section behind it**: cream over dark/burgundy sections, burgundy over light/cream sections [confirmed]; implement by reading each section's `data-slice-theme` (`dark`/`light`) and cross-fading the two logo assets (300ms) while the bar's `color` flips (150ms) [estimated: switch when the section boundary crosses the bar's vertical center].
- **Language switch**: `inline-flex rounded-full border border-cream/30 bg-cream/5 backdrop-blur-sm p-1`; items `px-3.5 py-1.5 rounded-full eyebrow`; active `bg-cream text-burgundy-dk`, inactive `text-cream/70 hover:text-cream`. Appears in the hero (`absolute top-5 right-3 sm:top-7 sm:right-7`, `scale-90 sm:scale-100`) and in the menu overlay (`absolute top-7 right-7 lg:top-12 lg:right-12`).
- **Primary pill button**: `inline-flex items-center gap-3 bg-rose text-burgundy-dk px-7 py-3.5 rounded-full font-display text-[0.78rem] tracking-widest uppercase transition-all`; hover `-translate-y-0.5 gap-4`, background `cream` in the hero and `burgundy` with `text-cream` elsewhere; the "→" nudges `group-hover:translate-x-1` (150ms).
- **Eyebrow with dashes**: `eyebrow inline-flex items-center gap-3.5`, flanked by `h-px w-7 bg-current opacity-50` spans.
- **Wave divider**: `.wave-divider { width: 100%; line-height: 0 }`, svg height `clamp(36px, 5vw, 80px)`, `viewBox="0 0 1440 140" preserveAspectRatio="none"`, path `M0 0 C 240 110, 480 110, 720 60 C 960 10, 1200 10, 1440 80 L 1440 140 L 0 140 Z`, filled with a 240x240 pattern of `#63001E` plus a multiply feTurbulence noise rect at opacity 0.4 [html]. Dividers sit between story→gallery (cream above), gallery→menu (`#500018` above, mirror wave in cream) and Instagram→contact (cream above); use `-mb-px` / `-mt-px` to avoid seams.
- **Scroll badge**: described in section 6 (hero).
- **Product item**: see section 6 (menu).
- **Reveal helper**: `.reveal { opacity: 0; transform: translateY(14px); transition: opacity .9s ease-snap, transform .9s ease-snap; animation: reveal-fallback 10ms 1.4s forwards }`, `.reveal.vis { opacity: 1; transform: none; animation: none }`, delay classes `.d1 80ms`, `.d2 160ms`, `.d3 240ms` [css]. An IntersectionObserver adds `.vis` once [estimated: threshold about 0.15, unobserve after first hit].

## 6. Sections, top to bottom
Page wrapper: everything except the nav and the menu sits in `div.flex-1.flex.flex-col.overflow-x-clip > div.flex-1.flex.flex-col.origin-top-right.transition-[translate,scale,rotate,opacity].duration-[1100ms].ease-menu`; this inner div is what tilts when the menu opens (section 8).

**6.1 Hero `#inicio`** (`relative bg-cream`, `data-slice-theme="dark"`). Frame: `absolute overflow-hidden bg-burgundy-dk inset-2 rounded-2xl lg:inset-5 lg:rounded-[28px]` with `transition-[inset,border-radius] duration-700 delay-[.5s] ease-snap`; contents: mobile image (`sm:hidden`), desktop image (`hidden sm:block`), mobile-only gradient `linear-gradient(135deg, rgba(20,0,8,.78) 0%, rgba(20,0,8,.5) 38%, rgba(20,0,8,.35) 100%)`, `bg-linear-to-tr from-black/80 via-transparent to-transparent`, grain. Foreground: `relative p-2 lg:p-5 text-cream`, inner `h-[calc(100svh-1rem)] lg:h-[calc(100svh-2.5rem)] px-6 sm:px-8 lg:px-12 pt-28 pb-10 lg:pt-32 lg:pb-12 flex flex-col`; the cream "frame" the user sees is the 8px (mobile) / 20px (lg) cream gap around the image. There is **no entrance animation** on load [confirmed]; the inset/radius transition exists in the markup but its trigger was not observed [estimated: leave in place, unused].
- Bottom block `mt-auto max-w-3xl`: (1) rating row `flex items-center gap-2.5 mb-12`: Google "G", five gold stars (`flex gap-0.5`), then a `grid text-cream/85 text-sm relative top-[0.5px] left-[-3px]` holding two stacked spans (`col-start-1 row-start-1 whitespace-nowrap transition-opacity duration-500`): "4,9" and "102 reseñas"; they cross-fade in a loop [notes][html]; `aria-label="Valorado con 4,9 sobre 102 reseñas"`; interval [estimated: 3s each]. (2) H1, two lines: line one outlined ("MADELEINES FRANCESAS."), line two filled `<strong class="display-fill">` ("MAÑANAS DE MADRID."). (3) Paragraph, `mt-4 mb-12 max-w-xl text-cream/80`, `<strong>` words in full cream; two versions (short below sm, longer from sm up), about 35 words, announcing a new Chamberí bakery with daily madeleines and coffee. (4) CTA row `mt-8 flex flex-wrap items-center gap-10`: primary pill "Encuentra tu favorita →" (scrolls to `#menu`) and text link "Sobre el café" (eyebrow, `text-cream/70 hover:text-cream border-b border-cream/20 hover:border-cream/55 pb-0.5`, scrolls to `#story`).
- Scroll badge: `<a aria-label="Sigue bajando">` `absolute bottom-7 right-7 lg:bottom-10 lg:right-10 w-[110px] h-[110px] lg:w-[140px] lg:h-[140px] hidden sm:block group transition-transform duration-700 ease-out hover:scale-105`. SVG `viewBox 0 0 200 200` with a circle path (`M 100,100 m -72,0 a 72,72 0 1,1 144,0 a 72,72 0 1,1 -144,0`) and `<textPath>` text "SIGUE · BAJANDO · " repeated 3 times, Inter 500, font-size 10.5, letter-spacing 3.6, `textLength=452.39`, fill `cream/80` turning white on hover (700ms). Center: a 34px line-icon of a cake/madeleine (outline, stroke 1.2) inside `.float-soft`. The ring rotates continuously [notes][confirmed] with `animation: spin-slow 22s linear infinite` [css; the class is absent from the saved markup, so tune speed by eye].

**6.2 Story `#story`** (`relative overflow-hidden py-24 lg:py-32 bg-cream text-ink`, theme light). Background layer: ASSET_PATTERN at `opacity-10`, `mask-image: linear-gradient(to bottom, black 65%, transparent 100%)`. Content `max-w-[800px] mx-auto px-6 lg:px-10 text-center`. Block 1 (`.reveal`): eyebrow with dashes ("Nuestra historia"), H2 outlined burgundy "UNA TRADICIÓN" + italic filled "reinventada". Block 2 (`.reveal.d1`): three paragraphs (`max-w-[58ch] mx-auto mt-10 lg:mt-12 text-ink/75 space-y-5`), about 15, 45 and 10 words; the last ends with the brand name in `<strong>`. Static otherwise [confirmed].

**6.3 Gallery `#historia`** (`relative isolate overflow-hidden pt-16 pb-24 lg:pb-20 bg-linear-to-b from-burgundy to-[#500018] text-cream`, theme dark). Layers: grain `opacity-50`; ASSET_PATTERN `opacity-5`, `background-size: 150px`, masked left→right and top/bottom fades. Container `max-w-[1280px] px-6 lg:px-10`; row `flex flex-col lg:flex-row-reverse lg:items-center lg:justify-center gap-4 sm:gap-10 lg:gap-12`.
- Stack column (`.reveal lg:w-[450px]`): hint row "Arrástrame" (eyebrow `text-cream/35`) with a small right-arrow doing `scroll-nudge` (translateX 0→7px→0, 1.3s ease-in-out infinite), `-mb-6`. Stack box `relative flex items-center justify-center w-full aspect-3/4 mx-auto -left-8 sm:left-0`. Four cards, each `absolute origin-bottom overflow-hidden rounded-[28px] border-2 bg-burgundy-dk shadow-[0_24px_60px_rgba(20,0,8,0.4)] cursor-grab active:cursor-grabbing`, `width: 78%; aspect-ratio: 3/4; touch-action: none; user-select: none`. z-index 50/40/30/20; top card border `rose-lt/85`, others `rose-lt/40`. Inner media wrapper `absolute inset-0 rounded-[26px] overflow-hidden` with `filter: blur(0)` on the top card and `blur(1px)` on the rest, `transition: filter 0.5s`. Order: ASSET_CARD_1, CARD_2, CARD_3_VIDEO (loop, muted), CARD_4. Cards behind are fanned, each tilted a small angle around the bottom-center origin [confirmed: fanned]; angles [estimated: back cards alternate about -4°, +3°, -7° with a few pixels of vertical offset; tune by eye].
- Text column (`.reveal.d1 lg:max-w-md`): ASSET_DOG_VIDEO (`hidden lg:block lg:w-60 lg:h-60 object-cover lg:mb-6`), then the card description (`font-body lg:text-xl leading-relaxed max-w-[44ch] min-h-32 text-cream/85`, `<strong>` in white) re-mounted on each card change with `animation: gallery-text-in 500ms ease-snap` (opacity 0→1, translateY 8px→0), then controls `flex items-center gap-3`: two 44px round arrow buttons (`bg-rose border-rose text-burgundy hover:bg-rose-lt hover:border-rose-lt`, aria-labels "Previous card" / "Next card") and the counter `text-sm ml-2 text-cream/55` reading "04 / 04" on load [screenshot], with the slash at `opacity-50` (behavior on change [estimated: shows the position of the active card]). Initial description: about 20 words, "Porque MADIE no es solo una cafetería…" (role: brand statement); each card has its own short description (about 15–25 words).

**6.4 Menu `#menu`** (`relative bg-cream text-burgundy overflow-hidden py-20 lg:py-32`, theme light). Background pattern `opacity-10` masked `linear-gradient(to bottom, transparent 0%, black 35%)`. Header grid `grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-8 lg:gap-16 items-start mb-6 lg:mb-12`: left = dash eyebrow "Carta" + H2 with "Las" (italic, `block`) over "ESTRELLAS" (filled, `block`); right = paragraph about 20 words, `border-l-2 border-burgundy pl-5 max-w-[400px] lg:self-end text-base lg:text-lg text-ink/75`. Tab row `flex items-center gap-3 mb-14 lg:mb-16`: three pills (section 8). Panels: wrapper `overflow-hidden transition-[height] duration-650 ease-tabs`; track `flex items-start transition-transform duration-650 ease-tabs` moved by `translateX(-N*100%)`; each panel `w-full shrink-0` with `aria-hidden` toggled. Panel body `max-w-[1200px] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-x-12 lg:gap-x-20 gap-y-12`; each group `lg:col-span-2`: header `flex items-baseline justify-between border-b border-burgundy/25 pb-2.5 mb-10` with H3 (Dazzle, `text-stroke-burgundy uppercase tracking-wider text-xl lg:text-2xl font-light`) and a count in mono `text-burgundy/45 text-xs`; list `grid gap-5 grid-cols-1 lg:grid-cols-2 lg:gap-x-12 xl:gap-x-20`.
- Item: `li.group.flex.items-start.gap-4.mb-2`. Image box `shrink-0 w-[100px] h-[100px] sm:w-[140px] sm:h-[140px] relative -top-1 sm:-top-7` holding a `.napkin` (`absolute bottom-0 right-2 w-[80%] h-[80%] bg-white/70 rounded-lg`, brown fractal-noise texture, inset shadows `0 0 0 1px #63001e0f, 0 1px #ffffff80, 0 -10px 14px -10px #63001e12`) and the product image (`relative w-full h-full object-contain` with the drop-shadow). Text: H4 (Dazzle `uppercase tracking-wider text-base lg:text-lg leading-none text-burgundy`), optional `· Best seller` (`text-burgundy/55 text-xs tracking-widest font-medium`), then a description (`font-body italic text-ink/55 text-sm leading-normal mt-2.5 pr-2`, 15–25 words), optional allergen chip (`mono inline-flex gap-1 text-burgundy/75 text-[11px] tracking-wider uppercase bg-rose-lt/55 rounded-full px-2.5 py-1`, nut icon, label "Frutos de cáscara").
- Content [html]: tab **Madeleines**: group "Clásicos" (03): Vainilla, Chocolate, Marmoleada; group "Especiales" (11): White Pistacho (Best seller), Rosa, Matcha (Best seller), Arándanos, Limón, Coco Con Carbón Activo (nut chip), Chai, Fresa, Naranja, Mango, Spirulina Azul. Tab **Café**: "Café de especialidad" (04): Latte, Capuchino, Expresso, Americano; "Bebidas premium" (06): Coco Matcha, Chai Latte, Ube Matcha Latte, Matcha, Thai Tea Latte, Ube Latte. Tab **Para llevar**: "Madie Packs" (06): two single-flavor packs, two mixed packs, a gift box, a dog-treat pack; "Café & té en bolsa" (01): one bagged coffee. No prices appear [html].

**6.5 Catering `#catering`** (`relative bg-cream text-ink overflow-hidden py-24 lg:py-32`, theme dark in practice). Layers bottom→top: parallax wrapper `absolute inset-x-0 -top-[8%] h-[116%] will-change-transform` (`translate3d(0,0%,0)` at rest) with ASSET_CATERING_BG (`hidden sm:block` desktop and `sm:hidden` mobile copies); center blur layer (`backdrop-filter: blur(3px)`, `mask: radial-gradient(circle at center, #000 0 20%, transparent 70%)`, `hidden sm:block`); radial darkening `radial-gradient(circle at center, rgba(0,0,0,.45) 0%, rgba(0,0,0,.15) 20%, transparent 70%)`; flat overlay `bg-black/60 sm:bg-black/40`. Content `relative z-10 max-w-[850px] mx-auto px-6 lg:px-10 text-center` inside `.reveal`: eyebrow "Catering" (dashes, `text-cream/80`), H2 two lines ("DÍAS GRANDES," outlined, "MÁS DULCES CON MADIE" filled), paragraph about 30 words (`mt-9 text-white max-w-[52ch]`, key phrase in `<strong>`), pill button "Pedir ahora →" (burgundy hover). The background moves slower than the scroll (parallax) [html]; shift range [estimated: about ±8% of section height].

**6.6 Instagram `#instagram`** (`py-24 lg:py-32`, theme light). Header grid `lg:grid-cols-[1.5fr_.9fr] gap-14 lg:gap-16 items-end mb-12 lg:mb-16`: left (`.reveal`) = icon + eyebrow "Madie en Instagram" (`mb-12`), H2 "MIRA QUÉ SE" outlined + "ESTÁ HORNEANDO" filled + "ANTES QUE NADIE." outlined; right (`.reveal.d1`) = sentence "Únete a las **1,432** personas que nunca se pierden una hornada…" (`text-ink/75`, number in `inline-block font-bold tabular-nums text-[1.1em] w-[41px] text-center`, role: live follower count) and a pill button "@handle en IG →". Grid (`.reveal.d2`): `ul flex lg:grid lg:grid-cols-6 gap-3 lg:gap-4`, tiles `.card-lift relative aspect-3/4 rounded-[18px] overflow-hidden bg-cream-dk/50 border border-burgundy/8`.
- Counter: when the number first scrolls into view it shuffles through random numbers for under a second and then lands on the live value [confirmed]; the markup starts at the last cached value (1365) and the live value (1432) replaces it [html][notes]; width fixed at 41px so layout does not jump; easing and step rate [estimated: about 40ms per random frame, final frame eased].

**6.7 Contact `#contacto`** (`relative bg-linear-to-b from-burgundy to-burgundy-dk text-cream overflow-hidden pt-12 lg:pt-16 pb-16 lg:pb-0`, theme dark; grain). Heading block (`.reveal`, centered `max-w-[600px]`): eyebrow "Pásate a vernos" (`text-rose/70`), H2 "ENCUÉNTRANOS EN" outlined + "Chamberí." italic. Grid `lg:grid-cols-[1.4fr_1fr] gap-6 lg:gap-10 items-stretch`:
- Left (`.reveal`): map card `relative rounded-[24px] overflow-hidden border border-cream/15 h-full min-h-[420px] lg:min-h-[520px]`; inside a zoom/pan container (`container-type: size; touch-action: pan-y`, `role="application"`, keyboard: arrows pan, +/- zoom, 0 reset) holding a square canvas (`width/height: 100cqmax`, initial `scale(1.6)`) with ASSET_MAP_BG at `opacity-50`, then absolutely placed labels (street names in 9px pills `bg-ink/75 text-cream/85 rounded border border-ink/10`, rotated individually), "CHAMBERÍ" in Dazzle `text-sm tracking-[0.3em] text-ink/40`, four metro icons with 10px name pills, and the shop marker at `left:48%; top:50.3%` (a 14px burgundy dot with `ring-2 ring-cream`, a pulsing rose halo using `map-pulse`, and the 120px marker image above it). Zoom controls top-right (`+`, `−`, `⌖`, 36px buttons in `bg-burgundy-dk/85 backdrop-blur-md rounded-xl border border-cream/15`); address pill bottom-left (`hidden lg:block`, `bg-burgundy-dk/85 backdrop-blur-md rounded-2xl px-5 py-4`, address in Dazzle 0.95rem uppercase, link "Abrir en mapas →" in `text-rose-lt`).
- Right (`.reveal.d1`): card `bg-burgundy-dk rounded-[24px] p-7 lg:p-9 border border-cream/10`, grain, stacked blocks each with an eyebrow label (`text-rose/65`) and value (`text-[1em] sm:text-xl`): Dirección (mobile only), Horario (5 lines), Teléfono, Email, Pedidos, Síguenos (Instagram and WhatsApp icons, `hover:text-rose-lt`). This section is static [confirmed].

**6.8 Footer**: `relative bg-burgundy-dk text-cream/70 overflow-hidden`, grain; `max-w-[1440px] px-6 lg:px-10 pt-20 pb-8`; centered ASSET_LOGO_FOOTER; bottom bar `mt-14 pt-6 border-t border-cream/10` with "© 2026 Madie — Todos los derechos reservados" and two links (Privacidad, Términos) in eyebrow `text-cream/40 hover:text-cream/80`. Static.

## 7. Motion
Keyframes [css][capture]:
```css
@keyframes reveal-fallback { 100% { opacity: 1; transform: none; } }
@keyframes marquee      { 0% { transform: translate(0) } 100% { transform: translate(-50%) } }   /* defined, unused on this page */
@keyframes float-soft   { 0%,100% { transform: translateY(-5px) rotate(-1deg) } 50% { transform: translateY(5px) rotate(1deg) } }
@keyframes spin-slow    { 100% { transform: rotate(360deg) } }
@keyframes map-pulse    { 0% { opacity:.7; transform: scale(.65) } 70%,100% { opacity:0; transform: scale(2.6) } }
@keyframes fadeInUp     { 0% { opacity:0; transform: translateY(30px) } 100% { opacity:1; transform: translateY(0) } }
@keyframes fadeInDown   { 0% { opacity:0; transform: translateY(-22px) } 100% { opacity:1; transform: translateY(0) } }
@keyframes scroll-nudge { 0%,100% { transform: translate(0) } 50% { transform: translate(7px) } }
@keyframes gallery-text-in { 0% { opacity:0; transform: translateY(8px) } 100% { opacity:1; transform: translateY(0) } }
```
Usages: `.float-soft` 6s ease-in-out infinite; `.spin-slow` 22s linear infinite; `.map-pulse` 2.4s `cubic-bezier(0,0,0.2,1)` infinite; `scroll-nudge` 1.3s ease-in-out infinite; `gallery-text-in` 500ms `ease-snap` once per card change. `fadeInUp` / `fadeInDown` exist but no element on the page was observed using them (the hero has no entrance) [confirmed].

Scroll and trigger table (total page height about 10.4 viewports at 1536x730, `docHeight` 7602px) [capture]:
| Phase | Start | End | Easing | What changes |
|---|---|---|---|---|
| Hero | 0 | ~1.0 vh | none | Static; scroll badge ring spins; rating text loops |
| Story reveal | block enters view | +900ms | ease-snap | Opacity 0→1 [confirmed: fade only; CSS also applies 14px rise] |
| Gallery text reveal | block enters view | +900ms (+80ms delay) | ease-snap | Same fade |
| Menu, catering, Instagram, contact blocks | enter view | +900ms | ease-snap | `.reveal` classes are present; the user saw no visible effect there [notes]; keep the class, it is subtle |
| Catering parallax | section enters | section leaves | linear | Background layer translates within its ±8% overscan [estimated] |
| Nav theme flip | section boundary crosses bar | 150–300ms | default | Logo cross-fade and color change [confirmed][estimated trigger] |
| Instagram count | number first in view | <1s | stepped, then eased | Random shuffle, lands on live value [confirmed] |

Delay stagger: reveal delays 0 / 80 / 160 / 240ms (`.reveal`, `.d1`, `.d2`, `.d3`). Menu entrances have **no stagger**: all links and contact items enter with the panel (`transition-delay: 0ms`) [confirmed][html].

## 8. Interactions and states
- **Menu open/close** (button toggles `aria-expanded`; Escape closes; panel is `inert` and `aria-hidden` when closed). Panel `fixed inset-0 z-40 bg-linear-to-b from-burgundy/95 to-burgundy-dk/95 backdrop-blur-xs text-cream transition-[clip-path] duration-[1100ms] ease-menu`. Closed state: `clip-path: polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)` [html]. Open state: `polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)`. The falling edge is oblique: the right side drops faster than the left [confirmed]. To build it, register `@property --p { syntax: "<number>"; inherits: false; initial-value: 0 }`, animate `--p` 0→1 over 1100ms with `ease-menu`, and use `clip-path: polygon(0 0, 100% 0, 100% calc(min(1, var(--p) * 1.3) * 100%), 0 calc(max(0, (var(--p) - 0.3) / 0.7) * 100%))` [estimated lead of 0.3].
  - Content wrapper (`relative w-full h-full flex flex-col transition-all origin-bottom-left duration-[1100ms] ease-menu`): closed `opacity-25 -translate-x-24 -translate-y-24 scale-[1.5] -rotate-[15deg] pointer-events-none`; open `opacity-100 translate-0 scale-100 rotate-0` [html; open values estimated as identity].
  - Page behind (`origin-top-right`, `transition-[translate,scale,rotate,opacity] 1100ms ease-menu`): on open it tilts and shifts away toward the top-right [confirmed]; values [estimated: `rotate(6deg) scale(0.92) translate(2rem,-1rem)`, opacity 0.6]; reverse on close.
  - Layout: `flex-1 flex flex-col lg:grid lg:grid-cols-2 gap-0 lg:gap-16 px-8 lg:px-12 pt-[120px] lg:pt-28 pb-8 lg:pb-24 overflow-y-auto`. Left column (lg only): `relative h-full max-h-[500px] aspect-3/4 rounded-3xl overflow-hidden border border-cream/10` with three stacked layers (store, catering, visit), each with a bottom gradient `from-burgundy-dk/85`, grain, and an eyebrow caption (bottom-7 left-7). Right column: eyebrow "Navegar" (dash, `text-cream/45`), the three big links (Carta, Catering, Visítanos) in Dazzle with `gap-2`, then two lists: "Contacto" (Instagram, WhatsApp, Email; icons only below sm) and "Encuéntranos" (address, phone, Horario with 5 lines), labels `text-cream/40`, values `text-cream/55 lg:hover:text-cream`. Bottom strip `border-t border-cream/10 px-7 lg:px-12 py-5` with "© 2026 Madie" and a small credit link.
  - **Hover on a big link**: the left image swaps to the matching layer and the word turns `rose-lt #ffc5e6` [confirmed]. Active layer `opacity-100 scale-100 rotate-0`; inactive `opacity-0 scale-[1.15] rotate-[6deg]`; `transition-all duration-700 ease-snap`; word color `transition-colors` 150ms. Keyboard focus mirrors hover (focus-visible underline `underline-offset-8 decoration-2`).
  - **Click a link**: closes the menu and smooth-scrolls to `#menu`, `#catering`, `#contacto` respectively [estimated targets].
- **Menu tabs**: pills Madeleines / Café / Para llevar. Active `bg-rose text-burgundy-dk border-rose`; inactive `border-burgundy/30 text-burgundy hover:border-rose hover:bg-rose/20`. Switching slides the panels horizontally over 650ms with `ease-tabs`: going to a later tab moves content left, going back moves it right [confirmed]. The wrapper height animates to the new panel's height over 650ms.
- **Card stack**: drag the top card with mouse or touch [confirmed]; on release it slides straight to the back of the stack [confirmed], the next card becomes sharp (blur 1px→0 over 0.5s) and gets the brighter border, the description text and counter update, and the description re-runs `gallery-text-in`. The arrow buttons do the same programmatically. If the card landing on top is the video, it plays (muted, looping) [estimated]; others pause. Drag threshold [estimated: about 25% of card width or a quick flick; below that the card snaps back].
- **Instagram tiles**: hover lifts the tile `translateY(-6px)` over 0.55s `ease-snap`, and the photo inside zooms `scale(1.04) rotate(-1.5deg)` over 0.9s `ease-snap` [css][confirmed].
- **Hero scroll badge** hover: whole badge `scale-105`, ring text turns white, icon `scale-110` (700ms).
- **Buttons**: see section 5. **Map**: drag to pan, wheel/pinch zoom, buttons, keyboard.
- **Language links** go to `/`, `/en`, `/fr`; the current language stays highlighted.

## 9. Responsive, reduced motion, performance
- Mobile and tablet: as in section 4. Below `lg`, there is no side image in the menu and no dog video; below `sm`, hero uses the portrait image.
- `prefers-reduced-motion: reduce`: hide `.map-pulse` and disable `scroll-nudge`; also disable the badge ring rotation, `float-soft`, the reveal translate, the menu content rotation and the tab overshoot (use opacity fades) [estimated; only the first two are in the original stylesheet].
- Performance: images `loading="lazy"` except the hero and menu overlay images (preloaded); Next `Image` with `decoding="async"`; card video `preload="metadata"`; `will-change: transform` only on the catering parallax layer; grain and pattern layers are `pointer-events: none`.
- Fallbacks: font fallbacks (section 1); `.reveal` self-heals with `reveal-fallback` after 1.4s if JS or the observer fails; the Instagram number keeps the last cached value if the live fetch fails; the clock/weather line in the menu (hidden text "Son las HH:MM y hace N°C en Madrid") is optional and omitted if the weather request fails.

## 10. Acceptance checklist
- [ ] Colors match section 1 exactly; body copy is Cottorway, headings Dazzle, labels Inter 11px with 0.22em tracking.
- [ ] Hero fits `100svh` minus the cream frame (8px mobile, 20px lg); no entrance animation; rating swaps "4,9" ↔ "102 reseñas" with a 0.5s fade.
- [ ] Scroll badge ring spins slowly; inner icon floats ±5px every 6s; badge hidden below 640px.
- [ ] Menu opens in 1.1s with an oblique drop (right side leads), content un-tilts from the bottom-left, and the page behind tilts toward the top-right; all links appear together.
- [ ] Hovering Carta / Catering / Visítanos swaps the left image (700ms, zoom and tilt) and turns the word `#ffc5e6`.
- [ ] Top-left bar flips cream/burgundy to match the section behind it.
- [ ] Only the story block and the gallery text visibly fade in; other sections look static.
- [ ] Gallery: four fanned cards, top one sharp, others blurred 1px; dragging sends the top card to the back; text re-fades (500ms); counter starts at "04 / 04".
- [ ] Menu tabs slide in the correct direction (650ms with slight overshoot) and the height animates.
- [ ] Catering background moves slower than scroll; dark overlay and center blur visible.
- [ ] Instagram number shuffles for under 1s and lands on the live value; width stays 41px.
- [ ] Instagram tile hover: lift 6px (0.55s) and 1.04 zoom with −1.5° tilt (0.9s).
- [ ] Map pans, zooms (buttons, wheel, keyboard), marker pulses every 2.4s.
- [ ] At 1440, 768 and 390 widths: no horizontal overflow, layouts match section 4.
- [ ] Lighthouse: LCP image preloaded; no layout shift from the counter or fonts.
- [ ] Reduced motion honored (section 9).

## 11. Reskin map
SWAP:
- Brand name "Madie", wordmarks (ASSET_LOGO_*), alt text: sections 5, 6.1, 6.8, 9.
- Palette tokens: section 1 `@theme` block and section 3.
- All copy: hero H1 and paragraph (6.1), story (6.2), card descriptions (6.3), menu items, groups and descriptions (6.4), catering (6.5), Instagram heading (6.6), contact (6.7), footer (6.8).
- All assets by ID (section 2), including product shots and the dog illustration/video.
- Numbers: rating "4,9" and "102 reseñas", Instagram count, handle, address, phone, emails, opening hours, map coordinates, street labels and metro stations (6.1, 6.6, 6.7, menu overlay in section 8).
- Languages (ES/EN/FR) and city-specific text.
KEEP:
- The menu clip-path and content transforms, 1100ms timing and easing (section 8).
- Page-tilt wrapper (section 8), nav color-flip logic, reveal system and delays (sections 5, 7).
- Component structure and classes (sections 5 and 6), tab slide system, card-stack interaction model, counter behavior, parallax, breakpoints and layout math (section 4).

## 12. Provenance
User-confirmed [confirmed] / [notes]: nav bar color follows section theme; Instagram number shuffles randomly, under 1 second; dragged top card slides straight to the back; back cards are fanned with slight tilts; only story and gallery text fade in (fade only); menu items appear all at once with the panel; menu hover swaps image and colors the word; menu falls obliquely from the top-right; page behind the menu tilts toward the top-right; hero has no entrance animation; Instagram tiles lift and zoom on hover; the earlier "I appears in the word" animation does not exist; tab slide direction follows tab order; the dog is an animated head loop; the rating loops 4.9 ↔ 102 reviews; the circular "keep scrolling" text rotates.
Capture keys used: `meta`, `fonts`, `fontFaces`, `keyframes`, `mediaQueries`, `animations`, `transitions`, `scroll`, `sectionMap`, `type`, `effects`, `radii`, `buttons`, `libs`, `scripts`, `images` (roles only).
Also used: the saved page HTML and the site stylesheet (class names, tokens, reveal, card-lift, spin-slow, grain, text-stroke rules).
User-approved estimates ("eyeball them") [estimated]: card fan angles and drag threshold; menu open-state polygon and page-tilt values; rating swap interval; exact scroll point where the nav bar flips color; reveal observer threshold; badge ring rotation speed and parallax range; reduced-motion extras. Tune these against the user's screen recording first.
