// Po buildzie wersji /en/ lub /de/: tłumaczy strony statyczne spoza Next.js i baner prywatności,
// dodaje prefiks języka do linków i zapisuje listę brakujących tłumaczeń.
import { readFileSync, readdirSync, writeFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { translateHtml } from './html.mjs';
import { prefixPath, ORIGIN } from './strings.mjs';

export function postprocessLocale(dir, locale) {
  const dictFile = new URL(`./html-${locale}.json`, import.meta.url);
  const dict = existsSync(dictFile) ? JSON.parse(readFileSync(dictFile, 'utf8')) : {};
  const missing = new Set();
  const files = readdirSync(dir, { recursive: true }).filter(f => f.endsWith('.html') && !f.startsWith('admin'));
  for (const file of files) {
    const p = path.join(dir, file);
    let html = readFileSync(p, 'utf8');
    const isNext = html.includes(`/${locale}/_next/`);
    let ranges;
    if (isNext) {
      // W stronach Next.js tłumaczymy tylko to, co skrypty dokładają po buildzie (baner prywatności).
      ranges = [];
      const a = html.indexOf('<section id="fundacja-privacy"');
      if (a >= 0) ranges.push([a, html.indexOf('</section>', a) + 10]);
      const b = html.indexOf('<button type="button" id="fundacja-privacy-settings"');
      if (b >= 0) ranges.push([b, html.indexOf('</button>', b) + 9]);
    }
    const res = translateHtml(html, dict, locale, ranges ? { onlyWithin: ranges } : {});
    html = res.html;
    res.missing.forEach(m => missing.add(m));
    if (!isNext) {
      html = html.replace(/<html lang="pl"/, `<html lang="${locale}"`)
        .replace(/\/assets\/site\.js(\?[^"']*)?/g, `/assets/site.${locale}.js$1`)
        .replace(/(<meta property="og:url" content=")([^"]+)"/, (m, a, v) => `${a}${prefixPath(v, locale, true) || v}"`)
        .replace(/content="pl_PL"/g, `content="${locale === 'en' ? 'en_GB' : 'de_DE'}"`)
        .replace(/(<link rel="canonical" href=")(https:\/\/fundacjalepszydomlepszejutro\.pl)?(\/[^"]*)"/, (m, a, o = '', v) => `${a}${ORIGIN}${prefixPath(v, locale, true) || v}"`);
    }
    writeFileSync(p, html);
  }
  writeFileSync(new URL(`./missing-html-${locale}.json`, import.meta.url), JSON.stringify([...missing], null, 1));
  return missing.size;
}

if (process.argv[1] === new URL(import.meta.url).pathname) {
  const n = postprocessLocale(process.argv[2], process.argv[3]);
  console.log(`postprocess ${process.argv[3]}: ${n} brakujących tłumaczeń HTML`);
}
