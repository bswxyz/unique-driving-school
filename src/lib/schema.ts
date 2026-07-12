/**
 * JSON-LD builders — schema.org has NO DrivingSchool type, so we use Google's
 * supported LocalBusiness (+ Wikidata additionalType) + Course + FAQPage +
 * BreadcrumbList + Organization + Person. Every field is pulled from
 * src/data/site.ts (single source of truth).
 * NEVER add aggregateRating/review until real reviews exist (fabrication = penalty).
 */
import { site, SITE_URL, absUrl, fullAddress } from '../data/site';

const BUSINESS_ID = `${SITE_URL}/#localbusiness`;
const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const PERSON_ID = `${SITE_URL}/#instructor`;

type Json = Record<string, unknown>;

/** Social profiles for sameAs — excludes WhatsApp (a contact method, not a profile). */
function sameAsProfiles(): string[] {
  return [
    site.socials.googleBusiness,
    site.socials.facebook,
    site.socials.instagram,
    site.socials.youtube,
  ].filter((v): v is string => Boolean(v));
}

const postalAddress: Json = {
  '@type': 'PostalAddress',
  streetAddress: site.address.street,
  addressLocality: site.address.locality,
  addressRegion: site.address.region,
  postalCode: site.address.postalCode,
  addressCountry: site.address.country,
};

const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${site.name}, ${fullAddress}`,
)}`;

/** LocalBusiness — the primary local-SEO entity. Emit on every page. */
export function localBusiness(): Json {
  const profiles = sameAsProfiles();
  const node: Json = {
    '@type': 'LocalBusiness',
    '@id': BUSINESS_ID,
    // No schema.org DrivingSchool type — flag the concept via Wikidata.
    additionalType: 'https://www.wikidata.org/wiki/Q383092',
    name: site.name,
    description: `NYS-licensed driving school (DMV License #${site.license.number}) in Woodside, Queens. 5-Hour Pre-Licensing Course, 6-Hour Defensive Driving, and behind-the-wheel lessons with patient instructors — offered in English, Hindi, Urdu, Nepali, Bengali, Bhutanese (Dzongkha) and Tibetan.`,
    url: SITE_URL,
    telephone: site.phone.tel,
    email: site.email,
    image: absUrl('/og-image.jpg'),
    logo: absUrl('/logo.svg'),
    address: postalAddress,
    geo: {
      '@type': 'GeoCoordinates',
      latitude: site.geo.lat,
      longitude: site.geo.lng,
    },
    hasMap: mapsHref,
    areaServed: site.areaServed.map((name) => ({ '@type': 'Place', name: `${name}, NY` })),
    knowsLanguage: site.languages.map((l) => l.name),
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [...site.hours.days],
        opens: site.hours.opens,
        closes: site.hours.closes,
      },
    ],
    identifier: {
      '@type': 'PropertyValue',
      name: 'NYS DMV License',
      value: site.license.number,
    },
    founder: { '@id': PERSON_ID },
    // priceRange intentionally omitted — pricing is a client TODO (no fabrication).
  };
  if (profiles.length) node.sameAs = profiles;
  return node;
}

/** Organization — spec asks for Organization + sameAs alongside LocalBusiness. */
export function organization(): Json {
  const profiles = sameAsProfiles();
  const node: Json = {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: site.name,
    url: SITE_URL,
    logo: absUrl('/logo.svg'),
    email: site.email,
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: site.phone.tel,
      contactType: 'customer service',
      areaServed: 'US-NY',
      availableLanguage: site.languages.map((l) => l.name),
    },
  };
  if (profiles.length) node.sameAs = profiles;
  return node;
}

export function webSite(): Json {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: site.name,
    url: SITE_URL,
    publisher: { '@id': ORG_ID },
    inLanguage: 'en-US',
  };
}

/** Person — Tenzin Woeser. Linked from LocalBusiness.founder and used on /about. */
export function person(): Json {
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: site.owner.name,
    jobTitle: site.owner.credential,
    worksFor: { '@id': ORG_ID },
    knowsLanguage: site.languages.map((l) => l.name),
  };
}

interface CourseOpts {
  name: string;
  description: string;
  path: string;
  /** ISO 8601 duration, e.g. 'PT5H' — factual course length, not a price. */
  workload: string;
  /** e.g. 'MV-278 Pre-Licensing Course Completion Certificate' */
  credentialAwarded?: string;
  /** Real, client-confirmed price in USD. If a service is package-only, omit it. */
  price?: number;
  /** For package-only services: emit an AggregateOffer instead of a single price. */
  priceRange?: { low: number; high: number; count: number };
}

/**
 * Course — one per service page. `offers.price` is emitted only when a real,
 * client-confirmed price is passed; we never fabricate numbers.
 */
export function course(opts: CourseOpts): Json {
  const instance: Json = {
    '@type': 'CourseInstance',
    courseMode: 'Onsite',
    courseWorkload: opts.workload,
    location: { '@type': 'Place', name: site.name, address: postalAddress },
    instructor: { '@id': PERSON_ID },
  };
  const offer: Json = {
    '@type': 'Offer',
    priceCurrency: 'USD',
    availability: 'https://schema.org/InStock',
    url: absUrl(opts.path),
  };
  if (typeof opts.price === 'number') {
    offer.price = opts.price;
  } else if (opts.priceRange) {
    offer['@type'] = 'AggregateOffer';
    offer.lowPrice = opts.priceRange.low;
    offer.highPrice = opts.priceRange.high;
    offer.offerCount = opts.priceRange.count;
  } else {
    offer.description = 'Call for current pricing.';
  }
  const node: Json = {
    '@type': 'Course',
    name: opts.name,
    description: opts.description,
    url: absUrl(opts.path),
    provider: { '@id': BUSINESS_ID },
    inLanguage: site.languages.map((l) => l.code),
    hasCourseInstance: instance,
    offers: offer,
  };
  if (opts.credentialAwarded) node.educationalCredentialAwarded = opts.credentialAwarded;
  return node;
}

export interface FaqItem {
  q: string;
  a: string;
}

export function faqPage(items: FaqItem[]): Json {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
}

export interface Crumb {
  name: string;
  /** Route path, e.g. '/about'. `href` is accepted as an alias (pages use it). */
  path?: string;
  href?: string;
}

export function breadcrumbList(items: Crumb[]): Json {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: absUrl(c.path ?? c.href ?? '/'),
    })),
  };
}
