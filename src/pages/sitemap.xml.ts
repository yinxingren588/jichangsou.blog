import { getCollection } from 'astro:content';
import { SITE } from '../config/site';

export async function GET() {
  const airports = (await getCollection('airports')).sort((a, b) => a.data.rank - b.data.rank);
  const posts = (await getCollection('posts')).sort(
    (a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime()
  );

  const staticPages = [
    { path: '/', priority: '1.0', changefreq: 'daily' },
    { path: '/rankings/', priority: '0.9', changefreq: 'daily' },
    { path: '/compare/', priority: '0.9', changefreq: 'daily' },
    { path: '/reviews/', priority: '0.9', changefreq: 'daily' },
    { path: '/coupons/', priority: '0.8', changefreq: 'weekly' },
    { path: '/blog/', priority: '0.9', changefreq: 'daily' },
    { path: '/tags/', priority: '0.7', changefreq: 'weekly' },
    { path: '/methodology/', priority: '0.6', changefreq: 'monthly' },
    { path: '/faq/', priority: '0.7', changefreq: 'weekly' },
    { path: '/search/', priority: '0.6', changefreq: 'weekly' },
    { path: '/sitemap/', priority: '0.5', changefreq: 'weekly' },
    { path: '/about/', priority: '0.5', changefreq: 'monthly' },
    { path: '/contact/', priority: '0.5', changefreq: 'monthly' },
  ];

  const urls = [
    ...staticPages.map(
      (p) => `  <url>
    <loc>${SITE.url}${p.path}</loc>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`
    ),
    ...airports.map(
      (a) => `  <url>
    <loc>${SITE.url}/reviews/${a.id}/</loc>
    <lastmod>${a.data.updatedAt.toISOString().split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`
    ),
    ...posts.map(
      (p) => `  <url>
    <loc>${SITE.url}/blog/${p.id}/</loc>
    <lastmod>${p.data.publishedAt.toISOString().split('T')[0]}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>`
    ),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
}
