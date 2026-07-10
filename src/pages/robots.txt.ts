import type { APIRoute } from 'astro';
import { SITE_URL } from '../data/site';

// Generated dynamically so the Sitemap line always tracks the real domain.
const body = `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap-index.xml
`;

export const GET: APIRoute = () =>
  new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
