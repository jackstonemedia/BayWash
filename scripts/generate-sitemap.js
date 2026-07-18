import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distPath = path.resolve(__dirname, '..', 'dist');

const domain = 'https://baywashexterior.com';
const routes = ['/', '/portfolio', '/residential', '/commercial', '/faq', '/blog'];
const date = new Date().toISOString().split('T')[0];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map(route => `  <url>
    <loc>${domain}${route}</loc>
    <lastmod>${date}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${route === '/' ? '1.0' : '0.8'}</priority>
  </url>`).join('\n')}
</urlset>`;

const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${domain}/sitemap.xml`;

fs.writeFileSync(path.join(distPath, 'sitemap.xml'), sitemap);
console.log('Generated sitemap.xml');

fs.writeFileSync(path.join(distPath, 'robots.txt'), robotsTxt);
console.log('Generated robots.txt');
