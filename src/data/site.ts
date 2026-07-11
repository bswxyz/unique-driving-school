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

  // --- BRAND CAR PHOTO ---
  // TODO(client): send a clean, high-res photo of the branded training car.
  // Save it to public/car.jpg (or .webp) and set this to '/car.jpg'. The homepage
  // car band renders automatically once this is set (nothing shows while null).
  carPhoto: null as string | null,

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
    },
    {
      slug: 'defensive-driving',
      label: 'Defensive Driving (6-Hour)',
      title: '6-Hour Defensive Driving Course',
      summary: 'Lower your car insurance 10% for 3 years and reduce up to 4 points toward a suspension.',
      icon: 'shield',
    },
    {
      slug: 'driving-lessons',
      label: 'Driving Lessons',
      title: 'Behind-the-Wheel Driving Lessons',
      summary: 'Patient road lessons for beginners and nervous drivers. 5, 10 & 15-lesson packages.',
      icon: 'wheel',
    },
  ] as ServiceEntry[],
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
