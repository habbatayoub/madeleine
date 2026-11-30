export type Locale = 'fr' | 'en' | 'ar';

export type PageRoute = 'home' | 'privacy' | 'terms';

export interface MenuItemData {
  id: string;
  name: string;
  description: string;
  image: string;
  imageFilter?: string;
  bestSeller?: boolean;
  allergen?: string;
}

export interface MenuGroupData {
  id: string;
  title: string;
  count: string;
  items: MenuItemData[];
}

export interface MenuTabData {
  id: 'madeleines' | 'cafe' | 'takeaway';
  label: string;
  mobileLabel: string;
  groups: MenuGroupData[];
}

export interface GalleryCardData {
  id: string;
  type: 'image' | 'video-sim';
  src: string;
  alt: string;
  description: string;
  strongPart: string;
}

export interface SiteContent {
  langLabel: string;
  meta: {
    title: string;
    description: string;
  };
  nav: {
    openMenu: string;
    closeMenu: string;
    logoAlt: string;
  };
  menuOverlay: {
    eyebrow: string;
    links: {
      id: 'store' | 'catering' | 'visit';
      label: string;
      href: string;
      caption: string;
      image: string;
    }[];
    contactLabel: string;
    findUsLabel: string;
    hoursLabel: string;
    hoursLines: string[];
    address: string;
    phone: string;
    email: string;
    timePrefix: string;
    credit: string;
    copyright: string;
  };
  hero: {
    ratingAria: string;
    ratingScore: string;
    ratingCount: string;
    h1Line1: string;
    h1Line2: string;
    paragraphMobile: string;
    paragraphDesktopPrefix: string;
    paragraphDesktopStrong: string;
    paragraphDesktopSuffix: string;
    ctaPrimary: string;
    ctaSecondary: string;
    scrollBadgeText: string;
    scrollBadgeAria: string;
  };
  story: {
    eyebrow: string;
    h2Line1: string;
    h2Line2Italic: string;
    paragraphs: string[];
    brandEnding: string;
  };
  gallery: {
    dragHint: string;
    prevLabel: string;
    nextLabel: string;
    cards: GalleryCardData[];
  };
  menu: {
    eyebrow: string;
    h2Line1Italic: string;
    h2Line2: string;
    intro: string;
    bestSellerLabel: string;
    tabs: MenuTabData[];
  };
  catering: {
    eyebrow: string;
    h2Line1: string;
    h2Line2: string;
    paragraphPrefix: string;
    paragraphStrong: string;
    paragraphSuffix: string;
    cta: string;
    modalTitle: string;
    modalSubtitle: string;
    nameLabel: string;
    emailLabel: string;
    guestsLabel: string;
    dateLabel: string;
    notesLabel: string;
    submitLabel: string;
    successTitle: string;
    successBody: string;
    closeLabel: string;
  };
  instagram: {
    eyebrow: string;
    h2Line1: string;
    h2Line2: string;
    h2Line3: string;
    prefixText: string;
    suffixText: string;
    initialCount: number;
    liveCount: number;
    handleCta: string;
    swipeHint: string;
    tiles: { src: string; alt: string }[];
  };
  contact: {
    eyebrow: string;
    h2Line1: string;
    h2Line2Italic: string;
    mapAria: string;
    zoomIn: string;
    zoomOut: string;
    resetView: string;
    addressPill: string;
    openInMaps: string;
    addressLabel: string;
    addressValue: string;
    hoursLabel: string;
    hoursLines: string[];
    phoneLabel: string;
    phoneValue: string;
    emailLabel: string;
    emailValue: string;
    ordersLabel: string;
    ordersValue: string;
    followLabel: string;
  };
  footer: {
    copyright: string;
    privacy: string;
    terms: string;
  };
  legal: {
    backHome: string;
    privacyTitle: string;
    privacySections: { heading: string; body: string }[];
    termsTitle: string;
    termsSections: { heading: string; body: string }[];
  };
}
