import './generate-news-pages.mjs';
import './normalize-static-pages.mjs';
import { cpSync, mkdirSync } from 'node:fs';
mkdirSync('public', { recursive: true });
cpSync('assets', 'public/assets', { recursive: true });
cpSync(
  'node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2',
  'public/assets/inter-variable.woff2',
);
for (const weight of [400, 500, 600]) cpSync(
  `node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-${weight}-normal.woff2`,
  `public/assets/cormorant-garamond-${weight}.woff2`,
);
for (const file of ['robots.txt', 'sitemap.xml', 'site.webmanifest', 'llms.txt', 'e682735583c80250ffeca421ccaad3ba.txt']) cpSync(file, `public/${file}`);

// --- Panel /admin (Decap CMS) ---
import { readdirSync, existsSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { getPosts } from '../lib/news-content.mjs';

mkdirSync('public/admin', { recursive: true });
for (const file of ['index.html', 'cms.html', 'config.yml', 'login.js']) cpSync(`admin/${file}`, `public/admin/${file}`);
const decapDist = 'node_modules/decap-cms/dist';
for (const file of readdirSync(decapDist)) {
  if (file.endsWith('.map') || file.endsWith('.LICENSE.txt') || /(^|\.)cms\.js/.test(file) || file === 'cms.css') continue;
  cpSync(`${decapDist}/${file}`, `public/admin/${file}`);
}

// Zdjęcia dodane z panelu -> webp (max 2000 px szerokości).
const mediaDir = 'content/aktualnosci/zdjecia';
if (existsSync(mediaDir)) {
  mkdirSync('public/assets/aktualnosci/cms', { recursive: true });
  for (const file of readdirSync(mediaDir)) {
    if (!/\.(jpe?g|png|webp)$/i.test(file)) continue;
    const base = file.replace(/\.[^.]+$/, '');
    await sharp(path.join(mediaDir, file)).rotate().resize({ width: 2000, withoutEnlargement: true }).webp({ quality: 82 }).toFile(`public/assets/aktualnosci/cms/${base}.webp`);
  }
}

// Obrazy tla sekcji -> responsywne AVIF/WebP (obrazy LCP).
// Lista i szerokosci: lib/hero-images.json, czytane tez przez
// components/ui/BackgroundPicture.tsx, zeby srcset nie rozjechal sie z plikami.
const heroImages = JSON.parse(readFileSync('lib/hero-images.json', 'utf8'));
for (const publicPath of heroImages.sources) {
  const source = `assets${publicPath.replace(/^\/assets/, '')}`;
  if (!existsSync(source)) throw new Error(`hero-images.json wskazuje na brakujacy plik: ${source}`);
  const base = `public${publicPath}`.replace(/\.(jpe?g|png|webp)$/i, '');
  mkdirSync(path.dirname(base), { recursive: true });
  for (const width of heroImages.widths) {
    const resized = sharp(source).resize({ width, withoutEnlargement: true });
    await resized.clone().avif({ quality: 50 }).toFile(`${base}-${width}.avif`);
    await resized.clone().webp({ quality: 72 }).toFile(`${base}-${width}.webp`);
  }
}

// Reszta zdjec: statyczny eksport nie optymalizuje obrazow, wiec przegladarka
// dostawala pliki w pelnej rozdzielczosci. Zrodla w assets/ zostaja bez zmian,
// zmniejszamy tylko kopie w public/. PNG pomijamy: to ikony i plakat do druku.
const optimizeExtensions = /\.(jpe?g|webp)$/i;
const variantSuffix = /-\d+\.(avif|webp)$/i;
const optimizeFrom = 60 * 1024;
const maxEdge = 1600;
let saved = 0;
const walk = dir => readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
  const full = path.join(dir, entry.name);
  return entry.isDirectory() ? walk(full) : [full];
});
for (const file of walk('public/assets')) {
  if (!optimizeExtensions.test(file) || variantSuffix.test(file)) continue;
  const before = statSync(file).size;
  if (before < optimizeFrom) continue;
  const jpeg = /\.jpe?g$/i.test(file);
  // fit: inside ogranicza dluzsza krawedz — inaczej zdjecia pionowe (np. 1365x2048)
  // przechodza przez limit szerokosci bez zmiany.
  const pipeline = sharp(file).rotate().resize({
    width: maxEdge, height: maxEdge, fit: 'inside', withoutEnlargement: true,
  });
  const buffer = await (jpeg
    ? pipeline.jpeg({ quality: 72, progressive: true, mozjpeg: true })
    : pipeline.webp({ quality: 72 })).toBuffer();
  if (buffer.length >= before) continue;
  writeFileSync(file, buffer);
  saved += before - buffer.length;
}
if (saved) console.log(`Zdjecia: zaoszczedzono ${Math.round(saved / 1024)} KB`);

// Sitemap z wpisami z panelu.
const posts = getPosts();
if (posts.length) {
  const entries = posts.map(post => `  <url><loc>https://fundacjalepszydomlepszejutro.pl/aktualnosci/${post.slug}</loc><lastmod>${post.date.slice(0, 10)}</lastmod></url>`).join('\n');
  const sitemap = readFileSync('public/sitemap.xml', 'utf8');
  if (!sitemap.includes('</urlset>')) throw new Error('sitemap.xml: brak </urlset>');
  writeFileSync('public/sitemap.xml', sitemap.replace('</urlset>', `${entries}\n</urlset>`));
}
