import { site } from '#lib/config/site.js';
export const prerender = true;
const pages = ['/', '/try/', '/drill/', '/prep/', '/piq/', '/news/', '/tests/', '/plans/', '/qualities/', '/privacy/'];
export const GET = () =>
	new Response(
		`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${site.url ? pages.map((p) => `<url><loc>${site.url}${p}</loc></url>`).join('\n') : ''}\n</urlset>\n`,
		{ headers: { 'content-type': 'application/xml' } }
	);
