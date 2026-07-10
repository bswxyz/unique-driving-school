# Unique Driving School — Website

Production marketing site for **Unique Driving School**, a NYS-licensed driving
school in Woodside, Queens. Built for local-SEO ranking, sub-second mobile loads,
and one-tap calling.

- **Stack:** [Astro](https://astro.build) (static, zero-JS) · self-hosted fonts · Sharp for image assets
- **Deploy target:** any static host (Cloudflare Pages recommended; GitHub Pages works too)
- **Lighthouse (mobile):** **100 / 100 / 100 / 100** on all 7 pages (Performance · Accessibility · Best Practices · SEO)

---

## Quick start

```bash
npm install
npm run dev        # local dev at http://localhost:4321
npm run build      # static output to ./dist
npm run preview    # serve the production build locally
```

Helper scripts:

```bash
node scripts/generate-assets.mjs   # regenerate og-image.jpg + PWA/touch icons from SVG
node scripts/validate-seo.mjs      # after a build: checks titles/metas/H1/canonical/JSON-LD
```

---

## Single source of truth

**All business info (NAP), hours, languages, services, and social links live in
[`src/data/site.ts`](src/data/site.ts).** Every page, the header, footer, and all
JSON-LD schema read from it. Edit business details there **once** and they update
everywhere — this is what keeps the NAP byte-for-byte identical (a hard local-SEO
requirement). Do **not** hardcode the address or phone anywhere else.

## Project structure

```
src/
  data/site.ts          ← EDIT BUSINESS INFO HERE (NAP, hours, languages, socials, services)
  lib/schema.ts         ← JSON-LD builders (LocalBusiness, Course, FAQ, Breadcrumb, Person, Org)
  styles/global.css     ← design tokens (colors, type, spacing) + base styles
  layouts/BaseLayout.astro
  components/            ← Header, Footer, StickyMobileCTA, ServiceCard, LanguageBand,
                           TrustBadges, ReviewStrip, MapBlock, FAQ, PageHero, SEO, Schema…
  pages/                ← / · /five-hour-class · /defensive-driving · /driving-lessons
                           /about · /contact · /reviews · 404 · robots.txt
public/                 ← favicon, logo, og-image.jpg, icons, _headers, site.webmanifest
docs/BUILD_BRIEF.md      ← verified DMV copy rules + design/SEO/schema decisions (READ before editing copy)
```

## Design system

Deep **navy** anchor + a single **amber-gold** CTA accent (reserved for tap-to-call,
the sticky call bar, and the license seal) + near-white background + dark ink.
Type: **Hanken Grotesk** (display) + **Inter** (body), self-hosted via Fontsource.
Tokens live in `src/styles/global.css` `:root` — change a color once, it flows everywhere.

## SEO & schema

- Unique title/meta/canonical and exactly one `<h1>` per page.
- JSON-LD per page: `LocalBusiness` (+ Wikidata `additionalType` for driving school),
  `Organization`, `Course`+`Offer`, `FAQPage`, `BreadcrumbList`, `Person`, `WebSite`.
  Validate any page at [Rich Results Test](https://search.google.com/test/rich-results)
  and the [Schema Validator](https://validator.schema.org/) — expect **zero errors**
  (Course shows one optional *warning*: "missing price" — intentional; see TODOs).
- `sitemap-index.xml` + `sitemap-0.xml` and a dynamic `robots.txt` are generated on build.
- Open Graph + Twitter tags + a branded `og-image.jpg` (1200×630).

---

## ⚠️ Demo-vs-real gap analysis (what the client must supply before launch)

Everything below is intentionally **not invented**. It is either a clearly-marked
`TODO(client)` in the code or shown as "Call for current pricing." Nothing here is
fabricated data.

| # | Item | Where | What to do |
|---|------|-------|-----------|
| 1 | **Real domain** | `src/data/site.ts` → `SITE_URL` (placeholder `https://www.uniquedrivingschool.nyc`) | Set to the real domain. Canonicals, sitemap, OG all follow. |
| 2 | **Prices** | Not shown anywhere; copy says "Call for current pricing" | Add real prices to page copy and to `Course` `offers.price` in `src/lib/schema.ts` if desired. |
| 3 | **Reviews** | `ReviewStrip` shows an honest "collecting reviews" state | Pass real reviews: `<ReviewStrip reviews={[…]} />`. **Only then** may `aggregateRating` be added to schema — never fabricate. |
| 4 | **Instructor / car photo** | `/about` uses an initials avatar (marked `TODO(client)`) | Add a real photo via `astro:assets` (import from `src/assets`, use `<Image>`). Highest-ROI trust element. |
| 5 | **Social profile URLs** | `src/data/site.ts` → `socials` (all `null` except WhatsApp) | Add real Google Business / Facebook / Instagram / YouTube URLs — they auto-appear in the footer and `sameAs` schema. Omit any that don't exist. |
| 6 | **WhatsApp** | `socials.whatsapp` → `https://wa.me/13478829062` | Confirm the business number is registered on WhatsApp before promoting it. |
| 7 | **Car for the road test** | Deliberately **not** claimed; FAQ phrased neutrally | Confirm with the owner. DMV requires the candidate to supply a road-legal vehicle. Add an explicit answer only if the school actually provides one. |
| 8 | **Contact form key** | `src/pages/contact.astro` → `access_key` = `TODO_WEB3FORMS_ACCESS_KEY` | Create a free key at [web3forms.com](https://web3forms.com), paste it in. Until then, tap-to-call / WhatsApp / email fallbacks still work. |

Geo coordinates (`40.74592, -73.89714`) and the DMV license (`#11949`) are the
client-verified values from the brief and are already live.

---

## Deploy

Static output is in `dist/` after `npm run build`.

### Cloudflare Pages (recommended)
1. Push this repo to GitHub.
2. Cloudflare Pages → Create project → connect the repo.
3. Build command `npm run build`, output directory `dist`.
4. Add the custom domain (Porkbun domain → Cloudflare DNS). HTTPS is automatic.
5. `public/_headers` applies the security + cache headers automatically.

### GitHub Pages
Use a GitHub Action with `withastro/action`, then point the custom domain's DNS at
GitHub Pages. If deploying to a project subpath (not a custom domain), set `base` in
`astro.config.mjs`.

**After go-live:** submit `https://YOURDOMAIN/sitemap-index.xml` in Google Search
Console and Bing Webmaster Tools — see [`client-checklist.md`](client-checklist.md).

---

## Copy-safety (important)

New York DMV rules about the 5-hour class, MV-278, and defensive driving are worded
precisely and conservatively. **Before editing any service-page copy, read
[`docs/BUILD_BRIEF.md`](docs/BUILD_BRIEF.md)** — e.g. the insurance discount is a
flat **10%** on the base rate; the defensive course **reduces up to 4 points toward a
suspension** and must never be described as "removing points from your record."
