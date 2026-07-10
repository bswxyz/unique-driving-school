/**
 * Static SEO + JSON-LD sanity check over the built `dist/`.
 * Fails on: missing/duplicate title or description, not exactly one <h1>,
 * missing canonical/og:image, unparseable JSON-LD, or any fabricated
 * aggregateRating/review in schema. Length limits are reported as warnings.
 *
 *   npm run build && node scripts/validate-seo.mjs
 */
import { readFile } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');

const pages = [
  ['/', 'index.html'],
  ['/five-hour-class', 'five-hour-class/index.html'],
  ['/defensive-driving', 'defensive-driving/index.html'],
  ['/driving-lessons', 'driving-lessons/index.html'],
  ['/about', 'about/index.html'],
  ['/contact', 'contact/index.html'],
  ['/reviews', 'reviews/index.html'],
  ['/404', '404.html'],
];

let fail = 0;
let warn = 0;
const titles = new Map();
const descs = new Map();

for (const [route, file] of pages) {
  const html = await readFile(join(dist, file), 'utf8');
  const title = (html.match(/<title>([^<]*)<\/title>/)?.[1] || '').trim();
  const desc = (html.match(/<meta name="description" content="([^"]*)"/)?.[1] || '').trim();
  const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1] || '';
  const h1s = [...html.matchAll(/<h1[\s>]/g)].length;
  const og = html.match(/<meta property="og:image" content="([^"]*)"/)?.[1] || '';
  const lds = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];

  const ldTypes = [];
  let ldOk = true;
  let hasRating = false;
  for (const m of lds) {
    const raw = m[1].replace(/\\u003c/g, '<');
    try {
      const data = JSON.parse(raw);
      const nodes = data['@graph'] || [data];
      for (const n of nodes) ldTypes.push(n['@type']);
      if (/aggregateRating|"review"/i.test(JSON.stringify(data))) hasRating = true;
    } catch {
      ldOk = false;
    }
  }

  const problems = [];
  const warns = [];
  if (!title) problems.push('no title');
  if (!desc) problems.push('no description');
  if (route !== '/404' && !canonical) problems.push('no canonical');
  if (h1s !== 1) problems.push(`${h1s} h1`);
  if (!ldOk) problems.push('bad JSON-LD');
  if (hasRating) problems.push('FABRICATED aggregateRating/review!');
  if (route !== '/404' && !og) problems.push('no og:image');
  if (titles.has(title)) problems.push(`dup title (${titles.get(title)})`);
  titles.set(title, route);
  if (route !== '/404') {
    if (descs.has(desc)) problems.push(`dup desc (${descs.get(desc)})`);
    descs.set(desc, route);
  }
  if (title.length > 62) warns.push(`title ${title.length}c`);
  if (desc.length > 165) warns.push(`desc ${desc.length}c`);

  if (problems.length) fail++;
  if (warns.length) warn++;
  const status = problems.length ? 'FAIL' : warns.length ? 'warn' : ' ok ';
  console.log(
    `[${status}] ${route.padEnd(19)} h1:${h1s} t:${String(title.length).padStart(2)} d:${String(desc.length).padStart(3)} ld:[${[...new Set(ldTypes)].join(',')}]` +
      (problems.length ? `  ✗ ${problems.join('; ')}` : '') +
      (warns.length ? `  · ${warns.join('; ')}` : ''),
  );
}

console.log(
  fail
    ? `\n✗ ${fail} page(s) FAILED, ${warn} with warnings`
    : `\n✓ All pages passed. ${warn} length warning(s).`,
);
process.exit(fail ? 1 : 0);
