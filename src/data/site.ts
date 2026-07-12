/**
 * SINGLE SOURCE OF TRUTH — Unique Driving School
 * =================================================
 * NAP (Name, Address, Phone) is SACRED. It must be byte-for-byte identical in
 * the header, footer, contact page, and every JSON-LD block. Every page and the
 * schema pull from THIS file. Never hardcode NAP anywhere else.
 *
 * Verified client facts (do not change without client confirmation):
 *   - Business: Unique Driving School
 *   - Owner / lead instructor: Tenzin Woeser — New York State Certified
 *   - Address: 4006 68th Street, Unit #1B, Woodside, NY 11377 (unit # from NYS DMV record)
 *   - Phone: (347) 882-9062 · Email: woeserworld@gmail.com
 *   - Hours: 7 days/week, 9:00 AM – 9:00 PM
 *   - DMV License #11949
 *   - Geo: 40.74592, -73.89714
 */

// --- Deployment target ---------------------------------------------------
// This showcase build is hosted as a GitHub Pages *project site*, so it lives
// under a sub-path. `site` (origin) + `base` (sub-path) in astro.config both
// import from here, and canonicals/sitemap/OG/schema derive from SITE_URL.
//
// TODO(client): at launch on the real custom domain, set:
//   SITE_ORIGIN = 'https://www.uniquedrivingschool.nyc'
//   BASE_PATH   = ''
// …and everything (canonicals, sitemap, internal links) follows automatically.
export const SITE_ORIGIN = 'https://bswxyz.github.io';
export const BASE_PATH = '/unique-driving-school';
/** Absolute origin + base — used for canonical, sitemap, OG, JSON-LD @ids. No trailing slash. */
export const SITE_URL = `${SITE_ORIGIN}${BASE_PATH}`;

export interface LanguageEntry {
  /** English display name */
  name: string;
  /** BCP-47 language code (for schema knowsLanguage) */
  code: string;
  /** Endonym — the language written in its own script */
  native: string;
}

export interface SocialLinks {
  /** Google Business Profile "share" or maps URL — the canonical local hub link */
  googleBusiness: string | null;
  facebook: string | null;
  instagram: string | null;
  youtube: string | null;
  tiktok: string | null;
  /** wa.me deep link — same number as the business phone */
  whatsapp: string | null;
}

export interface VideoEntry {
  /** YouTube video ID */
  id: string;
  /** Plain-language title shown on the card */
  title: string;
  /** Short label (language/topic) */
  tag?: string;
  featured?: boolean;
}

export interface ServiceEntry {
  slug: string;
  /** Nav / card label */
  label: string;
  /** Full SEO page title fragment */
  title: string;
  /** One-line benefit-led summary for cards */
  summary: string;
  /** Emoji/icon key used by ServiceCard */
  icon: string;
  /** Display price for cards (e.g. '$50', 'Packages from $250'). Omit if none. */
  priceLabel?: string;
  /** Numeric price for Course JSON-LD `offers.price` (single-price services only). */
  price?: number;
}

export interface Package {
  lessons: number;
  price: number;
}

export interface FeeItem {
  label: string;
  price: number;
  note?: string;
}

export interface PhotoEntry {
  /** Public path, e.g. '/photos/classroom.jpg' */
  src: string;
  /** Real, descriptive alt text (required for accessibility) */
  alt: string;
  /** Short caption shown under the photo */
  caption: string;
  /** Optional aspect hint for layout ('wide' spans the row) */
  wide?: boolean;
}

const RAW_PHONE = '3478829062';

