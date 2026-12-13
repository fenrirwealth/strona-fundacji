import { readFileSync, existsSync, readdirSync } from 'node:fs';
import assert from 'node:assert/strict';
const html = readFileSync('out/index.html', 'utf8');
assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1);
assert.doesNotMatch(html, /Dane demonstracyjne|Przykładowy wskaźnik/);
assert.match(html, /name="robots" content="index, follow/);
assert.match(html, /"@type":"NGO"/);
assert.match(html, />470\+<\/dd>/);
assert.match(html, />260 tys\. zł<\/dd>/);
assert.match(html, /Prawdziwa zmiana zaczyna się od zauważenia człowieka/);
assert.match(html, /Wesprzyj naszą misję/);
const contact = readFileSync('out/kontakt.html', 'utf8');
for (const page of [html, contact]) {
  for (const tag of ['main', 'footer']) {
    const section = page.split('<' + tag)[1]?.split('</' + tag + '>')[0] ?? '';
    assert.match(section, />51 1090 2590 0000 0001 5074 2996</);
    assert.match(section, /Erste Bank Polska/);
    assert.ok(section.includes('src="/assets/banks/erste-bank-polska.svg"'));
  }
}
for (const file of readdirSync('out', { recursive: true }).filter(name => name.endsWith('.html'))) {
  const footer = readFileSync('out/' + file, 'utf8').match(/<footer\b[^>]*>.*?<\/footer>/s)?.[0];
  if (footer) {
    assert.match(footer, />51 1090 2590 0000 0001 5074 2996</, file);
    assert.ok(footer.includes('src="/assets/banks/erste-bank-polska.svg"'), file);
  }
}
assert.match(html, /wolontariat-cinematic-v2\.jpg/);
assert.match(html, /rodzina-cinematic-v1\.jpg/);
assert.match(html, /portal\.fundacjalepszydomlepszejutro\.pl/);
assert.doesNotMatch(html, /fonts\.(googleapis|gstatic)\.com/);
for (const [, url] of html.matchAll(/(?:src|href)="(\/[^"#?]*)"/g)) {
  assert.ok(['out' + url, 'out' + url + '.html', 'out' + url + '/index.html'].some(existsSync), `Missing exported resource: ${url}`);
}
for (const file of [
  'archiwum.html',
  'o-fundacji.html',
  'kontakt.html',
  'polityka-prywatnosci.html',
  'listy-do-swietego-mikolaja.html',
  'archiwum/plecak-pelen-odwagi/index.html',
  'dziekujemy.html',
  'newsletter/potwierdz.html',
  'newsletter/potwierdzono.html',
]) assert.ok(existsSync('out/' + file), `Missing exported page: ${file}`);
console.log('Export checked: content, preview labels, local assets and existing routes.');

// Sprawdź również linki w HTML dostępnym bez uruchamiania JavaScriptu.
const origin = 'https://fundacjalepszydomlepszejutro.pl';
const routes = new Set([...readFileSync('out/sitemap.xml', 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map(([, url]) => new URL(url).pathname));
assert.ok(routes.has('/'));
const reachable = new Set(['/']);
for (const path of reachable) {
  const file = path === '/' ? 'out/index.html' : existsSync('out' + path + '.html')
    ? 'out' + path + '.html' : 'out' + path + '/index.html';
  const markup = readFileSync(file, 'utf8').replace(/<script\b[^>]*>.*?<\/script>/gis, '');
  for (const [, href] of markup.matchAll(/<a\b[^>]*?\shref=["']([^"']+)["']/gi)) {
    const target = new URL(href, origin + path);
    if (target.origin === origin && routes.has(target.pathname)) reachable.add(target.pathname);
  }
}
assert.deepEqual([...routes].filter(path => !reachable.has(path)), [], 'Brak ścieżki linków ze strony głównej');
console.log('Reachable sitemap pages:', reachable.size);
