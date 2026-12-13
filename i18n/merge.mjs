// Scala wersje /en/ i /de/ z polską, dodaje hreflang, przełącznik języka na stronach statycznych
// i rozszerza mapę strony o wersje językowe.
import { readFileSync, writeFileSync, readdirSync, renameSync, rmSync, existsSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { transform } from './loader.mjs';
import { ORIGIN, prefixPath } from './strings.mjs';
import { LANGUAGE_REDIRECT_SCRIPT } from '../lib/language-redirect.ts';

const DROP = /^(admin|assets|robots\.txt|sitemap\.xml|llms\.txt|build\.txt|site\.webmanifest|[a-f0-9]{32}\.txt)$/;
const LABEL = { pl: 'Polski', en: 'English', de: 'Deutsch' };

const routeOf = file => {
  const f = file.replace(/\\/g, '/');
  if (f === 'index.html') return '/';
  if (f.endsWith('/index.html')) return '/' + f.slice(0, -'/index.html'.length);
  return '/' + f.replace(/\.html$/, '');
};
const urlFor = (route, locale) => locale === 'pl' ? route : route === '/' ? `/${locale}/` : `/${locale}${route}`;

function switcherHtml(route, current, locales) {
  return `<div class="language-switcher" role="group" aria-label="Język / Language / Sprache">${locales.map(l => l === current
    ? `<span class="is-current" aria-current="true" lang="${l}" title="${LABEL[l]}">${l.toUpperCase()}</span>`
    : `<a href="${urlFor(route, l)}" hreflang="${l}" lang="${l}" title="${LABEL[l]}" data-language-choice="${l}">${l.toUpperCase()}</a>`).join('')}</div>`;
}
// Zapamiętanie ręcznego wyboru na stronach statycznych (w Next.js robi to komponent).
const CHOICE_SCRIPT = `<script>document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('[data-language-choice]');if(a)try{localStorage.setItem('fundacja_lang',a.getAttribute('data-language-choice'))}catch(x){}});</script>`;

export function mergeLocales(out, locales) {
  const all = ['pl', ...locales];
  for (const l of locales) {
    const src = `out-${l}`;
    const dest = path.join(out, l);
    rmSync(dest, { recursive: true, force: true });
    mkdirSync(dest, { recursive: true });
    for (const entry of readdirSync(src)) {
      if (DROP.test(entry)) continue;
      renameSync(path.join(src, entry), path.join(dest, entry));
    }
    rmSync(src, { recursive: true, force: true });
    // Przetłumaczony skrypt stron statycznych.
    const siteJs = transform(readFileSync('assets/site.js', 'utf8'), l).replace(/href="(\/[^"]*)"/g, (m, v) => `href="${prefixPath(v, l, true) || v}"`);
    writeFileSync(path.join(out, 'assets', `site.${l}.js`), siteJs);
  }

  // Strony, które istnieją we wszystkich językach.
  const plFiles = readdirSync(out, { recursive: true }).filter(f => f.endsWith('.html') && !/^(admin|en|de)[\\/]/.test(f) && f !== '404.html');
  for (const file of plFiles) {
    const route = routeOf(file);
    const present = all.filter(l => existsSync(path.join(out, l === 'pl' ? '' : l, file)));
    for (const l of present) {
      const p = path.join(out, l === 'pl' ? '' : l, file);
      let html = readFileSync(p, 'utf8');
      html = html.replace(/<link rel="alternate" hreflang="[^"]*" href="[^"]*"\s*\/?>\n?/g, '');
      const links = present.map(x => `<link rel="alternate" hreflang="${x}" href="${ORIGIN}${urlFor(route, x)}"/>`).join('') + `<link rel="alternate" hreflang="x-default" href="${ORIGIN}${urlFor(route, 'pl')}"/>`;
      html = html.replace('</head>', links + '</head>');
      const isNext = html.includes('/_next/');
      if (!isNext) {
        if (!html.includes('class="language-switcher"')) html = html.replace(/(<header>[\s\S]*?)(<\/nav>)/, (m, a, b) => a + switcherHtml(route, l, present) + b);
        if (!html.includes('data-language-choice') || !html.includes("localStorage.setItem('fundacja_lang'")) html = html.replace('</body>', CHOICE_SCRIPT + '</body>');
        if (l === 'pl' && !html.includes('fundacja_lang_auto')) html = html.replace('<head>', `<head><script>${LANGUAGE_REDIRECT_SCRIPT}</script>`);
      }
      writeFileSync(p, html);
    }
  }

  // Mapa strony: każdy adres z wersjami językowymi.
  const sitemapPath = path.join(out, 'sitemap.xml');
  const sitemap = readFileSync(sitemapPath, 'utf8');
  const entries = [...sitemap.matchAll(/<url><loc>([^<]+)<\/loc>(?:<lastmod>([^<]+)<\/lastmod>)?<\/url>/g)].map(([, loc, lastmod]) => ({ route: new URL(loc).pathname, lastmod }));
  const fileFor = (route, l) => { const base = path.join(out, l === 'pl' ? '' : l); return [route === '/' ? 'index.html' : route.slice(1) + '.html', route.slice(1) + '/index.html'].some(f => existsSync(path.join(base, f))); };
  const body = entries.flatMap(({ route, lastmod }) => {
    const present = all.filter(l => fileFor(route, l));
    const alts = present.map(x => `<xhtml:link rel="alternate" hreflang="${x}" href="${ORIGIN}${urlFor(route, x)}"/>`).join('') + `<xhtml:link rel="alternate" hreflang="x-default" href="${ORIGIN}${route}"/>`;
    return present.map(l => `  <url><loc>${ORIGIN}${urlFor(route, l)}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}${alts}</url>`);
  }).join('\n');
  writeFileSync(sitemapPath, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${body}\n</urlset>\n`);
  console.log(`Wersje językowe scalone: ${locales.join(', ')}; adresy w mapie: ${body.split('\n').length}`);
}