export const site = {
  name: 'Unique Driving School',
  legalName: 'Unique Driving School',
  tagline: 'Learn to drive with patient, licensed instructors — in your language.',
  owner: {
    name: 'Tenzin Woeser',
    role: 'Owner & Lead Instructor',
    credential: 'New York State Certified Driving Instructor',
  },
  license: {
    label: 'NYS DMV License',
    number: '11949',
  },

  // --- CONTACT (part of the sacred NAP) ---
  phone: {
    /** Human-readable — used everywhere it is shown to a person */
    display: '(347) 882-9062',
    /** tel: href target (E.164) */
    tel: `+1${RAW_PHONE}`,
    raw: RAW_PHONE,
  },
  email: 'woeserworld@gmail.com',

  // --- ADDRESS (part of the sacred NAP) ---
  address: {
    street: '4006 68th Street, Unit #1B',
    line2: '', // kept in `street` so it renders as one consistent string
    locality: 'Woodside',
    region: 'NY',
    regionName: 'New York',
    postalCode: '11377',
    country: 'US',
    countryName: 'United States',
  },

  geo: {
    lat: 40.74592,
    lng: -73.89714,
  },

  // --- HOURS: 7 days, 9:00 AM – 9:00 PM ---
  hours: {
    opens: '09:00',
    closes: '21:00',
    display: 'Open 7 days a week · 9:00 AM – 9:00 PM',
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
  },

  // --- PHOTOS ("See inside Unique" gallery) --------------------------------
  // TODO(client): drop real photo files into public/photos/ and add entries here.
  // The homepage gallery renders ONLY the photos listed below (empty = hidden),
  // so nothing broken ever shows. Suggested set (files the client wants shown):
  //   { src: '/photos/car.jpg',       alt: 'The branded Unique Driving School training car parked on a Woodside street.', caption: 'Learn on the road in our clearly-marked training car.', wide: true },
  //   { src: '/photos/classroom.jpg', alt: 'The Unique Driving School classroom in Woodside with seating for the 5-hour pre-licensing class.', caption: 'Our Woodside classroom for the 5-hour class.' },
  //   { src: '/photos/sign.jpg',      alt: 'The Unique Driving School street sign listing 5, 10 and 15-lesson packages in Woodside, Queens.', caption: 'Find us on 68th Street in Woodside.' },
  photos: [] as PhotoEntry[],

  // --- CORE DIFFERENTIATOR: multilingual instruction ---
  languages: [
    { name: 'English', code: 'en', native: 'English' },
    { name: 'Hindi', code: 'hi', native: 'हिन्दी' },
    { name: 'Urdu', code: 'ur', native: 'اردو' },
    { name: 'Nepali', code: 'ne', native: 'नेपाली' },
    { name: 'Bengali', code: 'bn', native: 'বাংলা' },
    { name: 'Bhutanese (Dzongkha)', code: 'dz', native: 'རྫོང་ཁ' },
    { name: 'Tibetan', code: 'bo', native: 'བོད་སྐད་' },
  ] as LanguageEntry[],

  areaServed: ['Woodside', 'Jackson Heights', 'Elmhurst', 'Queens'],

  // --- SOCIALS ---
  // "One link": the website is the canonical hub. Only truthy entries render in
  // the footer AND feed the Organization/LocalBusiness sameAs schema.
  // TODO(client): provide the real URLs. Omit any profile that does not exist
  // yet rather than linking a placeholder (penalty + trust risk).
  socials: {
    googleBusiness: null, // TODO(client): Google Business Profile share link
    facebook: null,       // TODO(client): Facebook business page URL
    instagram: null,      // TODO(client): Instagram business handle URL
    youtube: 'https://www.youtube.com/@uniquedrivingschool-nyc',
    tiktok: 'https://www.tiktok.com/@woeser64',
    // WhatsApp deep link to the business number. TODO(client): confirm this
    // number is registered on WhatsApp before promoting it.
    whatsapp: `https://wa.me/1${RAW_PHONE}`,
  } as SocialLinks,

  // --- VIDEOS (real uploads from the school's YouTube channel) ---
  // Posters are self-hosted in /public/video/<id>.jpg; the iframe only loads
  // on click (see VideoSection.astro). To add/replace, drop the YouTube ID
  // here and save an <id>.jpg poster.
  videos: [
    {
      id: '1ej539eQJvU',
      title: 'Road-test tips with Tenzin — hazard lights explained',
      tag: 'Road-test tips',
      featured: true,
    },
    { id: 'sG_YtCy3Frw', title: 'A full driving lesson — in Hindi', tag: 'हिन्दी · Hindi' },
    { id: 'kmFx3N8MfaE', title: 'How to do a pre-drive inspection', tag: 'Safety' },
  ] as VideoEntry[],

  // --- SERVICES (feed nav, home cards, and Course schema) ---
  services: [
    {
      slug: 'five-hour-class',
      label: '5-Hour Pre-Licensing Class',
      title: '5-Hour Pre-Licensing Course',
      summary: 'The state-required class before your road test. We issue your MV-278 certificate.',
      icon: 'certificate',
      priceLabel: '$50',
      price: 50,
    },
    {
      slug: 'defensive-driving',
      label: 'Defensive Driving (6-Hour)',
      title: '6-Hour Defensive Driving Course',
      summary: 'Lower your car insurance 10% for 3 years and reduce up to 4 points toward a suspension.',
      icon: 'shield',
      priceLabel: '$40',
      price: 40,
    },
    {
      slug: 'driving-lessons',
      label: 'Driving Lessons',
      title: 'Behind-the-Wheel Driving Lessons',
      summary: 'Patient road lessons for beginners and nervous drivers. 5, 10 & 15-lesson packages.',
      icon: 'wheel',
      priceLabel: 'Packages from $250',
    },
  ] as ServiceEntry[],

  // --- PRICING (client's real "List of Service Charges") -------------------
  // Verified from the school's posted price list. Prices are set by the school
  // and can change — the copy notes "confirm when you book".
  pricing: {
    currency: 'USD',
    packages: [
      { lessons: 5, price: 250 },
      { lessons: 10, price: 400 },
      { lessons: 15, price: 600 },
    ] as Package[],
    // Individual services & fees (in the order they appear on the price list).
    fees: [
      { label: 'Highway driving lesson', price: 50, note: '45 minutes each' },
      { label: '5-hour pre-licensing course', price: 50, note: 'issues your MV-278' },
      { label: '6-hour defensive driving course', price: 40, note: 'insurance + point reduction' },
      { label: 'Car provided for your road test', price: 100 },
      { label: 'Urgent road test (within 7 days)', price: 50, note: 'scheduling help' },
    ] as FeeItem[],
    policy: {
      cancellation:
        'Appointments must be cancelled at least 24 hours in advance, or the lesson and payment are forfeited.',
      receipt: 'You get a receipt for every payment.',
    },
    note: 'Prices are set by the school and may change — please confirm when you book.',
  },
} as const;

