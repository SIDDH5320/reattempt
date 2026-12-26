import { site } from '#lib/config/site.js';
export const prerender = true;
export const GET = () => new Response(`User-agent: *\nAllow: /\n${site.url ? `Sitemap: ${site.url}/sitemap.xml\n` : ''}`, { headers: { 'content-type': 'text/plain' } });
