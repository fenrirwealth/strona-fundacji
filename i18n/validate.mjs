// Sprawdza wersje językowe po scaleniu.
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import assert from 'node:assert/strict';
import { ORIGIN } from './strings.mjs';
const out = 'out';
const sitemap = readFileSync(`${out}/sitemap.xml`, 'utf8');
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => new URL(m[1]).pathname);
for (const l of ['en', 'de']) if (existsSync(`${out}/${l}`)) {
  assert.ok(locs.some(p => p.startsWith(`/${l}/`)), `mapa bez wersji ${l}`);
  for (const file of readdirSync(`${out}/${l}`, { recursive: true }).filter(f => f.endsWith('.html'))) {
    const html = readFileSync(`${out}/${l}/${file}`, 'utf8');
    assert.match(html, new RegExp(`<html lang="${l}"`), `${l}/${file}: atrybut lang`);
    assert.doesNotMatch(html, /(?:src|href)="\/_next\//, `${l}/${file}: zasoby z polskiego buildu`);
    if (html.includes('/_next/')) assert.ok(html.includes(`/${l}/_next/`), `${l}/${file}: brak zasobów /${l}/_next`);
  }
}
for (const p of locs) {
  const file = p.endsWith('/') ? `${out}${p}index.html` : [`${out}${p}.html`, `${out}${p}/index.html`].find(existsSync);
  assert.ok(file && existsSync(file), `brak pliku dla ${p}`);
  const html = readFileSync(file, 'utf8');
  const canonical = [...html.matchAll(/<link rel="canonical" href="([^"]+)"/g)].map(m => new URL(m[1]).href);
  assert.deepEqual(canonical, [new URL(p, ORIGIN).href], `adres kanoniczny niezgodny z mapą dla ${p}`);
  for (const m of html.matchAll(/(?:href|action)="([^"]+)"/g)) {
    if (['/en', '/de', ORIGIN + '/en', ORIGIN + '/de'].includes(m[1]))
      assert.fail(`${p} odsyła do przekierowania ${m[1]}`);
  }
}
console.log(`Wersje językowe sprawdzone: ${locs.length} adresów w mapie.`);