// --- Derived helpers (keep NAP logic in one place) ---

/** Full single-line address string — use everywhere the address is displayed. */
export const fullAddress = `${site.address.street}, ${site.address.locality}, ${site.address.region} ${site.address.postalCode}`;

/** tel: href for tap-to-call */
export const telHref = `tel:${site.phone.tel}`;

/** mailto: href */
export const emailHref = `mailto:${site.email}`;

/** Google Maps directions link (uses geo + address for accuracy) */
export const directionsHref = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  `${site.name}, ${fullAddress}`,
)}`;

/** Pre-filled WhatsApp message deep link (falls back to plain wa.me link) */
export function whatsappHref(message?: string): string | null {
  if (!site.socials.whatsapp) return null;
  if (!message) return site.socials.whatsapp;
  return `${site.socials.whatsapp}?text=${encodeURIComponent(message)}`;
}

/** Non-null social links only — for footer + sameAs schema */
export function activeSocials(): string[] {
  return Object.values(site.socials).filter((v): v is string => Boolean(v));
}

/** Format a whole-dollar price, e.g. money(250) -> '$250'. */
export function money(n: number): string {
  return `$${n.toLocaleString('en-US')}`;
}

/** Absolute URL builder for canonicals / og / schema (includes origin + base). */
export function absUrl(path = '/'): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${clean === '/' ? '' : clean.replace(/\/$/, '')}`;
}

/**
 * Internal href/asset builder that respects the deploy base path.
 * Use for EVERY same-site link and public asset (`link('/about')`,
 * `link('/favicon.svg')`). External URLs, `tel:`, `mailto:` and in-page
 * anchors are returned unchanged so it is always safe to wrap.
 */
export function link(path = '/'): string {
  if (!path) return `${BASE_PATH}/`;
  if (/^([a-z]+:|\/\/|#)/i.test(path)) return path; // external / protocol / anchor
  if (path === '/') return `${BASE_PATH}/`;
  return `${BASE_PATH}${path.startsWith('/') ? path : `/${path}`}`;
}

export type Site = typeof site;
